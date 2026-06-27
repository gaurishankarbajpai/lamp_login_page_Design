/**
 * Lamp Login — Script v4
 * Cord pull, lamp/puppy toggle, login↔signup switching.
 */

document.addEventListener('DOMContentLoaded', () => {

    const scene       = document.getElementById('scene');
    const cord        = document.getElementById('cord');
    const hint        = document.getElementById('hint');
    const loginForm   = document.getElementById('loginForm');
    const signupForm  = document.getElementById('signupForm');
    const signUpLink  = document.getElementById('signUpLink');
    const signInLink  = document.getElementById('signInLink');
    const particles   = document.getElementById('particlesContainer');
    const speechBubble= document.getElementById('speechBubble');

    let isLampOn    = false;
    let isAnimating = false;
    let currentView = 'login';

    createDustParticles(22);

    // ============================================
    // CORD PULL
    // ============================================
    cord.addEventListener('click', handleCordPull);

    function handleCordPull() {
        if (isAnimating) return;
        isAnimating = true;

        if (hint && !hint.classList.contains('hidden')) {
            hint.classList.add('hidden');
        }

        cord.classList.remove('releasing');
        cord.classList.add('pulling');

        setTimeout(() => {
            cord.classList.remove('pulling');
            cord.classList.add('releasing');

            isLampOn = !isLampOn;
            if (isLampOn) {
                scene.classList.add('lamp-on');
            } else {
                scene.classList.remove('lamp-on');
                scene.classList.remove('view-signup');
                currentView = 'login';
            }

            setTimeout(() => {
                cord.classList.remove('releasing');
                isAnimating = false;
            }, 550);
        }, 250);
    }

    // Keyboard
    cord.setAttribute('tabindex', '0');
    cord.setAttribute('role', 'button');
    cord.setAttribute('aria-label', 'Pull lamp cord to toggle light');
    cord.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCordPull(); }
    });

    // Hover
    cord.addEventListener('mouseenter', () => {
        if (!isAnimating) {
            cord.style.transform = 'translateY(4px)';
            cord.style.transition = 'transform 0.25s ease-out';
        }
    });
    cord.addEventListener('mouseleave', () => {
        if (!isAnimating && !cord.classList.contains('pulling') && !cord.classList.contains('releasing')) {
            cord.style.transform = 'translateY(0)';
            cord.style.transition = 'transform 0.35s ease-out';
        }
    });

    // ============================================
    // VIEW SWITCHING: LOGIN ↔ SIGNUP
    // ============================================
    if (signUpLink) {
        signUpLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentView === 'signup') return;
            currentView = 'signup';
            scene.classList.add('view-signup');
            resetSpeechBubble();
        });
    }

    if (signInLink) {
        signInLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentView === 'login') return;
            currentView = 'login';
            scene.classList.remove('view-signup');
        });
    }

    function resetSpeechBubble() {
        if (!speechBubble) return;
        speechBubble.style.transition = 'none';
        speechBubble.style.opacity = '0';
        speechBubble.style.transform = 'scale(0.5) translateY(15px)';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                speechBubble.style.transition = '';
                speechBubble.style.opacity = '';
                speechBubble.style.transform = '';
            });
        });
    }

    // ============================================
    // FORM SUBMIT FEEDBACK
    // ============================================
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            animateButton(document.getElementById('submitBtn'), 'Signing in...', '✓ Welcome!');
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const pass = document.getElementById('signupPasswordInput').value;
            const confirm = document.getElementById('confirmPasswordInput').value;
            if (pass !== confirm) {
                const el = document.getElementById('confirmPasswordInput').parentElement;
                el.style.animation = 'shake 0.5s ease';
                setTimeout(() => { el.style.animation = ''; }, 500);
                return;
            }
            animateButton(document.getElementById('signupBtn'), 'Creating account...', '✓ Account Created!');
        });
    }

    function animateButton(btn, loadingText, successText) {
        if (!btn) return;
        const span = btn.querySelector('span');
        const arrow = btn.querySelector('.btn-arrow');
        const orig = span.textContent;

        span.textContent = loadingText;
        if (arrow) arrow.style.display = 'none';
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.75';

        setTimeout(() => {
            span.textContent = successText;
            btn.style.opacity = '1';
            btn.style.background = 'linear-gradient(135deg, #2d8a4e, #4ade80)';
            btn.style.boxShadow = '0 4px 20px rgba(74,222,128,0.25)';
            setTimeout(() => {
                span.textContent = orig;
                if (arrow) arrow.style.display = '';
                btn.style.pointerEvents = '';
                btn.style.opacity = '';
                btn.style.background = '';
                btn.style.boxShadow = '';
            }, 2200);
        }, 1500);
    }

    // ============================================
    // DUST PARTICLES
    // ============================================
    function createDustParticles(count) {
        if (!particles) return;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'dust-particle';
            const size = 1 + Math.random() * 2.5;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = (Math.random() * 100) + '%';
            p.style.top = (60 + Math.random() * 40) + '%';
            p.style.setProperty('--drift-x', (-30 + Math.random() * 60) + 'px');
            p.style.setProperty('--drift-y', (-80 - Math.random() * 120) + 'px');
            const dur = 5 + Math.random() * 8;
            const del = Math.random() * 10;
            p.style.animation = `dustFloat ${dur}s linear ${del}s infinite`;
            particles.appendChild(p);
        }
    }
});

// Shake keyframes
const s = document.createElement('style');
s.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-8px)}30%{transform:translateX(8px)}45%{transform:translateX(-6px)}60%{transform:translateX(6px)}75%{transform:translateX(-3px)}90%{transform:translateX(3px)}}`;
document.head.appendChild(s);
