// Vaporwave Interactive Effects

// Parallax scroll effect for grid background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const grid = document.querySelector('.grid-bg');
    if (grid) {
        grid.style.transform = `rotateX(60deg) translateZ(-500px) translateY(${scrolled * 0.05}px)`;
    }
});

// Animated number counter for statistics
const animateValue = (element, start, end, duration) => {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            element.textContent = end.toString().includes('%') ? end : Math.round(end);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
};

// Intersection Observer for stat counters
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.classList.contains('animated')) {
                statNumber.classList.add('animated');
                const value = statNumber.textContent;
                const isPercentage = value.includes('%');
                const numericValue = parseInt(value.replace('%', ''));

                statNumber.textContent = '0';
                setTimeout(() => {
                    animateValue(statNumber, 0, numericValue, 2000);
                    if (isPercentage) {
                        setTimeout(() => {
                            statNumber.textContent = value;
                        }, 2000);
                    }
                }, 200);
            }
        }
    });
}, observerOptions);

// Observe all stat boxes
document.querySelectorAll('.stat-box').forEach(box => {
    statObserver.observe(box);
});

// Card reveal animation on scroll
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(50px)';

            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
    cardObserver.observe(card);
});

// Glitch effect intensification on hover
const glitchElement = document.querySelector('.glitch');
if (glitchElement) {
    glitchElement.addEventListener('mouseenter', () => {
        glitchElement.style.animation = 'glitchAnim 0.3s infinite';
    });

    glitchElement.addEventListener('mouseleave', () => {
        glitchElement.style.animation = 'glitchAnim 3s infinite';
    });
}

// Random color shift for neon text
const neonTexts = document.querySelectorAll('.neon-text, .section-title');
neonTexts.forEach(text => {
    text.addEventListener('mouseenter', function() {
        const colors = ['var(--neon-pink)', 'var(--neon-cyan)', 'var(--neon-purple)', 'var(--neon-green)', 'var(--neon-blue)'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        this.style.filter = `drop-shadow(0 0 20px ${randomColor})`;
    });

    text.addEventListener('mouseleave', function() {
        this.style.filter = '';
    });
});

// Floating particles effect
const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: var(--neon-cyan);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        opacity: 0;
        box-shadow: 0 0 10px var(--neon-cyan);
    `;

    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 10;
    const endY = -10;
    const duration = 5000 + Math.random() * 5000;
    const delay = Math.random() * 2000;

    particle.style.left = startX + 'px';
    particle.style.top = startY + 'px';

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.style.transition = `top ${duration}ms linear, opacity 1s`;
        particle.style.opacity = '0.6';
        particle.style.top = endY + 'px';

        setTimeout(() => {
            particle.remove();
        }, duration);
    }, delay);
};

// Create particles periodically
setInterval(() => {
    if (Math.random() > 0.7) {
        createParticle();
    }
}, 500);

// Smooth scroll for anchor links (if we add navigation)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Easter egg: Konami code for extra vaporwave effect
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateVaporwaveMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

const activateVaporwaveMode = () => {
    // Add extra visual effects
    document.body.style.animation = 'rainbowBg 5s infinite';

    // Create CSS animation for rainbow background
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbowBg {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // Create multiple particles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(), i * 100);
    }

    // Show alert
    const alert = document.createElement('div');
    alert.textContent = 'V A P O R W A V E  M O D E  A C T I V A T E D  ア ク テ ィ ブ';
    alert.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-family: 'Orbitron', sans-serif;
        font-size: 2rem;
        color: var(--neon-pink);
        text-shadow: 0 0 30px var(--neon-pink);
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.5s;
        pointer-events: none;
        text-align: center;
        padding: 30px;
        background: rgba(0, 0, 0, 0.8);
        border: 3px solid var(--neon-pink);
        border-radius: 20px;
    `;
    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 500);
    }, 3000);
};

// Mouse trail effect
let mouseTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    // Throttle trail creation
    if (Math.random() > 0.8) {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.cssText = `
            position: fixed;
            width: 5px;
            height: 5px;
            background: var(--neon-pink);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            opacity: 0.6;
            transition: opacity 0.5s, transform 0.5s;
            box-shadow: 0 0 10px var(--neon-pink);
        `;

        document.body.appendChild(trail);
        mouseTrail.push(trail);

        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(2)';
        }, 50);

        setTimeout(() => {
            trail.remove();
            mouseTrail.shift();
        }, 550);

        // Limit trail length
        if (mouseTrail.length > maxTrailLength) {
            const oldTrail = mouseTrail.shift();
            if (oldTrail && oldTrail.parentNode) {
                oldTrail.remove();
            }
        }
    }
});

// Add hover sound effect indicator (visual only, no actual sound)
document.querySelectorAll('.species-box, .challenge-item, .stat-box').forEach(element => {
    element.addEventListener('mouseenter', function() {
        // Create a brief flash effect
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle, rgba(255, 0, 255, 0.3), transparent);
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
            border-radius: inherit;
        `;
        this.style.position = 'relative';
        this.appendChild(flash);

        setTimeout(() => {
            flash.style.opacity = '1';
            setTimeout(() => {
                flash.style.opacity = '0';
                setTimeout(() => flash.remove(), 300);
            }, 100);
        }, 10);
    });
});

// Loading screen effect
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(180deg, #0a0015 0%, #1a0030 50%, #0f001a 100%);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: opacity 0.5s;
    `;

    const loadText = document.createElement('div');
    loadText.textContent = 'L O A D I N G . . .  ロ ー デ ィ ン グ';
    loadText.style.cssText = `
        font-family: 'Orbitron', sans-serif;
        font-size: 2rem;
        color: var(--neon-cyan);
        text-shadow: 0 0 20px var(--neon-cyan);
        animation: pulse 1s infinite;
    `;

    loader.appendChild(loadText);
    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }, 1000);
});

console.log('%c V A P O R W A V E  E N D A N G E R E D  S P E C I E S ',
    'background: linear-gradient(90deg, #ff00ff, #00ffff); color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A',
    'color: #00ffff; font-size: 14px;');
