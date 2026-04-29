// =========================
// THEME MANAGER
// =========================
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './DisneyApp'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
const ThemeManager = (() => {
    const body         = document.body;
    const themeToggle  = document.getElementById('themeToggle');
    const ICONS        = { dark: '🌙', light: '☀️' };

    const apply = (theme) => {
        const isLight = theme === 'light';
        body.classList.toggle('light-mode', isLight);
        if (themeToggle) themeToggle.textContent = isLight ? ICONS.light : ICONS.dark;
    };

    const toggle = () => {
        const next = body.classList.contains('light-mode') ? 'dark' : 'light';
        apply(next);
        localStorage.setItem('theme', next);
    };

    const init = () => {
        apply(localStorage.getItem('theme') || 'dark');
        themeToggle?.addEventListener('click', toggle);
    };

    return { init };
})();

// =========================
// FILTER MANAGER
// =========================
const FilterManager = (() => {
    const LABELS = {
        all:     'Popular Movies',
        movie:   'Popular Movies',
        series:  'Popular Series',
        cartoon: 'Popular Cartoons',
    };

    // Card ni ko'rsatish/yashirish — smooth fade animatsiya bilan
    const setCardVisibility = (card, visible) => {
        if (visible) {
            card.style.display = 'block';
            // keyframe trigger uchun kichik kechikish
            requestAnimationFrame(() => {
                card.style.opacity  = '0';
                card.style.transform = 'translateY(20px)';
                requestAnimationFrame(() => {
                    card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                    card.style.opacity    = '1';
                    card.style.transform  = 'translateY(0)';
                });
            });
        } else {
            card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            card.style.opacity    = '0';
            card.style.transform  = 'translateY(12px)';
            setTimeout(() => { card.style.display = 'none'; }, 260);
        }
    };

    const filterCards = (cards, filter) => {
        cards.forEach(card => {
            const match = filter === 'all' || card.dataset.type === filter;
            setCardVisibility(card, match);
        });
    };

    const updateTitle = (titleEl, filter) => {
        if (!titleEl) return;
        titleEl.style.opacity = '0';
        titleEl.style.transform = 'translateY(-8px)';
        setTimeout(() => {
            titleEl.textContent = LABELS[filter] ?? LABELS.all;
            titleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            titleEl.style.opacity  = '1';
            titleEl.style.transform = 'translateY(0)';
        }, 150);
    };

    const init = () => {
        const navLinks = document.querySelectorAll('.nav a[data-filter]');
        const cards    = document.querySelectorAll('.movie-card');
        const titleEl  = document.querySelector('#section-title');

        if (!navLinks.length) return;

        const activate = (link) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const filter = link.dataset.filter ?? 'all';
            filterCards(cards, filter);
            updateTitle(titleEl, filter);
        };

        navLinks.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                activate(link);
            });
        });

        // Sahifa ochilganda birinchi linkni faollashtirish
        activate(navLinks[0]);
    };

    return { init };
})();

// =========================
// CARD STAGGER ANIMATION
// =========================
const CardAnimator = (() => {
    const init = () => {
        const cards = document.querySelectorAll('.movie-card');
        cards.forEach((card, i) => {
            card.style.animationDelay = `${i * 0.07}s`;
        });
    };
    return { init };
})();

// =========================
// HEADER SCROLL EFFECT
// =========================
const HeaderScroll = (() => {
    const init = () => {
        const header = document.querySelector('.header');
        if (!header) return;

        const onScroll = () => {
            if (window.scrollY > 40) {
                header.style.background = 'rgba(6, 8, 15, 0.85)';
                header.style.backdropFilter = 'blur(32px) saturate(200%)';
            } else {
                header.style.background = '';
                header.style.backdropFilter = '';
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
    };
    return { init };
})();

// =========================
// BOOTSTRAP
// =========================
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    FilterManager.init();
    CardAnimator.init();
    HeaderScroll.init();
});