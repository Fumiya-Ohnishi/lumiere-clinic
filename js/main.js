/**
 * LUMIÈRE CLINIC — Main JavaScript
 * Modules: Preloader · Header · MobileMenu · ScrollReveal
 *          Counter · FAQ · Form · FloatingCTA · SmoothScroll
 */

'use strict';

/* ──────────────────────────────────────────
   Utility: debounce
   ────────────────────────────────────────── */
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ──────────────────────────────────────────
   1. Preloader
   ────────────────────────────────────────── */
const Preloader = (() => {
  const el = document.getElementById('preloader');
  if (!el) return { init() {} };

  // Respect reduced motion: skip preloader animation
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function done() {
    el.classList.add('is-done');
    document.body.classList.add('hero-loaded');
    // Remove from DOM after transition
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }

  function init() {
    if (reducedMotion) {
      // Immediately dismiss for reduced motion users
      done();
      return;
    }

    // Wait for both page load and minimum display time
    const minTime = 1600; // ms
    const startTime = Date.now();

    function tryDone() {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minTime - elapsed);
      setTimeout(done, remaining);
    }

    if (document.readyState === 'complete') {
      tryDone();
    } else {
      window.addEventListener('load', tryDone, { once: true });
    }
  }

  return { init };
})();

/* ──────────────────────────────────────────
   2. Header — Scroll Shrink & Active Nav
   ────────────────────────────────────────── */
