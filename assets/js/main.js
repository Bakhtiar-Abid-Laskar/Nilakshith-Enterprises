/**
 * main.js — Nilakshith Enterprise Unified Script
 * Handles: preloader, scroll reveal animations, navbar scroll state,
 * mobile drawer menu with focus trap, counter animation, FAQ accordion,
 * active page highlights, and WhatsApp floating tooltip.
 */

'use strict';

// Helpers
const qs = (sel, root = document) => root.querySelector(sel);
const qsAll = (sel, root = document) => [...root.querySelectorAll(sel)];

/**
 * 1. PRELOADER & SKELETON LOADER
 */
function initPreloader() {
  const loader = qs('.preloader');
  if (!loader) return;

  // Inject responsive skeleton screen layout matching the website structure
  loader.innerHTML = `
    <div class="skeleton-wrapper" aria-hidden="true">
      <div class="skeleton-header">
        <div class="skeleton-logo skeleton-pulse"></div>
        <div class="skeleton-nav skeleton-pulse"></div>
      </div>
      <div class="skeleton-hero">
        <div class="skeleton-hero-left">
          <div class="skeleton-badge skeleton-pulse"></div>
          <div class="skeleton-title skeleton-pulse"></div>
          <div class="skeleton-text skeleton-pulse"></div>
          <div class="skeleton-ctas">
            <div class="skeleton-btn skeleton-pulse"></div>
            <div class="skeleton-btn skeleton-pulse"></div>
          </div>
        </div>
        <div class="skeleton-hero-right skeleton-pulse"></div>
      </div>
    </div>
  `;

  const done = () => {
    // Add loaded class to trigger CSS fade-out transition
    loader.classList.add('loaded');
    // Prevent screen reader interference once loaded
    loader.setAttribute('aria-hidden', 'true');
  };

  if (document.readyState === 'complete') {
    done();
  } else {
    window.addEventListener('load', done);
  }
}

/**
 * 2. NAVBAR SCROLL CLASS
 */
function initNavScroll() {
  const nav = qs('.navbar');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check immediately on load
}

/**
 * 3. MOBILE MENU DRAWER (with focus trap)
 */
function initMobileMenu() {
  const toggle = qs('.nav-toggle');
  const overlay = qs('.nav-overlay');
  const drawer = qs('.nav-drawer');
  if (!toggle || !overlay || !drawer) return;

  const focusableElements = drawer.querySelectorAll('a, button');
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  function openMenu() {
    toggle.classList.add('open');
    overlay.classList.add('open');
    drawer.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (firstFocusable) firstFocusable.focus();

    const mainEl = qs('#main');
    const footerEl = qs('footer');
    if (mainEl) mainEl.setAttribute('aria-hidden', 'true');
    if (footerEl) footerEl.setAttribute('aria-hidden', 'true');
  }

  function closeMenu() {
    toggle.classList.remove('open');
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    const mainEl = qs('#main');
    const footerEl = qs('footer');
    if (mainEl) mainEl.removeAttribute('aria-hidden');
    if (footerEl) footerEl.removeAttribute('aria-hidden');
  }

  toggle.addEventListener('click', () => {
    if (drawer.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  // Escape key closes drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Focus trap inside drawer
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          if (lastFocusable) lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          if (firstFocusable) firstFocusable.focus();
          e.preventDefault();
        }
      }
    }
  });
}

/**
 * 4. ACTIVE NAV LINK HIGHLIGHT
 */
