document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Drawer ---
    const hamburger = document.querySelector('.hamburger');
    const drawerClose = document.querySelector('.drawer-close');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const overlay = document.querySelector('.overlay');

    const toggleDrawer = () => {
        if (!mobileDrawer) return;
        mobileDrawer.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    };

    if (hamburger) hamburger.addEventListener('click', toggleDrawer);
    if (drawerClose) drawerClose.addEventListener('click', toggleDrawer);
    if (overlay) overlay.addEventListener('click', toggleDrawer);

    // --- Theme Toggle (Dark/Light) ---
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark'; // Dark default for IronCore
    document.documentElement.setAttribute('data-theme', currentTheme);

    const switchTheme = () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', switchTheme);
    });

    // --- RTL Toggle ---
    const rtlToggles = document.querySelectorAll('.rtl-toggle');
    const currentDir = localStorage.getItem('dir') || 'ltr';
    document.documentElement.setAttribute('dir', currentDir);
    if (currentDir === 'rtl') {
        const rtlLink = document.createElement('link');
        rtlLink.rel = 'stylesheet';
        rtlLink.href = 'assets/css/rtl.css';
        rtlLink.id = 'rtl-stylesheet';
        document.head.appendChild(rtlLink);
    }

    const switchRtl = () => {
        const dir = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', dir);
        localStorage.setItem('dir', dir);

        if (dir === 'rtl') {
            const rtlLink = document.createElement('link');
            rtlLink.rel = 'stylesheet';
            rtlLink.href = 'assets/css/rtl.css';
            rtlLink.id = 'rtl-stylesheet';
            document.head.appendChild(rtlLink);
        } else {
            const rtlLink = document.getElementById('rtl-stylesheet');
            if (rtlLink) rtlLink.remove();
        }
    };

    rtlToggles.forEach(toggle => {
        toggle.addEventListener('click', switchRtl);
    });

    // --- Back to Top ---
    const backToTop = document.querySelector('.back-to-top');

    if (backToTop) {
        const toggleBackToTop = () => {
            backToTop.classList.toggle('is-visible', window.scrollY > 400);
        };

        // Run once up front so a reloaded page that restores its scroll position
        // shows the button without waiting for the first scroll event.
        toggleBackToTop();
        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTop.addEventListener('click', () => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }

    // --- Scroll Animations (Slide up / Fade in) ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // --- Count-Up Stats ---
    // Any element with data-count-to animates 0 -> target the first time it scrolls
    // into view. data-suffix keeps the unit ("k+", "/7") out of the number itself.
    const counters = document.querySelectorAll('[data-count-to]');

    if (counters.length) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const runCounter = (el) => {
            const target = parseFloat(el.dataset.countTo);
            const suffix = el.dataset.suffix || '';
            const duration = parseInt(el.dataset.countDuration, 10) || 1800;
            // data-count-from lets a year tick over a believable range instead of
            // spinning up from zero, which reads as a random number.
            const from = parseFloat(el.dataset.countFrom) || 0;

            if (prefersReducedMotion || isNaN(target)) {
                el.textContent = target + suffix;
                return;
            }

            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                // easeOutCubic: fast off the mark, settles gently on the final figure
                const eased = 1 - Math.pow(1 - progress, 3);

                el.textContent = Math.round(from + (target - from) * eased) + suffix;

                if (progress < 1) requestAnimationFrame(step);
            };

            requestAnimationFrame(step);
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach(el => counterObserver.observe(el));
    }
});
// --- Facility Tour Video Modal ---
const tourPlayBtn = document.querySelector('.tour-play-btn');
const videoModal = document.getElementById('tourVideoModal');
const videoModalClose = document.querySelector('.video-modal-close');
const videoModalPlayer = document.querySelector('.video-modal-player');

if (tourPlayBtn) {
    tourPlayBtn.addEventListener('click', () => {
        videoModal.style.display = 'flex';
        videoModalPlayer.play();
        document.body.style.overflow = 'hidden';
    });
}

const closeTourModal = () => {
    videoModal.style.display = 'none';
    videoModalPlayer.pause();
    videoModalPlayer.currentTime = 0;
    document.body.style.overflow = '';
};

if (videoModalClose) videoModalClose.addEventListener('click', closeTourModal);
if (videoModal) {
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) closeTourModal();
    });
}