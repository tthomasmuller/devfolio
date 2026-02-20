/**
 * ═══════════════════════════════════════════════════════════
 * FORM — js/form.js
 * Contact form validation and async submission.
 * Replace CONFIG.contact.formEndpoint with your backend.
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  const VALIDATORS = {
    name(v)    { return v.trim().length >= 2 ? '' : 'Por favor, digite seu nome (mínimo 2 caracteres).'; },
    email(v)   { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Por favor, digite um email válido.'; },
    subject(v) { return v.trim().length >= 3 ? '' : 'Por favor, digite um assunto (mínimo 3 caracteres).'; },
    message(v) { return v.trim().length >= 20 ? '' : 'A mensagem deve ter no mínimo 20 caracteres.'; },
  };

  function getError(name, value) {
    return VALIDATORS[name] ? VALIDATORS[name](value) : '';
  }

  function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (input) input.classList.toggle('error', !!message);
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors() {
    Object.keys(VALIDATORS).forEach(field => showError(`form-${field}`, ''));
  }

  function validateForm(data) {
    let valid = true;
    Object.entries(data).forEach(([field, value]) => {
      const msg = getError(field, value);
      showError(`form-${field}`, msg);
      if (msg) valid = false;
    });
    return valid;
  }

  function setLoading(btn, loading) {
    btn.classList.toggle('loading', loading);
    btn.disabled = loading;
  }

  async function submitForm(endpoint, data) {
    // If endpoint is the placeholder, simulate success in demo mode
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      await new Promise(resolve => setTimeout(resolve, 1200)); // Simulate network
      return { ok: true };
    }

    const response = await fetch(endpoint, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body:    JSON.stringify(data),
    });

    return response;
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn  = document.getElementById('form-submit');
    const successMsg = document.getElementById('form-success');

    // Live validation on blur
    ['name', 'email', 'subject', 'message'].forEach(field => {
      const input = document.getElementById(`form-${field}`);
      if (!input) return;

      input.addEventListener('blur', () => {
        const msg = getError(field, input.value);
        showError(`form-${field}`, msg);
      });

      input.addEventListener('input', () => {
        // Clear error on input after it was shown
        if (input.classList.contains('error')) {
          const msg = getError(field, input.value);
          showError(`form-${field}`, msg);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const data = {
        name:    document.getElementById('form-name')?.value    || '',
        email:   document.getElementById('form-email')?.value   || '',
        subject: document.getElementById('form-subject')?.value || '',
        message: document.getElementById('form-message')?.value || '',
      };

      clearErrors();

      if (!validateForm(data)) return;

      const endpoint = form.dataset.endpoint;

      setLoading(submitBtn, true);

      try {
        const res = await submitForm(endpoint, data);

        if (res.ok) {
          form.reset();
          if (successMsg) {
            successMsg.hidden = false;
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          setTimeout(() => {
            if (successMsg) successMsg.hidden = true;
          }, 6000);
        } else {
          // Generic server error
          showError('form-message', 'Algo deu errado. Por favor, tente novamente ou envie um email diretamente.');
        }
      } catch (err) {
        console.error('Form submission error:', err);
        showError('form-message', 'Não foi possível enviar a mensagem. Por favor, tente novamente mais tarde.');
      } finally {
        setLoading(submitBtn, false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }

})();