function initActiveNav() {
  const normalize = (p) => {
    let s = (p || '/').replace(/\/+$/, '');
    if (s === '' || s === '/index.html' || s === 'index.html') return '/';
    s = s.replace(/\.html$/, '');
    return s.startsWith('/') ? s : '/' + s;
  };
  const current = normalize(window.location.pathname);
  const allLinks = qsAll('.nav-menu__link, .nav-drawer__link');
  allLinks.forEach((link) => {
    const href = normalize(link.getAttribute('href') || '/');
    const isBlogPost = current.startsWith('/blog/') && href === '/blog';
    if (href === current || isBlogPost) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * 5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
 */
function initScrollAnimations() {
  const elements = qsAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -20px 0px'
  });

  elements.forEach((el) => observer.observe(el));
}

/**
 * 6. NUMERICAL COUNTERS ANIMATION
 */
function initCounters() {
  const counters = qsAll('[data-count-up]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animate = (el) => {
    const target = parseFloat(el.getAttribute('data-count-up'));
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const isFloat = String(target).includes('.');
    const duration = 2000;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      const value = target * eased;
      el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => observer.observe(c));
}

/**
 * 7. FAQ ACCORDION (Subpages)
 */
function initFAQ() {
  const items = qsAll('.faq-item');
  if (!items.length) return;

  items.forEach((item, idx) => {
    const question = qs('.faq-item__question', item);
    const answer = qs('.faq-item__answer', item);
    if (!question || !answer) return;

    // Set unique IDs for relation mapping
    const questionId = question.id || `faq-q-${idx}`;
    const answerId = answer.id || `faq-a-${idx}`;
    question.id = questionId;
    answer.id = answerId;

    // Dynamic A11y attributes
    question.setAttribute('tabindex', '0');
    question.setAttribute('role', 'button');
    question.setAttribute('aria-expanded', 'false');
    question.setAttribute('aria-controls', answerId);

    function toggleFAQ() {
      const isOpen = item.classList.contains('open');

      // Close all other FAQs (accordion functionality)
      items.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          const otherQ = qs('.faq-item__question', otherItem);
          const otherAnswer = qs('.faq-item__answer', otherItem);
          if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
          if (otherAnswer) otherAnswer.style.maxHeight = '';
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '';
      } else {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    }

    question.addEventListener('click', toggleFAQ);

    // Support Space and Enter keypresses
    question.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleFAQ();
      }
    });
  });
}

/**
 * 8. SCROLL TO TOP BUTTON
 */
