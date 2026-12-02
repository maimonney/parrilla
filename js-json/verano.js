document.addEventListener('DOMContentLoaded', () => {
    // 1. Crear e inyectar dinámicamente el Canvas si no existe en el DOM
    let canvas = document.getElementById('verano-canvas');
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'verano-canvas';
        document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    const toggleBtn = document.getElementById('toggleveranoBtn');
    const textSpan = document.getElementById('veranoText');

    let particles = [];
    let isVeranoActive = true;
    let animationFrameId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const symbols = ['☀️', '🕶️', '🌴', '🍹', '🌊'];

    class VeranoParticle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.size = Math.random() * 20 + 16;
            this.speedY = Math.random() * 1.5 + 0.8;
            this.speedX = Math.sin(Math.random() * Math.PI) * 1.2;
            this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
            this.opacity = Math.random() * 0.3 + 0.15; // Opacidad sutil y tenue
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < -30) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px serif`;
            ctx.shadowColor = '#ffcc00'; // Brillo dorado/solar
            ctx.shadowBlur = 6;
            ctx.fillText(this.symbol, this.x, this.y);
            ctx.restore();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < 35; i++) {
            particles.push(new VeranoParticle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (isVeranoActive) {
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(animate);
        }
    }

    initParticles();
    animate();

    // Listener para el botón de activación/desactivación
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            isVeranoActive = !isVeranoActive;

            if (isVeranoActive) {
                if (textSpan) textSpan.textContent = 'modo verano';
                toggleBtn.classList.remove('inactivo'); // <--- Saca la clase de apagado
                animate();
            } else {
                if (textSpan) textSpan.textContent = 'modo sombra';
                toggleBtn.classList.add('inactivo');    // <--- Añade la clase de apagado
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                cancelAnimationFrame(animationFrameId);
            }
        });
    }




// Hace que el botón de scroll pierda el foco automáticamente al hacerle clic
const scrollBtn = document.getElementById('scroll_btn');
if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        scrollBtn.blur(); // Saca el foco del botón al instante
    });
}











});

