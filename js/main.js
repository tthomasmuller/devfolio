/**
 * ═══════════════════════════════════════════════════════════
 * MAIN — js/main.js
 * Bootstrap and orchestrate all modules after render.
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  function init() {
    // Ensure IntersectionObserver is available
    if (!('IntersectionObserver' in window)) {
      // Polyfill fallback: make all reveal elements visible
      document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale')
        .forEach(el => el.classList.add('visible'));
    }

    // Mark nav transition style after theme is applied (prevents initial flash)
    setTimeout(() => {
      document.getElementById('nav-header')?.style.setProperty('transition', 'background var(--transition-base), box-shadow var(--transition-base), transform var(--transition-base)');
    }, 100);

    // Remove no-js fallback class if present
    document.documentElement.classList.remove('no-js');

    // Log credit (non-intrusive)
    console.info(
      '%c Portfolio Template ',
      'background: linear-gradient(135deg, #818cf8, #6366f1); color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      '\nCustomize → js/config.js'
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