function initScrollToTop() {
  const btn = qs('.scroll-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * 9. FLOATING WHATSAPP BUTTON ACCESSIBILITY
 */
function initFloatingWhatsApp() {
  const wrapper = qs('.wa-float-wrapper');
  const tooltip = qs('.wa-tooltip');
  if (!wrapper || !tooltip) return;

  const fab = qs('.wa-float', wrapper);
  if (fab) {
    fab.addEventListener('focus', () => {
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translateX(0)';
    });
    fab.addEventListener('blur', () => {
      tooltip.style.opacity = '';
      tooltip.style.transform = '';
    });
  }
}

/**
 * 10. STEP DASHED LINE CONNECTOR ANIMATION
 */
function initStepConnectors() {
  const lines = qsAll('.step-connector__line');
  if (!lines.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('animated'), 300);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  lines.forEach((line) => observer.observe(line));
}


/**
 * 12. WHATSAPP CHOICE MODAL INJECTION & LOGIC
 */
function initWhatsAppModal() {
  const waFab = qs('.wa-float');
  if (!waFab) return;

  const wrapper = qs('.wa-float-wrapper');
  if (!wrapper) return;

  // Inject modal markup into DOM if not present
  let modalOverlay = qs('.wa-modal-overlay');
  if (!modalOverlay) {
    const modalHTML = `
      <div class="wa-modal-overlay" id="wa-choice-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="wa-modal-title-id">
        <div class="wa-modal-card">
          <div class="wa-modal-header">
            <span class="wa-modal-title" id="wa-modal-title-id">How can we help you?</span>
            <button type="button" class="wa-modal-close" aria-label="Close modal">&times;</button>
          </div>
          <div class="wa-modal-body">
            <span class="wa-modal-subtitle">Select your enquiry type</span>
            <div class="wa-modal-options">
              <label class="wa-modal-option">
                <input type="radio" name="wa-enquiry-type" value="broadband" checked>
                <span class="wa-modal-option-card">
                  <span class="wa-modal-option-icon">🌐</span>
                  <span class="wa-modal-option-text">New Broadband Connection</span>
                </span>
              </label>
              <label class="wa-modal-option">
                <input type="radio" name="wa-enquiry-type" value="cctv">
                <span class="wa-modal-option-card">
                  <span class="wa-modal-option-icon">🎥</span>
                  <span class="wa-modal-option-text">CCTV Camera Installation</span>
                </span>
              </label>
              <label class="wa-modal-option">
                <input type="radio" name="wa-enquiry-type" value="amc">
                <span class="wa-modal-option-card">
                  <span class="wa-modal-option-icon">🛡️</span>
                  <span class="wa-modal-option-text">CCTV Annual Maintenance (AMC)</span>
                </span>
              </label>
              <label class="wa-modal-option">
                <input type="radio" name="wa-enquiry-type" value="networking">
                <span class="wa-modal-option-card">
                  <span class="wa-modal-option-icon">💻</span>
                  <span class="wa-modal-option-text">IT Networking &amp; Support</span>
                </span>
              </label>
              <label class="wa-modal-option">
                <input type="radio" name="wa-enquiry-type" value="general">
                <span class="wa-modal-option-card">
                  <span class="wa-modal-option-icon">❓</span>
                  <span class="wa-modal-option-text">General Enquiry</span>
                </span>
              </label>
            </div>
            
            <div class="wa-modal-text-group">
              <label for="wa-modal-custom-text" class="wa-modal-label">Additional details (Optional)</label>
              <textarea id="wa-modal-custom-text" class="wa-modal-textarea" placeholder="E.g., location, package name, or number of cameras..."></textarea>
            </div>
          </div>
          <div class="wa-modal-footer">
            <button type="button" class="btn btn--outline wa-modal-cancel">Cancel</button>
            <button type="button" class="btn btn--whatsapp-modal" id="wa-modal-submit-btn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.965L2 22l5.233-1.371a9.944 9.944 0 0 0 4.773 1.216h.004c5.506 0 9.989-4.478 9.99-9.984A9.995 9.995 0 0 0 12.012 2zm5.793 13.593c-.319.897-1.558 1.637-2.146 1.745-.589.108-1.168.162-3.834-.912-3.41-1.376-5.607-4.85-5.777-5.077-.17-.228-1.357-1.802-1.357-3.437 0-1.636.852-2.438 1.157-2.775.305-.336.666-.42.887-.42h.638c.204 0 .476.006.697.528.221.522.756 1.834.821 1.971.066.137.108.297.017.476-.09.18-.135.297-.272.456-.137.159-.289.356-.413.476-.137.137-.282.287-.121.562.161.275.717 1.183 1.536 1.91.543.484.992.836 1.357 1.019.365.183.578.115.756-.09.178-.205.757-.88 1.012-1.222.256-.341.512-.284.862-.153.35.13.222.102 2.222 1.102.13.065.215.297.16.592z"/></svg>
              Open WhatsApp Chat
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modalOverlay = qs('.wa-modal-overlay');
  }

  const closeBtn = qs('.wa-modal-close', modalOverlay);
  const cancelBtn = qs('.wa-modal-cancel', modalOverlay);
  const submitModalBtn = qs('#wa-modal-submit-btn', modalOverlay);
  const customTextarea = qs('#wa-modal-custom-text', modalOverlay);

  function openModal(e) {
    e.preventDefault();
    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus first active input
    const firstRadio = qs('input[name="wa-enquiry-type"]', modalOverlay);
    if (firstRadio) firstRadio.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    waFab.focus();
  }

  // Bind trigger click
  waFab.addEventListener('click', openModal);

  // Bind close buttons
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  // Close when clicking overlay backdrop
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Keyboard support: Escape closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  // Handle submit action
  if (submitModalBtn) {
    submitModalBtn.addEventListener('click', () => {
      const type = qs('input[name="wa-enquiry-type"]:checked', modalOverlay)?.value || 'general';
      const details = customTextarea?.value.trim() || '';

      let baseMessage = 'Hi Nilakshith Enterprise, ';
      if (type === 'broadband') {
        baseMessage += 'I would like to enquire about getting a new broadband internet connection.';
      } else if (type === 'cctv') {
        baseMessage += 'I would like to get a quote for a professional CCTV surveillance camera installation.';
      } else if (type === 'amc') {
        baseMessage += 'I would like to enquire about your CCTV Annual Maintenance Contract (AMC) plans.';
      } else if (type === 'networking') {
        baseMessage += 'I would like to discuss an IT networking or business connectivity project.';
      } else {
        baseMessage += 'I have a general enquiry regarding your services.';
      }

      if (details) {
        baseMessage += ` Here are some details: ${details}`;
      }

      const waURL = `https://wa.me/919706817032?text=${encodeURIComponent(baseMessage)}`;
      
      closeModal();
      window.open(waURL, '_blank', 'noopener,noreferrer');
    });
  }
}

/**
 * 13. NATIVE GOOGLE FORM INTEGRATION & DYNAMIC LOGIC
 */
