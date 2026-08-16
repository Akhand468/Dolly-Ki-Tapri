
        const quotes = [
            "System hi hang ho gaya!",
            "Chai aisi pilao ki 4 log kahe - Wah Dolly Bhai!",
            "Style is everything, tea is the soul.",
            "From Nagpur with Love & Elaichi.",
            "Sip it slow, feel the flow.",
            "Not just a tea stall, it's an emotion.",
            "Dolly style: 50% Attitude, 50% Adrak."
        ];

        let quoteIndex = 0;
        let isPlaying = false;
        let player;

        // Initialize Quote Rotation
        setInterval(() => {
            const qBox = document.getElementById('quote-box');
            qBox.style.opacity = 0;
            setTimeout(() => {
                quoteIndex = (quoteIndex + 1) % quotes.length;
                qBox.innerText = `"${quotes[quoteIndex]}"`;
                qBox.style.opacity = 1;
            }, 500);
        }, 4000);

        let experienceStarted = false;

        function startExperience() {
            document.getElementById('splash').classList.add('hidden');

            experienceStarted = true;

            if (player && player.playVideo) {
            }
        }
        // YouTube Playlist API setup

        function onYouTubeIframeAPIReady() {
            player = new YT.Player('youtube-player', {
                height: '1',
                width: '1',

                playerVars: {
                    autoplay: 0,
                    controls: 0,
                    playsinline: 1,
                    listType: 'playlist',
                    list: 'PLafSq5UblCNWzrBiEOwBeIdoU8AFXfTqp',
                    origin: window.location.origin
                },

                events: {
                    onReady: onPlayerReady,
                    onStateChange: onPlayerStateChange
                }
            });
        }


        function onPlayerReady(event) {
            console.log("YouTube playlist ready");

            if (experienceStarted) {
                player.playVideo();
            }
        }


        function onPlayerStateChange(event) {

            if (event.data === YT.PlayerState.PLAYING) {

                isPlaying = true;
                updatePlayerUI();

            } else if (
                event.data === YT.PlayerState.PAUSED ||
                event.data === YT.PlayerState.ENDED
            ) {

                isPlaying = false;
                updatePlayerUI();
            }
        }


        // PLAY / PAUSE
        function togglePlay() {

            if (!player) {
                console.log("YouTube player is not ready");
                return;
            }

            if (isPlaying) {

                player.pauseVideo();

            } else {

                player.playVideo();

            }
        }


        // UPDATE PLAY BUTTON
        function updatePlayerUI() {

            const btn = document.getElementById('playBtn');

            if (!btn) return;

            if (isPlaying) {

                btn.innerText = '⏸';

            } else {

                btn.innerText = '▶';

            }
        }

        function previousSong() {
            if (player) {
                player.previousVideo();
            }
        }

        function nextSong() {
            if (player) {
                player.nextVideo();
            }
        }

        // The "Dolly Pour" Interaction
        function pourTea(e) {
            const stream = document.getElementById('teaStream');
            const container = document.getElementById('chaiMain');

            // Animation for pouring
            stream.style.height = '200px';
            container.style.transform = 'scale(1.1) translateY(10px)';

            // Interaction Sound (Simulated with a click/vibe)
            const audio = new Audio('https://www.soundjay.com/misc/sounds/pouring-water-1.mp3');
            audio.volume = 0.2;
            audio.play();

            setTimeout(() => {
                stream.style.height = '0';
                container.style.transform = 'scale(1) translateY(0)';
            }, 600);

            // Create flying bubble effect on click
            createDrip(e.clientX, e.clientY);
        }

        function createDrip(x, y) {
            const drip = document.createElement('div');
            drip.style.position = 'fixed';
            drip.style.left = x + 'px';
            drip.style.top = y + 'px';
            drip.style.width = '10px';
            drip.style.height = '10px';
            drip.style.background = 'var(--chai-gold)';
            drip.style.borderRadius = '50%';
            drip.style.pointerEvents = 'none';
            drip.style.zIndex = '1000';
            document.body.appendChild(drip);

            const animation = drip.animate([
                { transform: 'translateY(0) scale(1)', opacity: 1 },
                { transform: 'translateY(100px) scale(0)', opacity: 0 }
            ], { duration: 800, easing: 'ease-out' });

            animation.onfinish = () => drip.remove();
        }

        // Keyboard Interaction: 'S' for Style
        window.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 's') {
                const h1 = document.querySelector('h1');
                h1.style.color = '#ff0054';
                h1.style.textShadow = '0 0 30px #ff0054';
                setTimeout(() => {
                    h1.style.color = 'var(--chai-gold)';
                    h1.style.textShadow = '0 0 20px rgba(212, 163, 115, 0.5)';
                }, 1000);
            }
        });

        // Progress bar simulation
        setInterval(() => {
            if (isPlaying) {
                const prog = document.getElementById('progress');
                let currentWidth = parseFloat(prog.style.width) || 45;
                if (currentWidth >= 100) currentWidth = 0;
                prog.style.width = (currentWidth + 0.1) + '%';
            }
        }, 1000);