const Header = (() => {
  const header = document.getElementById('header');
  if (!header) return { init() {} };

  const navLinks = header.querySelectorAll('.header__nav-link');
  const SCROLL_THRESHOLD = 40;

  function updateHeader() {
    const scrolled = window.scrollY > SCROLL_THRESHOLD;
    header.classList.toggle('is-scrolled', scrolled);
    header.classList.toggle('is-transparent', !scrolled);
  }

  function updateActiveLink() {
    const scrollY = window.scrollY + 100;
    const sections = ['concept', 'services', 'doctor', 'features', 'pricing', 'faq', 'access'];

    let current = '';
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section && section.offsetTop <= scrollY) {
        current = id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('is-active', href === current);
    });
  }

  function init() {
    updateHeader();
    window.addEventListener('scroll', debounce(() => {
      updateHeader();
      updateActiveLink();
    }, 16), { passive: true });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   3. Mobile Menu
   ────────────────────────────────────────── */
const MobileMenu = (() => {
  const menuBtn  = document.querySelector('.header__menu-btn');
  const menu     = document.getElementById('mobile-menu');
  const menuLinks = document.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');

  if (!menuBtn || !menu) return { init() {} };

  let isOpen = false;

  function open() {
    isOpen = true;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Focus first link
    const firstLink = menu.querySelector('a, button');
    if (firstLink) setTimeout(() => firstLink.focus(), 100);
  }

  function close() {
    isOpen = false;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuBtn.focus();
  }

  function toggle() {
    isOpen ? close() : open();
  }

  function init() {
    menuBtn.addEventListener('click', toggle);

    menuLinks.forEach(link => {
      link.addEventListener('click', close);
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen) close();
    });

    // Close on overlay click
    menu.addEventListener('click', e => {
      if (e.target === menu) close();
    });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   4. Scroll Reveal (Intersection Observer)
   ────────────────────────────────────────── */
const ScrollReveal = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (reducedMotion) {
      // Make everything visible immediately
      elements.forEach(el => {
        el.classList.add('is-visible');
        el.style.opacity = '1';
      });
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ──────────────────────────────────────────
   5. Counter Animation (Hero stats)
   ────────────────────────────────────────── */
const Counter = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCount(el, target, duration = 1800) {
    if (reducedMotion) {
      el.textContent = target.toLocaleString();
      return;
    }
    const start = performance.now();
    const startVal = 0;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  function init() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            // Delay to sync with hero reveal
            setTimeout(() => animateCount(el, target), 1000);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ──────────────────────────────────────────
   6. FAQ Accordion
   ────────────────────────────────────────── */
const FAQ = (() => {
  function init() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(item => {
      const trigger = item.querySelector('.faq-item__trigger');
      const answer  = item.querySelector('.faq-item__answer');
      if (!trigger || !answer) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        // Close all items (accordion behavior)
        items.forEach(other => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherTrigger = other.querySelector('.faq-item__trigger');
            const otherAnswer  = other.querySelector('.faq-item__answer');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            if (otherAnswer)  {
              otherAnswer.hidden = true;
              otherAnswer.style.maxHeight = null;
            }
          }
        });

        // Toggle current
        if (isOpen) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          answer.hidden = true;
          answer.style.maxHeight = null;
        } else {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          answer.hidden = false;
          // Animate height
          const contentHeight = answer.scrollHeight;
          answer.style.maxHeight = contentHeight + 'px';
        }
      });

      // Keyboard: Space/Enter already handled by button default
    });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   7. Contact / Reservation Form
   ────────────────────────────────────────── */
const ContactForm = (() => {
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    if (field) field.classList.add('has-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    if (field) field.classList.remove('has-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validate(data) {
    let valid = true;

    // Name
    clearError('form-name');
    if (!data.name.trim()) {
      showError('form-name', 'お名前をご入力ください');
      valid = false;
    }

    // Email
    clearError('form-email');
    if (!data.email.trim()) {
      showError('form-email', 'メールアドレスをご入力ください');
      valid = false;
    } else if (!validateEmail(data.email)) {
      showError('form-email', '正しいメールアドレスをご入力ください');
      valid = false;
    }

    // Message
    clearError('form-message');
    if (!data.message.trim()) {
      showError('form-message', 'ご相談内容をご入力ください');
      valid = false;
    }

    // Privacy
    clearError('form-privacy');
    if (!data.privacy) {
      showError('form-privacy', 'プライバシーポリシーへの同意が必要です');
      valid = false;
    }

    return valid;
  }

  function init() {
    const form       = document.getElementById('contact-form');
    const submitBtn  = document.getElementById('form-submit');
    const successMsg = document.getElementById('form-success');
    if (!form) return;

    // Real-time validation on blur
    ['form-name', 'form-email', 'form-message'].forEach(id => {
      const field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('blur', () => {
        if (field.value.trim()) clearError(id);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const data = {
        name:    form.querySelector('#form-name')?.value || '',
        email:   form.querySelector('#form-email')?.value || '',
        tel:     form.querySelector('#form-tel')?.value || '',
        service: form.querySelector('#form-service')?.value || '',
        message: form.querySelector('#form-message')?.value || '',
        privacy: form.querySelector('#form-privacy')?.checked || false,
      };

      if (!validate(data)) {
        // Scroll to first error
        const firstError = form.querySelector('.has-error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstError.focus();
        }
        return;
      }

      // Simulate submission (replace with actual fetch/API call)
      submitBtn.disabled = true;
      submitBtn.textContent = '送信中...';

      try {
        // Simulated API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Show success
        form.style.display = 'none';
        if (successMsg) {
          successMsg.hidden = false;
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } catch (err) {
        // Handle error
        submitBtn.disabled = false;
        submitBtn.textContent = '無料カウンセリングを予約する';
        alert('送信に失敗しました。お電話またはLINEよりお問い合わせください。');
      }
    });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   8. Floating CTA Visibility
   ────────────────────────────────────────── */
const FloatingCTA = (() => {
  const el = document.getElementById('floating-cta');
  if (!el) return { init() {} };

  const SHOW_AFTER_PX = 400;

  function update() {
    el.classList.toggle('is-visible', window.scrollY > SHOW_AFTER_PX);
  }

  function init() {
    window.addEventListener('scroll', debounce(update, 50), { passive: true });
    update();
  }

  return { init };
})();

/* ──────────────────────────────────────────
   9. Smooth Scroll for anchor links
   ────────────────────────────────────────── */
const SmoothScroll = (() => {
  function init() {
    const headerH = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '72',
      10
    );

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href').slice(1);
        if (!targetId) return;
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });

        // Update URL without triggering scroll
        history.pushState(null, '', '#' + targetId);

        // Focus management for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      });
    });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   10. Hero background subtle parallax
   ────────────────────────────────────────── */
const HeroParallax = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    if (reducedMotion) return;

    const heroVisual = document.querySelector('.hero__visual-inner');
    if (!heroVisual) return;

    let rafId;
    window.addEventListener('scroll', () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.08;
        heroVisual.style.transform = `translateY(${rate}px) scale(1.02)`;
      });
    }, { passive: true });
  }

  return { init };
})();

/* ──────────────────────────────────────────
   11. Concept visual subtle parallax
   ────────────────────────────────────────── */
const ConceptParallax = (() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    if (reducedMotion) return;

    const img = document.querySelector('.concept__visual-img');
    if (!img) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let rafId;
          const handler = () => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              const rect = img.closest('.concept').getBoundingClientRect();
              const rate = rect.top * 0.05;
              img.style.transform = `translateY(${rate}px) scale(1.02)`;
            });
          };
          window.addEventListener('scroll', handler, { passive: true });
          // Store handler for cleanup if needed
          img.__scrollHandler = handler;
        }
      });
    }, { threshold: 0 });

    const conceptSection = document.querySelector('.concept');
    if (conceptSection) observer.observe(conceptSection);
  }

  return { init };
})();

/* ──────────────────────────────────────────
   12. App Init
   ────────────────────────────────────────── */
function initApp() {
  Preloader.init();
  Header.init();
  MobileMenu.init();
  ScrollReveal.init();
  Counter.init();
  FAQ.init();
  ContactForm.init();
  FloatingCTA.init();
  SmoothScroll.init();
  HeroParallax.init();
  ConceptParallax.init();
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