function initEnquiryForm() {
  const form = qs('#enquiry-form');
  if (!form) return;

  const successCard = qs('#form-success-card');
  const errorCard = qs('#form-error-card');
  const serviceSelect = qs('#form-service');
  const submitBtn = qs('.form-submit-btn', form);
  const btnText = qs('.btn-text', submitBtn);
  const btnSpinner = qs('.btn-spinner', submitBtn);

  const condBroadband = qs('#form-cond-broadband');
  const condCctv = qs('#form-cond-cctv');
  const condNetworking = qs('#form-cond-networking');

  // Input elements for conditional fields
  const broadbandPlan = qs('#form-broadband-plan');
  const cctvCameras = qs('#form-cctv-cameras');
  const networkingReqs = qs('#form-networking-reqs');

  // Helper to show/hide group and update "required" attributes on inputs
  function toggleGroup(group, show, inputEl) {
    if (!group) return;
    if (show) {
      group.classList.remove('hidden');
      if (inputEl) inputEl.setAttribute('required', 'true');
    } else {
      group.classList.add('hidden');
      if (inputEl) {
        inputEl.removeAttribute('required');
        inputEl.value = ''; // Reset value
        // Clear validation errors
        const groupParent = inputEl.closest('.form-group');
        if (groupParent) groupParent.classList.remove('has-error');
      }
    }
  }

  // Handle Dynamic Fields
  if (serviceSelect) {
    serviceSelect.addEventListener('change', () => {
      const val = serviceSelect.value;
      
      toggleGroup(condBroadband, val === 'Internet Broadband', broadbandPlan);
      toggleGroup(condCctv, val === 'CCTV Installation', cctvCameras);
      toggleGroup(condNetworking, val === 'Networking Services', networkingReqs);
    });
  }

  // Inject honeypot & form load timestamp for spam protection (F3)
  let honeypot = qs('input[name="website_url"]', form);
  if (!honeypot) {
    honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website_url';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    honeypot.setAttribute('aria-hidden', 'true');
    honeypot.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0;';
    form.appendChild(honeypot);
  }
  const formLoadedAt = Date.now();

  // Link each field to its inline error message via aria-describedby (F2)
  qsAll('.form-group', form).forEach((group, idx) => {
    const field = group.querySelector('input, select, textarea');
    const errEl = group.querySelector('.form-error, .error-message');
    if (field && errEl) {
      if (!errEl.id) errEl.id = `field-err-${idx}`;
      const existing = field.getAttribute('aria-describedby') || '';
      if (!existing.includes(errEl.id)) {
        field.setAttribute('aria-describedby', (existing + ' ' + errEl.id).trim());
      }
    }
  });

  // Field validation helper
  function validateField(field) {
    const parent = field.closest('.form-group');
    if (!parent) return true;

    let isValid = true;
    if (!field.checkValidity()) {
      isValid = false;
    }

    if (field.id === 'form-phone') {
      const digits = (field.value || '').replace(/\D/g, '');
      if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
        isValid = false;
      }
    }

    if (field.id === 'form-pincode') {
      const pinRegex = /^\d{6}$/;
      if (field.value && !pinRegex.test(field.value)) {
        isValid = false;
      }
    }

    if (isValid) {
      parent.classList.remove('has-error');
      field.removeAttribute('aria-invalid');
    } else {
      parent.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');
    }

    return isValid;
  }

  // Add validation on blur and input to keep UX high-quality
  const inputsToValidate = form.querySelectorAll('input, select, textarea');
  inputsToValidate.forEach(field => {
    ['blur', 'input', 'change'].forEach(eventType => {
      field.addEventListener(eventType, () => {
        const parent = field.closest('.form-group');
        if (parent && (parent.classList.contains('has-error') || eventType === 'blur')) {
          validateField(field);
        }
      });
    });
  });

  let isSubmitting = false;

  // Handle Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Validate all fields
    let formIsValid = true;
    let firstErrorField = null;

    inputsToValidate.forEach(field => {
      if (field.name === 'website_url') return;
      const condGroup = field.closest('.form-conditional-group');
      const isFieldActive = !condGroup || !condGroup.classList.contains('hidden');

      if (isFieldActive) {
        const isFieldValid = validateField(field);
        if (!isFieldValid) {
          formIsValid = false;
          if (!firstErrorField) firstErrorField = field;
        }
      }
    });

    if (!formIsValid) {
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorField.focus();
      }
      return;
    }

    const showInlineError = (msg) => {
      if (errorCard) {
        const msgEl = errorCard.querySelector('p') || errorCard;
        if (msgEl) msgEl.textContent = msg;
        errorCard.classList.remove('hidden');
        errorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        alert(msg);
      }
    };

    if (!navigator.onLine) {
      showInlineError('You appear to be offline. Your typed details are safe—please reconnect and try again, or call +91 97068 17032.');
      return;
    }

    if (errorCard) errorCard.classList.add('hidden');

    const userName = qs('#form-name')?.value || 'Customer';
    isSubmitting = true;
    submitBtn.setAttribute('disabled', 'true');
    if (btnText) btnText.textContent = 'Submitting...';
    if (btnSpinner) btnSpinner.classList.remove('hidden');

    const payload = {};
    new FormData(form).forEach((value, key) => {
      payload[key] = value;
    });
    payload._form_ts = formLoadedAt;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        showInlineError(result.error || 'Could not submit your enquiry. Your details are preserved—please try again or WhatsApp +91 97068 17032.');
        return;
      }

      form.reset();
      toggleGroup(condBroadband, false, broadbandPlan);
      toggleGroup(condCctv, false, cctvCameras);
      toggleGroup(condNetworking, false, networkingReqs);

      const successNameSpan = qs('#success-name');
      if (successNameSpan) successNameSpan.textContent = userName;
      form.classList.add('hidden');
      if (successCard) {
        successCard.classList.remove('hidden');
        successCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (err) {
      showInlineError('Network error while submitting. Your typed details are preserved—please retry or call +91 97068 17032.');
    } finally {
      isSubmitting = false;
      submitBtn.removeAttribute('disabled');
      if (btnText) btnText.textContent = 'Submit Enquiry';
      if (btnSpinner) btnSpinner.classList.add('hidden');
    }
  });

  // Reset and Retry triggers
  const resetBtn = qs('#form-reset-btn');
  const retryBtn = qs('#form-retry-btn');

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (successCard) successCard.classList.add('hidden');
      form.classList.remove('hidden');
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      if (errorCard) errorCard.classList.add('hidden');
      form.classList.remove('hidden');
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}

