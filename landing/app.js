/**
 * Queryx Landing Page — app.js
 * Lightweight, no-framework JS. Handles:
 *  - Mobile nav toggle
 *  - Copy-to-clipboard buttons
 *  - Scroll-triggered animation via IntersectionObserver
 */
(function () {
  'use strict';

  /* === Mobile Nav === */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      hamburger.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.hidden = true;
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* === Copy to Clipboard === */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-target');
      const block = document.getElementById(targetId);
      if (!block) return;

      // Get text content without HTML tags
      const text = block.textContent || block.innerText;

      navigator.clipboard.writeText(text.trim()).then(function () {
        const original = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = original;
        }, 2200);
      }).catch(function () {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = text.trim();
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      });
    });
  });

  /* === Scroll-triggered animations via IntersectionObserver === */
  if ('IntersectionObserver' in window) {
    // Elements with animate-* classes start with opacity:0 via CSS
    // We'll re-trigger them when they enter the viewport
    const animEls = document.querySelectorAll('.animate-fade-up, .animate-slide-up');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // The CSS animation is already set; just ensure visibility reset
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    animEls.forEach(function (el) {
      // Pause animation until in view (elements below fold)
      const delay = parseFloat(getComputedStyle(el).getPropertyValue('--delay') || '0');
      // Only pause elements that are not immediately visible
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
      }
    });
  }

  /* === Smooth nav link active state === */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

})();
