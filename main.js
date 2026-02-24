document.addEventListener('DOMContentLoaded', () => {

    // === Sticky Nav ===
    const nav = document.getElementById('nav');
    if (nav) {
        const onScroll = () => {
            nav.classList.toggle('is-scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // === Mobile Hamburger ===
    const toggle = document.getElementById('nav-toggle');
    const navCta = document.getElementById('nav-cta');
    if (toggle && navCta) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('is-open');
            navCta.classList.toggle('is-open');
        });
        // Close on link click
        navCta.addEventListener('click', () => {
            toggle.classList.remove('is-open');
            navCta.classList.remove('is-open');
        });
    }

    // === Scroll Reveal (IntersectionObserver) ===
    const animEls = document.querySelectorAll('.anim-up');
    if (animEls.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        animEls.forEach(el => io.observe(el));
    } else {
        // Fallback: show all
        animEls.forEach(el => el.classList.add('is-visible'));
    }

    // === Counter Animation ===
    const counters = document.querySelectorAll('.counter');
    if (counters.length && 'IntersectionObserver' in window) {
        const cio = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting && !e.target.classList.contains('done')) {
                    e.target.classList.add('done');
                    const target = parseInt(e.target.dataset.target);
                    let current = 0;
                    const step = Math.ceil(target / 60);
                    const tick = () => {
                        current += step;
                        if (current >= target) {
                            e.target.textContent = target;
                        } else {
                            e.target.textContent = current;
                            requestAnimationFrame(tick);
                        }
                    };
                    tick();
                    cio.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => cio.observe(c));
    }
});