/**
 * 14. COOKIE CONSENT BANNER, PREFERENCES MODAL & CONSENT MODE V2
 */
function initCookieConsent() {
  const banner = qs('#cookie-consent-banner');
  const modal = qs('#cookie-prefs-modal');
  const acceptBtn = qs('#btn-accept-cookies');
  const rejectBtn = qs('#btn-reject-cookies');
  const prefsBtn = qs('#btn-prefs-cookies');
  const closeModalBtn = qs('#btn-close-cookie-modal');
  const savePrefsBtn = qs('#btn-save-cookie-prefs');
  const acceptAllModalBtn = qs('#btn-accept-all-modal');
  const prefFunctional = qs('#pref-functional');
  const prefAnalytics = qs('#pref-analytics');
  const CONSENT_KEY = 'ne_consent_v1';

  const applyConsent = (state) => {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'update', {
      analytics_storage: state.analytics ? 'granted' : 'denied',
      functionality_storage: state.functional ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    document.documentElement.dataset.consentFunctional = state.functional ? '1' : '0';
    document.documentElement.dataset.consentAnalytics = state.analytics ? '1' : '0';

    // Load deferred map iframes only when functional consent is granted (or user clicks Load Map)
    if (state.functional) {
      qsAll('iframe[data-consent-src]').forEach((iframe) => {
        if (!iframe.getAttribute('src')) {
          iframe.setAttribute('src', iframe.getAttribute('data-consent-src'));
        }
      });
    }
  };

  const saveAndClose = (state) => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }));
    applyConsent(state);
    if (banner) banner.classList.add('hidden');
    if (modal) modal.classList.add('hidden');
    document.body.classList.remove('cookie-banner-open');
  };

  let saved = null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch (e) { /* ignore */ }

  if (saved) {
    applyConsent(saved);
  } else if (banner) {
    setTimeout(() => {
      banner.classList.remove('hidden');
      document.body.classList.add('cookie-banner-open');
    }, 800);
  }

  const openModal = () => {
    if (!modal) return;
    let current = { functional: false, analytics: false };
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (raw) current = JSON.parse(raw);
    } catch (e) { /* ignore */ }
    if (prefFunctional) prefFunctional.checked = !!current.functional;
    if (prefAnalytics) prefAnalytics.checked = !!current.analytics;
    modal.classList.remove('hidden');
    if (closeModalBtn) closeModalBtn.focus();
  };

  if (acceptBtn) acceptBtn.addEventListener('click', () => saveAndClose({ functional: true, analytics: true }));
  if (rejectBtn) rejectBtn.addEventListener('click', () => saveAndClose({ functional: false, analytics: false }));
  if (prefsBtn) prefsBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => modal && modal.classList.add('hidden'));
  if (savePrefsBtn) {
    savePrefsBtn.addEventListener('click', () => saveAndClose({
      functional: !!(prefFunctional && prefFunctional.checked),
      analytics: !!(prefAnalytics && prefAnalytics.checked)
    }));
  }
  if (acceptAllModalBtn) acceptAllModalBtn.addEventListener('click', () => saveAndClose({ functional: true, analytics: true }));

  qsAll('[data-open-cookie-prefs]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  // Allow clicking "Load Map" buttons directly even if functional cookies were initially rejected
  qsAll('[data-load-map]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-load-map');
      const iframe = targetId ? document.getElementById(targetId) : null;
      if (iframe && iframe.getAttribute('data-consent-src')) {
        iframe.setAttribute('src', iframe.getAttribute('data-consent-src'));
        btn.closest('.map-consent-placeholder')?.remove();
      }
    });
  });
}

