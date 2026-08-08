document.addEventListener('DOMContentLoaded', () => {
    // --- Sidebar Toggle Logic for 1024px and below ---
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const dashboardSidebar = document.getElementById('dashboardSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');

    const openSidebar = () => {
        if (!dashboardSidebar) return;
        dashboardSidebar.classList.add('active');
        if (sidebarBackdrop) sidebarBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeSidebar = () => {
        if (!dashboardSidebar) return;
        dashboardSidebar.classList.remove('active');
        if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (sidebarToggleBtn) {
        sidebarToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (dashboardSidebar.classList.contains('active')) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', closeSidebar);
    }

    if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener('click', closeSidebar);
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dashboardSidebar && dashboardSidebar.classList.contains('active')) {
            closeSidebar();
        }
    });

    // --- Theme Toggle ---
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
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

    // --- Book a Class Modal Logic (Mockup) ---
    const bookButtons = document.querySelectorAll('.btn-book-class');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = e.target.innerText;
            
            e.target.innerText = 'Booked!';
            e.target.style.backgroundColor = 'var(--success)';
            e.target.style.borderColor = 'var(--success)';
            e.target.style.color = '#000';
            
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.backgroundColor = '';
                e.target.style.borderColor = '';
                e.target.style.color = '';
            }, 3000);
        });
    });

    // --- Back to Top ---
    // Mirrors main.js; the dashboard loads this file instead of main.js.
    const backToTop = document.querySelector('.back-to-top');

    if (backToTop) {
        const toggleBackToTop = () => {
            backToTop.classList.toggle('is-visible', window.scrollY > 400);
        };

        toggleBackToTop();
        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTop.addEventListener('click', () => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        });
    }

    // --- Dashboard Tabs ---
    const tabLinks = document.querySelectorAll('.dashboard-tab-link');
    const tabContents = document.querySelectorAll('.dashboard-tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            tabLinks.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // A tab can be reached from more than one place (sidebar, top bar, welcome
            // banner), so mark every link pointing at it - not just the one clicked -
            // otherwise the sidebar loses its highlight.
            document.querySelectorAll(`.dashboard-tab-link[href="#${targetId}"]`)
                .forEach(l => l.classList.add('active'));

            const targetEl = document.getElementById(targetId);
            if (targetEl) targetEl.classList.add('active');

            // Auto-close sidebar on mobile/tablet after tab selection
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });
});

