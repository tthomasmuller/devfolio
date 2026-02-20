/**
 * ═══════════════════════════════════════════════════════════
 * RENDER — js/render.js
 * Reads CONFIG and injects content into the DOM.
 * All UI logic lives here; config.js stays data-only.
 * ═══════════════════════════════════════════════════════════
 */

/* ──────────────────────────────────────────
   SVG ICON LIBRARY
────────────────────────────────────────── */
const ICONS = {
  github: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,

  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,

  twitter: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,

  dribbble: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm7.92 5.449a10.03 10.03 0 0 1 2.301 5.42c-.337-.069-3.705-.752-7.094-.326-.077-.186-.146-.379-.223-.572-.207-.527-.435-1.053-.671-1.562 3.753-1.528 5.47-3.733 5.687-3.96zM12 2.003c2.716 0 5.202 1.008 7.092 2.659-.181.202-1.735 2.262-5.368 3.622C11.9 6.07 9.96 4.27 9.71 4.035A10.056 10.056 0 0 1 12 2.003zm-4.643 1.635c.242.222 2.148 2.033 3.951 4.163-4.981 1.325-9.382 1.307-9.846 1.3A10.048 10.048 0 0 1 7.357 3.638zM1.992 12.014v-.26c.45.009 5.584.074 10.888-1.51.303.597.59 1.203.848 1.813-.133.037-.266.075-.398.119-5.484 1.773-8.398 6.613-8.645 7.04A9.994 9.994 0 0 1 1.992 12.014zm10.008 9.985a9.98 9.98 0 0 1-6.044-2.023c.211-.418 2.598-4.969 8.639-7.079l.036-.012a35.44 35.44 0 0 1 2.27 8.048 9.963 9.963 0 0 1-4.901 1.066zm6.648-1.756a37.246 37.246 0 0 0-2.109-7.561c3.127-.499 5.876.315 6.231.423a10.031 10.031 0 0 1-4.122 7.138z"/></svg>`,

  mail: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,

  'external-link': `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
};

const icon = (name) => ICONS[name] || '';

/* ──────────────────────────────────────────
   HELPERS
────────────────────────────────────────── */
const el = (id) => document.getElementById(id);
const set = (id, html) => { const e = el(id); if (e) e.innerHTML = html; };
const setText = (id, text) => { const e = el(id); if (e) e.textContent = text; };
const setAttr = (id, attr, val) => { const e = el(id); if (e) e.setAttribute(attr, val); };

function renderSocialLink(social) {
  return `
    <a href="${social.href}"
       class="social-link"
       aria-label="${social.label}"
       target="_blank"
       rel="noopener noreferrer"
       title="${social.label}">
      ${icon(social.icon)}
    </a>`;
}

/* ──────────────────────────────────────────
   META TAGS
────────────────────────────────────────── */
function renderMeta() {
  const m = CONFIG.meta;
  document.title = m.title;

  const setMeta = (id, content) => { const e = el(id); if (e) e.setAttribute('content', content); };
  setMeta('meta-description',  m.description);
  setAttr('meta-author',       'content', m.author);
  setAttr('meta-canonical',    'href', m.url);
  setMeta('og-title',          m.title);
  setMeta('og-description',    m.description);
  setMeta('og-image',          m.ogImage);
  setMeta('og-url',            m.url);
  setMeta('tw-title',          m.title);
  setMeta('tw-description',    m.description);
  setMeta('tw-image',          m.ogImage);

  // Structured Data
  const sd = el('structured-data');
  if (sd) {
    sd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type':    'Person',
      name:       m.author,
      url:        m.url,
      description: m.description,
    });
  }
}

/* ──────────────────────────────────────────
   NAVIGATION
────────────────────────────────────────── */
function renderNav() {
  const { nav } = CONFIG;

  // Logo
  const logoText = el('nav-logo-text');
  if (logoText) logoText.textContent = nav.logo.initials;
  const footerLogoText = el('footer-logo-text');
  if (footerLogoText) footerLogoText.textContent = nav.logo.initials;

  // Desktop links
  const linksHtml = nav.links.map(l =>
    `<li><a href="${l.href}">${l.label}</a></li>`
  ).join('');
  set('nav-links', linksHtml);
  set('mobile-nav-links', nav.links.map(l =>
    `<li><a href="${l.href}">${l.label}</a></li>`
  ).join(''));

  // Footer links
  set('footer-links', nav.links.map(l =>
    `<li><a href="${l.href}">${l.label}</a></li>`
  ).join(''));
}

/* ──────────────────────────────────────────
   HERO
────────────────────────────────────────── */
function renderHero() {
  const h = CONFIG.hero;

  // Badge
  set('hero-badge-text', h.badge);

  // Greeting & Name
  const headingEl = el('hero-heading');
  if (headingEl) {
    headingEl.innerHTML = `
      <span id="hero-greeting" class="hero-greeting">${h.greeting}</span>
      <span class="hero-name text-gradient">${h.name}</span>
    `;
  }

  // Description
  setText('hero-description', h.description);

  // Avatar
  const avatar = el('hero-avatar');
  if (avatar) {
    avatar.src = h.avatar;
    avatar.alt = h.avatarAlt;
  }

  // CTAs
  const ctaHtml = h.cta.map(c =>
    `<a href="${c.href}" class="btn btn-${c.style}">${c.label}</a>`
  ).join('');
  set('hero-cta', ctaHtml);

  // Social
  const socialHtml = `
    <span class="hero-social-label">Find me on</span>
    ${CONFIG.social.map(renderSocialLink).join('')}
  `;
  set('hero-social', socialHtml);

  // Stats (floating cards)
  if (h.stats && h.stats.length >= 2) {
    const card1Value = el('hero-stat-1-value');
    const card1Label = el('hero-stat-1-label');
    const card2Value = el('hero-stat-2-value');
    const card2Label = el('hero-stat-2-label');

    const s1 = h.stats[0];
    const s2 = h.stats[1];

    if (card1Value) card1Value.textContent = s1.value;
    if (card1Label) card1Label.textContent = s1.label;
    if (card2Value) card2Value.textContent = s2.value;
    if (card2Label) card2Label.textContent = s2.label;

    // Update icons
    const c1 = document.querySelector('.hero-card-1 .hero-card-icon');
    const c2 = document.querySelector('.hero-card-2 .hero-card-icon');
    if (c1) c1.textContent = s1.icon;
    if (c2) c2.textContent = s2.icon;
  }
}

/* ──────────────────────────────────────────
   ABOUT
────────────────────────────────────────── */
function renderAbout() {
  const a = CONFIG.about;

  // Image
  const img = el('about-image');
  if (img) {
    img.src = a.image;
    img.alt = a.imageAlt;
  }

  // Text paragraphs
  const textHtml = a.paragraphs.map(p => `<p>${p}</p>`).join('');
  set('about-text', textHtml);

  // Highlights
  const highlightsHtml = a.highlights.map(h => `
    <div class="about-highlight">
      <div class="about-highlight-value">${h.value}</div>
      <div class="about-highlight-label">${h.label}</div>
    </div>
  `).join('');
  set('about-highlights', highlightsHtml);

  // Resume button
  const resumeBtn = el('about-resume-btn');
  if (resumeBtn) {
    resumeBtn.href = a.resumeUrl;
    resumeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      ${a.resumeLabel}
    `;
  }
}