/**
 * 16. LIVE BUSINESS HOURS (IST / Asia/Kolkata)
 */
function initBusinessHours() {
  const els = qsAll('[data-business-status]');
  if (!els.length) return;

  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const weekday = map.weekday; // Sun, Mon, Tue...
    const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);
    const isOpenDay = weekday !== 'Sun';
    const isOpenTime = mins >= 9 * 60 && mins < 19 * 60;
    const isOpen = isOpenDay && isOpenTime;

    const text = isOpen
      ? 'Open now · Closes 7:00 PM IST'
      : (isOpenDay && mins < 9 * 60 ? 'Closed now · Opens today at 9:00 AM IST' : 'Closed now · Opens Mon–Sat 9:00 AM IST');

    els.forEach((el) => {
      el.textContent = text;
      el.classList.toggle('is-open', isOpen);
      el.classList.toggle('is-closed', !isOpen);
    });
  } catch (e) { /* fallback: leave empty */ }
}

/**
 * 17. STICKY MOBILE CTA BAR (keyboard & banner aware)
 */
function initStickyMobileCTA() {
  const bar = qs('#sticky-mobile-cta');
  if (!bar) return;

  const focusableInputs = 'input, textarea, select';
  document.addEventListener('focusin', (e) => {
    if (e.target.matches(focusableInputs)) {
      bar.classList.add('is-hidden-for-keyboard');
    }
  });
  document.addEventListener('focusout', (e) => {
    if (e.target.matches(focusableInputs)) {
      setTimeout(() => {
        if (!document.activeElement || !document.activeElement.matches(focusableInputs)) {
          bar.classList.remove('is-hidden-for-keyboard');
        }
      }, 150);
    }
  });
}

/**
 * 18. ACCESSIBLE RICH TOOLTIPS (hover, focus, tap, Escape)
 */
