(() => {
    const body = document.body;
    const header = document.querySelector('[data-header]');
    const nav = document.querySelector('[data-nav]');
    const toggle = document.querySelector('[data-menu-toggle]');

    if (header) {
        const syncHeader = () => {
            header.classList.toggle('is-scrolled', window.scrollY > 8);
        };

        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
    }

    if (toggle && nav) {
        const closeMenu = () => {
            nav.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            body.classList.remove('menu-open');
        };

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            body.classList.toggle('menu-open', isOpen);
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    }

    document.querySelectorAll('details').forEach((details) => {
        details.addEventListener('toggle', () => {
            if (!details.open) {
                return;
            }

            document.querySelectorAll('details[open]').forEach((opened) => {
                if (opened !== details && opened.closest('.faq-list')) {
                    opened.removeAttribute('open');
                }
            });
        });
    });

    document.querySelectorAll('[data-call-link]').forEach((link) => {
        link.addEventListener('click', () => {
            try {
                localStorage.setItem('mystang_last_call_click', new Date().toISOString());
            } catch {
                /* Storage can be disabled; calling must still work. */
            }
        });
    });
})();
