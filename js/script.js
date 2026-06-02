document.addEventListener('DOMContentLoaded', () => {
    
    const music = document.getElementById('bg-music');
    
    // --- Lógica de Navegación General ---
    const switchScreen = (currentId, nextId) => {
        document.getElementById(currentId).classList.remove('active');
        document.getElementById(nextId).classList.add('active');
    };

    // Botones "Siguiente" genéricos
    const nextButtons = document.querySelectorAll('.btn-next');
    nextButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const currentScreen = e.target.closest('.screen').id;
            const nextScreen = e.target.getAttribute('data-target');
            
            switchScreen(currentScreen, nextScreen);

            // Si llegamos a la pantalla final, lanzar confeti
            if(nextScreen === 'screen-6') {
                launchConfetti();
            }
        });
    });

    // --- Pantalla 1 a Pantalla 2 (Efecto Terminal) ---
    document.getElementById('btn-start').addEventListener('click', () => {
        
        // Configurar y forzar la música
        music.volume = 1.0; // Volumen al 100%
        let playPromise = music.play();

        // Manejo de promesas por si el navegador se pone estricto
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                console.log("Música reproduciéndose correctamente 🎵");
            })
            .catch(error => {
                console.log("El navegador bloqueó el autoplay. Error:", error);
            });
        }
        
        switchScreen('screen-1', 'screen-2');
        runTerminalAnimation();
    });

    // --- Animación de la Terminal (Pantalla 2) ---
    const runTerminalAnimation = () => {
        const text1 = document.getElementById('term-text1');
        const text2 = document.getElementById('term-text2');
        const progressBar = document.getElementById('progress-bar');
        const progressFill = document.querySelector('.progress-fill');
        const termPercent = document.getElementById('term-percent');
        const text3 = document.getElementById('term-text3');
        const btnNext2 = document.getElementById('btn-next-2');

        setTimeout(() => text1.classList.remove('hidden'), 500);
        setTimeout(() => text2.classList.remove('hidden'), 1500);
        
        setTimeout(() => {
            progressBar.classList.remove('hidden');
            termPercent.classList.remove('hidden');
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.floor(Math.random() * 15) + 5; // Sube aleatoriamente
                if (progress > 100) progress = 100;
                
                progressFill.style.width = `${progress}%`;
                termPercent.innerText = `${progress}%`;

                if (progress === 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        text3.classList.remove('hidden');
                        btnNext2.classList.remove('hidden');
                    }, 500);
                }
            }, 300); // Velocidad de carga
        }, 2500);
    };

    // Botón de la terminal para ir a la galería
    document.getElementById('btn-next-2').addEventListener('click', () => {
        switchScreen('screen-2', 'screen-3');
    });

    // --- Lógica para pausar la música al reproducir el video ---
    const customVideo = document.getElementById('my-video');

    if (customVideo) {
        // Cuando el video empieza a reproducirse
        customVideo.addEventListener('play', () => {
            music.pause();
        });

        // Cuando el video se pausa
        customVideo.addEventListener('pause', () => {
            music.play();
        });

        // Cuando el video termina por completo
        customVideo.addEventListener('ended', () => {
            music.play();
        });
    }

    // --- Confeti para el final (usa la librería de Canvas Confetti cargada en HTML) ---
    const launchConfetti = () => {
        var duration = 5 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    };
});