function initTooltips() {
  const triggers = qsAll('[data-tooltip]');
  if (!triggers.length) return;

  const closeAll = () => {
    qsAll('.rich-tooltip-trigger[aria-expanded="true"]').forEach((t) => {
      t.setAttribute('aria-expanded', 'false');
    });
  };

  triggers.forEach((el) => {
    el.classList.add('rich-tooltip-trigger');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-expanded', 'false');

    const tipText = el.getAttribute('data-tooltip');
    const tip = document.createElement('span');
    tip.className = 'rich-tooltip__bubble';
    tip.setAttribute('role', 'tooltip');
    tip.textContent = tipText;
    el.appendChild(tip);

    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = el.getAttribute('aria-expanded') === 'true';
      closeAll();
      el.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/**
 * 19. CLIENT-SIDE SITE SEARCH (typo-tolerant)
 */
function initSiteSearch() {
  const form = qs('#site-search-form');
  const input = qs('#site-search-input');
  const statusEl = qs('#search-status');
  const resultsEl = qs('#search-results');
  if (!form || !input || !resultsEl) return;

  const INDEX = [
    { title: 'Home — Nilakshith Enterprise', url: '/', desc: 'Fiber broadband, Wi-Fi, CCTV installation & AMC, and IT networking in Silchar, Assam.', keywords: 'home wifi broadband cctv silchar barak valley' },
    { title: 'Fiber Broadband & Wi-Fi Plans', url: '/broadband', desc: 'Unlimited 30–150 Mbps FTTH fiber broadband plans for homes and offices in Silchar.', keywords: 'broadband wifi internet fiber ftth ont router 30mbps 50mbps 100mbps 150mbps fup plans' },
    { title: 'CCTV Camera Installation & AMC', url: '/cctv', desc: 'Hikvision, Dahua, CP Plus CCTV camera installation, DVR/NVR setup, and Annual Maintenance Contracts.', keywords: 'cctv camera surveillance hikvision dahua cp plus dvr nvr amc maintenance security' },
    { title: 'IT Networking & Enterprise Wi-Fi', url: '/networking', desc: 'LAN/WAN design, structured cabling, VLAN setup, and commercial Wi-Fi deployment.', keywords: 'networking lan wan vlan structured cabling enterprise wifi switch router office school' },
    { title: 'About Nilakshith Enterprise', url: '/about', desc: 'Serving Silchar and Cachar since 2022 with local technicians and transparent service.', keywords: 'about company silchar rangirkhari team 2022 cachar' },
    { title: 'Contact & Free Quote', url: '/contact', desc: 'Enquiry form, +91 97068 17032, WhatsApp, Kathal Road Rangirkhari office address and hours.', keywords: 'contact phone whatsapp address hours quote enquiry' },
    { title: 'Blog — Guides & Local Tips', url: '/blog', desc: 'Practical guides on fiber broadband, CCTV camera planning, AMC contracts, and office Wi-Fi in Silchar.', keywords: 'blog guides articles tips' },
    { title: 'Fiber Broadband vs. Mobile Hotspot in Silchar', url: '/blog/fiber-broadband-vs-mobile-hotspot-silchar', desc: 'Latency, upload speeds, monsoon stability, and cost compared for Silchar homes and offices.', keywords: 'fiber hotspot 4g 5g latency upload speed monsoon silchar' },
    { title: 'How Many CCTV Cameras Does a Home or Shop Need?', url: '/blog/how-many-cctv-cameras-home-shop-silchar', desc: 'Practical camera count, blind-spot checklist, and storage sizing for Silchar homes and shops.', keywords: 'cctv camera count shop home storage hard disk placement' },
    { title: 'Hikvision vs. Dahua vs. CP Plus in Assam', url: '/blog/hikvision-vs-dahua-vs-cp-plus-assam', desc: 'Comparing camera ecosystems, surge protection, and weatherproofing for Assam conditions.', keywords: 'hikvision dahua cp plus comparison ip67 monsoon power surge' },
    { title: 'Why Office Wi-Fi Drops Under Load — And How VLANs Fix It', url: '/blog/why-office-wifi-drops-vlan-access-points', desc: 'Fixing congestion, single-router bottlenecks, and guest isolation with access points and VLANs.', keywords: 'office wifi drops vlan access point router congestion' },
    { title: 'What to Check Before Signing a Broadband or CCTV AMC', url: '/blog/what-to-check-before-signing-amc-barak-valley', desc: 'Response SLAs, spare parts, preventive visits, and hidden exclusions to verify before signing.', keywords: 'amc contract checklist sla preventive maintenance cctv broadband' },
    { title: 'Privacy & Cookies Policy', url: '/privacy', desc: 'DPDP Act privacy notice, data collected, cookie table, and consent controls.', keywords: 'privacy policy cookies dpdp data' },
    { title: 'Terms of Service', url: '/terms', desc: 'Service terms, surveys, hardware warranties, and AMC conditions.', keywords: 'terms service warranty amc' }
  ];

  const editDist = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[a.length][b.length];
  };

  const runSearch = (raw) => {
    const q = (raw || '').trim().toLowerCase();
    if (!q) {
      if (statusEl) statusEl.textContent = 'Enter a keyword above to search services, pages, or guides.';
      resultsEl.innerHTML = '';
      return;
    }

    if (statusEl) statusEl.textContent = 'Searching...';
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored = INDEX.map((item) => {
      const hay = `${item.title} ${item.desc} ${item.keywords}`.toLowerCase();
      const words = hay.split(/\W+/).filter(Boolean);
      let score = 0;
      tokens.forEach((tok) => {
        if (hay.includes(tok)) {
          score += item.title.toLowerCase().includes(tok) ? 5 : 2;
        } else if (tok.length >= 4) {
          const fuzzy = words.some((w) => editDist(tok, w) <= 1);
          if (fuzzy) score += 1;
        }
      });
      return { item, score };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);

    if (!scored.length) {
      if (statusEl) statusEl.textContent = `No results found for "${raw}".`;
      resultsEl.innerHTML = `
        <div class="card" style="padding:var(--space-5); border:1px solid var(--color-border); border-radius:var(--radius-lg);">
          <p style="margin-bottom:var(--space-3);">Try searching for <strong>broadband</strong>, <strong>CCTV</strong>, <strong>AMC</strong>, or <strong>networking</strong>, or contact our Silchar team directly.</p>
          <a href="/contact" class="btn btn--primary">Contact Us</a>
        </div>`;
      return;
    }

    if (statusEl) statusEl.textContent = `Showing ${scored.length} result${scored.length === 1 ? '' : 's'} for "${raw}"`;
    resultsEl.innerHTML = scored.map(({ item }) => `
      <article style="padding:var(--space-4); border:1px solid var(--color-border); border-radius:var(--radius-lg); background:var(--color-bg-surface);">
        <h2 style="font-size:var(--text-lg); margin-bottom:var(--space-1);"><a href="${item.url}" style="color:var(--color-brand); text-decoration:none;">${item.title}</a></h2>
        <p style="font-size:var(--text-sm); color:var(--color-text-secondary); margin:0;">${item.desc}</p>
      </article>`).join('');
  };

  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q') || '';
  if (initialQ) {
    input.value = initialQ;
    runSearch(initialQ);
  } else {
    runSearch('');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value;
    const nextUrl = q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search';
    window.history.replaceState({}, '', nextUrl);
    runSearch(q);
  });
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavScroll();
  initMobileMenu();
  initActiveNav();
  initScrollAnimations();
  initCounters();
  initFAQ();
  initScrollToTop();
  initFloatingWhatsApp();
  initStepConnectors();
  initWhatsAppModal();
  initEnquiryForm();
  initCookieConsent();
  initBusinessHours();
  initStickyMobileCTA();
  initTooltips();
  initSiteSearch();
  initBrandsCarouselScaling();
});

/**
 * 15. BRANDS CAROUSEL GEOMETRIC SCALING (Center-grow effect)
 */
function initBrandsCarouselScaling() {
  const wrapper = qs('.brands-track-wrapper');
  if (!wrapper) return;
  const logos = qsAll('.brand-logo', wrapper);
  if (!logos.length) return;

  function updateScales() {
    const wrapperRect = wrapper.getBoundingClientRect();
    const wrapperWidth = wrapperRect.width;
    const centerX = wrapperRect.left + wrapperWidth / 2;
    const maxDistance = wrapperWidth / 2;

    logos.forEach(logo => {
      const rect = logo.getBoundingClientRect();
      const logoCenterX = rect.left + rect.width / 2;
      const distanceFromCenter = Math.abs(centerX - logoCenterX);

      // Normalized distance (0 at center, 1 at edges)
      let normalizedDistance = distanceFromCenter / maxDistance;
      if (normalizedDistance > 1) normalizedDistance = 1;

      // Scale: 1.35 at center, 0.65 at edges
      const minScale = 0.65;
      const maxScale = 1.35;
      let scale = maxScale - (maxScale - minScale) * normalizedDistance;

      // Boost scale if hovered
      const isHovered = logo.closest('.brand-item')?.matches(':hover');
      if (isHovered) {
        scale *= 1.15;
      }

      // Opacity: 1.0 at center, 0.4 at edges
      const minOpacity = 0.4;
      const maxOpacity = 1.0;
      let opacity = maxOpacity - (maxOpacity - minOpacity) * normalizedDistance;
      if (isHovered) {
        opacity = 1.0;
      }

      logo.style.transform = `scale(${scale})`;
      logo.style.opacity = opacity;
    });

    requestAnimationFrame(updateScales);
  }

  // Only run if user doesn't prefer reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    requestAnimationFrame(updateScales);
  }
}