/* ──────────────────────────────────────────
   SKILLS
────────────────────────────────────────── */
function renderSkills() {
  const html = CONFIG.skills.categories.map(cat => `
    <div class="skill-category reveal-scale">
      <div class="skill-category-header">
        <div class="skill-category-icon" aria-hidden="true">${cat.icon}</div>
        <h3 class="skill-category-name">${cat.name}</h3>
      </div>
      <ul class="skill-list" role="list">
        ${cat.items.map(item => `
          <li class="skill-item">
            <span class="skill-item-icon" aria-hidden="true">${item.icon}</span>
            ${item.name}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  set('skills-categories', html);
}

/* ──────────────────────────────────────────
   PROJECTS
────────────────────────────────────────── */
function renderProjects() {
  const p = CONFIG.projects;

  // Filter buttons
  const filterHtml = p.filters.map((f, i) => `
    <button class="filter-btn ${i === 0 ? 'active' : ''}"
            data-filter="${f}"
            aria-pressed="${i === 0 ? 'true' : 'false'}">
      ${f}
    </button>
  `).join('');
  set('projects-filter', filterHtml);

  // Project cards
  const cardsHtml = p.items.map(proj => `
    <article class="project-card ${proj.featured ? 'featured' : ''} reveal-scale"
             role="listitem"
             data-category="${proj.category}">
      <div class="project-image">
        <img src="${proj.image}"
             alt="${proj.imageAlt}"
             loading="lazy"
             width="600"
             height="338" />
        ${proj.badge ? `<span class="project-badge">${proj.badge}</span>` : ''}
        <div class="project-links">
          ${proj.links.demo ? `
            <a href="${proj.links.demo}"
               class="project-link-btn"
               aria-label="View live demo of ${proj.title}"
               target="_blank"
               rel="noopener noreferrer"
               title="Live demo">
              ${icon('external-link')}
            </a>` : ''}
          ${proj.links.github ? `
            <a href="${proj.links.github}"
               class="project-link-btn"
               aria-label="View source code of ${proj.title} on GitHub"
               target="_blank"
               rel="noopener noreferrer"
               title="GitHub">
              ${icon('github')}
            </a>` : ''}
        </div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-description">${proj.description}</p>
        <div class="project-tags" aria-label="Technologies used">
          ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
  set('projects-grid', cardsHtml);

  // "More" button
  const moreBtn = el('projects-more-btn');
  if (moreBtn) {
    moreBtn.href = p.moreUrl;
    moreBtn.innerHTML = `
      ${p.moreLabel}
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
    `;
    if (p.moreUrl.startsWith('http')) {
      moreBtn.setAttribute('target', '_blank');
      moreBtn.setAttribute('rel', 'noopener noreferrer');
    }
  }

  // Init filter interaction
  initProjectFilter();
}

function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update button state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      // Filter cards
      cards.forEach(card => {
        const category = card.dataset.category;
        const matches = filter === 'All' || category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });
}

/* ──────────────────────────────────────────
   EXPERIENCE
────────────────────────────────────────── */
function renderExperience() {
  const html = CONFIG.experience.items.map((item, idx) => `
    <div class="timeline-item reveal-up" role="listitem" style="transition-delay: ${idx * 0.1}s">
      <div class="timeline-left" aria-hidden="true">
        <div class="timeline-dot"></div>
        <div class="timeline-line"></div>
      </div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span class="timeline-period">${item.period}</span>
          ${item.location ? `
            <span class="timeline-location">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${item.location}
            </span>` : ''}
        </div>
        <h3 class="timeline-role">${item.role}</h3>
        <div class="timeline-company">${item.company}</div>
        <p class="timeline-description">${item.description}</p>
        ${item.achievements && item.achievements.length ? `
          <ul class="timeline-achievements" role="list">
            ${item.achievements.map(a => `
              <li class="timeline-achievement">${a}</li>
            `).join('')}
          </ul>` : ''}
        ${item.tags && item.tags.length ? `
          <div class="project-tags" style="margin-top: 1rem;" aria-label="Technologies used">
            ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>` : ''}
      </div>
    </div>
  `).join('');

  set('timeline', html);
}

/* ──────────────────────────────────────────
   TESTIMONIALS
────────────────────────────────────────── */
function renderTestimonials() {
  const html = CONFIG.testimonials.items.map((t, idx) => `
    <article class="testimonial-card reveal-scale" role="listitem" style="transition-delay: ${idx * 0.08}s">
      <div class="testimonial-quote" aria-hidden="true">"</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-stars" aria-label="${t.stars} out of 5 stars">
        ${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}
      </div>
      <div class="testimonial-author">
        <img class="testimonial-avatar"
             src="${t.avatar}"
             alt="Photo of ${t.name}"
             width="48"
             height="48"
             loading="lazy" />
        <div class="testimonial-author-info">
          <span class="testimonial-name">${t.name}</span>
          <span class="testimonial-role">${t.role}</span>
          <span class="testimonial-company">${t.company}</span>
        </div>
      </div>
    </article>
  `).join('');

  set('testimonials-grid', html);
}

/* ──────────────────────────────────────────
   CONTACT
────────────────────────────────────────── */
function renderContact() {
  const c = CONFIG.contact;

  setText('contact-description', c.description);

  // Contact links
  const linksHtml = c.links.map(link => `
    <a href="${link.href}"
       class="contact-link"
       ${link.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
      <div class="contact-link-icon">${icon(link.icon)}</div>
      <div class="contact-link-body">
        <span class="contact-link-label">${link.label}</span>
        <span class="contact-link-value">${link.value}</span>
      </div>
    </a>
  `).join('');
  set('contact-links', linksHtml);

  // Store form endpoint for form.js
  const form = el('contact-form');
  if (form) form.dataset.endpoint = c.formEndpoint;
}

/* ──────────────────────────────────────────
   FOOTER
────────────────────────────────────────── */
function renderFooter() {
  const f = CONFIG.footer;

  setText('footer-tagline', f.tagline);
  setText('footer-copyright', f.copyright);

  // Social
  const socialHtml = CONFIG.social.map(renderSocialLink).join('');
  set('footer-social', socialHtml);
}

/* ──────────────────────────────────────────
   TYPING ANIMATION
────────────────────────────────────────── */
function initTypingAnimation() {
  const titleEl = el('hero-title');
  if (!titleEl) return;

  const titles = CONFIG.hero.titles;
  if (!titles || !titles.length) return;

  let titleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let isPaused = false;

  const SPEED_TYPE   = 80;
  const SPEED_DELETE = 40;
  const PAUSE_AFTER  = 2000;
  const PAUSE_BEFORE = 400;

  function tick() {
    const current = titles[titleIdx];

    if (isPaused) {
      isPaused = false;
      setTimeout(tick, PAUSE_BEFORE);
      return;
    }

    if (!isDeleting) {
      charIdx++;
      titleEl.innerHTML = `${current.slice(0, charIdx)}<span class="typed-cursor" aria-hidden="true">|</span>`;

      if (charIdx === current.length) {
        isDeleting = true;
        isPaused = true;
        setTimeout(tick, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    } else {
      charIdx--;
      titleEl.innerHTML = `${current.slice(0, charIdx)}<span class="typed-cursor" aria-hidden="true">|</span>`;

      if (charIdx === 0) {
        isDeleting = false;
        titleIdx = (titleIdx + 1) % titles.length;
        isPaused = true;
        setTimeout(tick, PAUSE_BEFORE);
        return;
      }
      setTimeout(tick, SPEED_DELETE);
    }
  }

  titleEl.setAttribute('aria-label', titles.join(', '));
  tick();
}

/* ──────────────────────────────────────────
   INIT ALL
────────────────────────────────────────── */
function renderAll() {
  renderMeta();
  renderNav();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderTestimonials();
  renderContact();
  renderFooter();
  initTypingAnimation();
}

// Run after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderAll);
} else {
  renderAll();
}
