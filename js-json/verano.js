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

    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999990';

    const THEMES = {
        navidad: {
            kind: 'vector',
            shapes: ['dot', 'flake'],
            colors: ['#FFFFFF', '#FDF8EC'],
            direction: 'down',
            glow: '#FFFFFF',
            count: 18,
            opacityMin: 0.35,
            opacityMax: 0.85,
            labelOn: 'modo navidad',
            labelOff: 'sin nieve'
        },
        verano: {
            kind: 'emoji',
            symbols: ['☀️', '🕶️', '🌴', '🍹', '🌊'],
            direction: 'up',
            glow: '#ffcc00',
            count: 8,
            opacityMin: 0.15,
            opacityMax: 0.45,
            labelOn: 'modo verano',
            labelOff: 'modo sombra'
        },
        halloween: {
            kind: 'emoji',
            symbols: ['🎃', '🦇', '🕯️'],
            direction: 'down',
            glow: '#ff7518',
            count: 6,
            opacityMin: 0.15,
            opacityMax: 0.35,
            labelOn: 'modo halloween',
            labelOff: 'modo calma'
        }
    };

    let particles = [];
    let isParticlesActive = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = null;
    let currentThemeName = 'navidad';

    function getActiveTheme() {
        const tema =
            document.documentElement.dataset.tema ||
            document.body.dataset.tema ||
            'navidad';
        return THEMES[tema] ? tema : 'verano';
    }

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function drawSnowflakeVector(r, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, r * 0.22);
        ctx.lineCap = 'round';

        for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI) / 3;
            const dx = Math.cos(angle) * r;
            const dy = Math.sin(angle) * r;

            ctx.beginPath();
            ctx.moveTo(-dx, -dy);
            ctx.lineTo(dx, dy);
            ctx.stroke();

            // Pequeñas ramitas en cada brazo
            const branch = r * 0.35;
            for (const sign of [-1, 1]) {
                const bx = Math.cos(angle) * (r * 0.55);
                const by = Math.sin(angle) * (r * 0.55);
                const ba = angle + sign * (Math.PI / 4);
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * branch, by + Math.sin(ba) * branch);
                ctx.stroke();
            }
        }
    }

    class ThemeParticle {
        constructor(themeName) {
            this.themeName = themeName;
            this.reset(true);
        }

        reset(initial = false) {
            const cfg = THEMES[this.themeName];
            this.x = Math.random() * canvas.width;
            this.speedY = Math.random() * 1.1 + 0.5;
            this.driftPhase = Math.random() * Math.PI * 2;
            this.driftSpeed = Math.random() * 0.018 + 0.008;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.015;
            this.opacity =
                Math.random() * (cfg.opacityMax - cfg.opacityMin) + cfg.opacityMin;

            if (cfg.kind === 'vector') {
                this.shape = cfg.shapes[Math.floor(Math.random() * cfg.shapes.length)];
                this.color = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];
                this.size = this.shape === 'dot'
                    ? Math.random() * 2.5 + 2
                    : Math.random() * 5 + 5;
            } else {
                this.size = Math.random() * 20 + 16;
                this.symbol = cfg.symbols[Math.floor(Math.random() * cfg.symbols.length)];
            }

            if (cfg.direction === 'down') {
                this.y = initial ? Math.random() * canvas.height : -30;
            } else {
                this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
            }
        }

        update() {
            const cfg = THEMES[this.themeName];
            this.driftPhase += this.driftSpeed;
            this.rotation += this.rotationSpeed;
            this.x += Math.sin(this.driftPhase) * 0.85;

            if (cfg.direction === 'down') {
                this.y += this.speedY;
                if (this.y > canvas.height + 35) this.reset(false);
            } else {
                this.y -= this.speedY;
                if (this.y < -35) this.reset(false);
            }
        }

        draw() {
            const cfg = THEMES[this.themeName];
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);

            if (cfg.kind === 'vector') {
                if (this.shape === 'dot') {
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    drawSnowflakeVector(this.size, this.color);
                }
            } else {
                ctx.shadowColor = cfg.glow;
                ctx.shadowBlur = 6;
                ctx.font = `${this.size}px serif`;
                ctx.fillText(this.symbol, 0, 0);
            }

            ctx.restore();
        }
    }

    function initParticles() {
        currentThemeName = getActiveTheme();
        const cfg = THEMES[currentThemeName];
        particles = Array.from(
            { length: cfg.count },
            () => new ThemeParticle(currentThemeName)
        );
    }

    function syncToggleUI() {
        const cfg = THEMES[currentThemeName];
        if (textSpan) {
            textSpan.textContent = isParticlesActive ? cfg.labelOn : cfg.labelOff;
        }
        if (toggleBtn) {
            toggleBtn.classList.toggle('inactivo', !isParticlesActive);
        }
    }

    function startAnimation() {
        if (animationFrameId !== null || !isParticlesActive) return;

        function step() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const nextTheme = getActiveTheme();
            if (nextTheme !== currentThemeName) {
                initParticles();
                syncToggleUI();
            }

            if (!isParticlesActive) {
                animationFrameId = null;
                return;
            }

            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(step);
        }

        animationFrameId = requestAnimationFrame(step);
    }

    function stopAnimation() {
        if (animationFrameId !== null) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    initParticles();
    syncToggleUI();
    if (isParticlesActive) startAnimation();

    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            isParticlesActive = !isParticlesActive;
            syncToggleUI();

            if (isParticlesActive) {
                startAnimation();
            } else {
                stopAnimation();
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

