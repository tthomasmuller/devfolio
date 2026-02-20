/**
 * ═══════════════════════════════════════════════════════════
 * ANIMATIONS — js/animations.js
 * Scroll-reveal (IntersectionObserver), nav scroll state,
 * back-to-top, active nav link, and smooth parallax.
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  /* ──────────────────────────────────────────
     SCROLL REVEAL
  ────────────────────────────────────────── */
  function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
    );

    if (!targets.length) return;

    // Check reduced motion preference
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      targets.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal (performance)
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px',
    });

    targets.forEach(el => observer.observe(el));
  }

  /* ──────────────────────────────────────────
     STAGGER GRID CHILDREN
  ────────────────────────────────────────── */
  function initStaggerChildren() {
    const grids = document.querySelectorAll('.stagger-children');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.reveal-up, .reveal-scale');
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 80);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    grids.forEach(g => observer.observe(g));
  }

  /* ──────────────────────────────────────────
     NAV SCROLL STATE
  ────────────────────────────────────────── */
  function initNavScroll() {
    const nav = document.getElementById('nav-header');
    if (!nav) return;

    let lastScroll = 0;
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // Scrolled class (background)
          nav.classList.toggle('scrolled', scrollY > 20);

          // Hide/show nav on scroll direction (optional UX pattern)
          if (scrollY > 80) {
            if (scrollY > lastScroll + 4) {
              nav.style.transform = 'translateY(-100%)';
            } else if (lastScroll > scrollY + 4) {
              nav.style.transform = 'translateY(0)';
            }
          } else {
            nav.style.transform = 'translateY(0)';
          }

          lastScroll = scrollY;
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ──────────────────────────────────────────
     ACTIVE NAV LINK (Scrollspy)
  ────────────────────────────────────────── */
  function initScrollspy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu-links a');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: `-${document.getElementById('nav-header')?.offsetHeight || 72}px 0px -50% 0px`,
    });

    sections.forEach(s => observer.observe(s));
  }

  /* ──────────────────────────────────────────
     BACK TO TOP
  ────────────────────────────────────────── */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ──────────────────────────────────────────
     MOBILE MENU TOGGLE
  ────────────────────────────────────────── */
  function initMobileMenu() {
    const toggle = document.getElementById('nav-mobile-toggle');
    const menu   = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      menu.hidden = isOpen;
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) closeMenu();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !toggle.contains(e.target) && !menu.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ──────────────────────────────────────────
     SMOOTH SCROLL (for older browsers)
  ────────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ──────────────────────────────────────────
     HERO PARALLAX (subtle)
  ────────────────────────────────────────── */
  function initHeroParallax() {
    const glow = document.querySelector('.hero-bg-glow');
    if (!glow) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          glow.style.transform = `translateY(${y * 0.25}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     HOVER 3D TILT (project cards)
  ────────────────────────────────────────── */
  function initCardTilt() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = document.querySelectorAll('.project-card, .testimonial-card');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ──────────────────────────────────────────
     COUNTER ANIMATION (about highlights)
  ────────────────────────────────────────── */
  function initCounters() {
    const counters = document.querySelectorAll('.about-highlight-value');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const rawText = el.textContent.trim();
        const num = parseInt(rawText, 10);
        const suffix = rawText.replace(/[0-9]/g, '');

        if (isNaN(num)) return;

        let start = 0;
        const duration = 1200;
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out quad
          const eased = 1 - (1 - progress) * (1 - progress);
          start = Math.floor(eased * num);
          el.textContent = start + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  /* ──────────────────────────────────────────
     INIT
  ────────────────────────────────────────── */
  function init() {
    initScrollReveal();
    initStaggerChildren();
    initNavScroll();
    initScrollspy();
    initBackToTop();
    initMobileMenu();
    initSmoothScroll();
    initHeroParallax();

    // Card tilt & counters run after render
    setTimeout(() => {
      initCardTilt();
      initCounters();
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
