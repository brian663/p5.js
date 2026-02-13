let song, video, amplitude;
        let particles = [];
        let flowOffset = 0;

        let musicBtn, videoBtn;

        function preload() {
            song = loadSound("u_ao34k5bxz6-soso-mastered-162698.mp3");
        }

        function setup() {
            createCanvas(windowWidth, windowHeight);
            amplitude = new p5.Amplitude();

            // Create video
            video = createVideo("211188_small.mp4");
            video.size(640, 360);
            video.hide();

            // Buttons
            musicBtn = select('#musicBtn');
            videoBtn = select('#videoBtn');

            positionButtons();

            musicBtn.mousePressed(toggleMusic);
            videoBtn.mousePressed(toggleVideo);
        }

        function draw() {
            drawGradientBackground();
            drawFlowingReactiveWaves();
            drawParticles();

            // Center video on screen
            let scaleFactor = min(width / video.width, height / video.height) * 0.7;
            let vidW = video.width * scaleFactor;
            let vidH = video.height * scaleFactor;
            image(video, width / 2 - vidW / 2, height * 0.6 - vidH / 2, vidW, vidH);
        }

        /* Smooth Gradient Background */
        function drawGradientBackground() {
            let c1 = color('#ff04f4');
            let c2 = color('#800080');
            let c3 = color('#00ffff');

            for (let y = 0; y < height; y++) {
                let inter = map(y, 0, height, 0, 1);
                let c = inter < 0.5 ? lerpColor(c1, c2, inter * 2) : lerpColor(c2, c3, (inter - 0.5) * 2);
                stroke(c);
                line(0, y, width, y);
            }
        }

        /* Flowing reactive sine waves */
        function drawFlowingReactiveWaves() {
            let level = amplitude.getLevel();
            let waveHeight = map(level, 0, 0.3, 60, 180);
            flowOffset += 0.05;

            for (let i = 0; i < 3; i++) {
                let alpha = 180 - i * 50;
                let r = map(sin(frameCount * 0.01 + i), -1, 1, 100, 255);
                let g = map(sin(frameCount * 0.015 + i), -1, 1, 100, 255);
                let b = map(sin(frameCount * 0.02 + i), -1, 1, 150, 255);

                stroke(r, g, b, alpha);
                strokeWeight(5 - i);
                drawingContext.shadowBlur = 25;
                drawingContext.shadowColor = color(r, g, b);

                noFill();
                beginShape();
                for (let x = 0; x <= width; x += 10) {
                    let y = height / 2 + sin(x * 0.008 + flowOffset + i) * (waveHeight - i * 25);
                    curveVertex(x, y);
                }
                endShape();
            }

            drawingContext.shadowBlur = 0;

            // Particles
            if (song.isPlaying()) {
                particles.push(new Particle(width / 2, height / 2));
            }
        }

        /* Particle System */
        class Particle {
            constructor(x, y) {
                this.x = x + random(-50, 50);
                this.y = y + random(-50, 50);
                this.size = random(4, 10);
                this.speedX = random(-2, 2);
                this.speedY = random(-2, 2);
                this.alpha = 255;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.alpha -= 4;
            }

            display() {
                noStroke();
                fill(0, 255, 120, this.alpha);
                ellipse(this.x, this.y, this.size);
            }
        }

        function drawParticles() {
            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].display();
                if (particles[i].alpha <= 0) particles.splice(i, 1);
            }
        }

        /* Button functions */
        function toggleMusic() {
            if (song.isPlaying()) {
                song.stop();
                musicBtn.html("Play Music");
            } else {
                song.play();
                musicBtn.html("⏸ Stop Music");
            }
        }

        function toggleVideo() {
            if (video.elt.paused) {
                video.play();
                videoBtn.html("⏸ Pause Video");
            } else {
                video.pause();
                videoBtn.html("Play Video");
            }
        }

        /* Responsive */
        function windowResized() {
            resizeCanvas(windowWidth, windowHeight);
            positionButtons();
        }

        function positionButtons() {
            musicBtn.position(20, windowHeight - 120);
            videoBtn.position(20, windowHeight - 60);
        }