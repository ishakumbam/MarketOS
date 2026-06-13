/* ============================================================
   MarketOS — Calendly Integration
   Intercepts "Book a demo" / "Talk to sales" links and opens
   Calendly as an inline popup widget.
   ============================================================ */
(function () {
  'use strict';

  var CALENDLY_URL = 'https://calendly.com/ishakumbam5';

  /* ── Load Calendly assets ───────────────────────────────── */
  var loaded = false;
  function loadCalendly(cb) {
    if (loaded) { cb && cb(); return; }
    // CSS
    var link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(link);
    // JS
    var script = document.createElement('script');
    script.src  = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = function() { loaded = true; cb && cb(); };
    script.onerror = function() {
      // Fallback: open in new tab
      window.open(CALENDLY_URL, '_blank');
    };
    document.head.appendChild(script);
  }

  /* ── Open Calendly popup ────────────────────────────────── */
  window.openCalendly = function () {
    loadCalendly(function() {
      if (window.Calendly && window.Calendly.initPopupWidget) {
        window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      } else {
        window.open(CALENDLY_URL, '_blank');
      }
    });
  };

  /* ── Keywords that trigger Calendly (not waitlist) ──────── */
  var DEMO_PHRASES = ['book a demo', 'book demo', 'talk to sales', 'contact sales', 'schedule a demo'];

  function isCalendlyLink(el) {
    var text = (el.textContent || '').toLowerCase().trim();
    return DEMO_PHRASES.some(function(p) { return text.indexOf(p) !== -1; });
  }

  /* ── Patch a single link ────────────────────────────────── */
  function patchDemoLink(el) {
    if (el.__calPatched) return;
    el.__calPatched = true;
    el.removeAttribute('href');
    el.style.cursor = 'pointer';
    el.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      openCalendly();
    });
  }

  /* ── Scan + patch all current demo links ────────────────── */
  function patchAll() {
    document.querySelectorAll('a').forEach(function(a) {
      if (isCalendlyLink(a)) patchDemoLink(a);
    });
  }

  /* ── MutationObserver: catch React-rendered links ───────── */
  function watchForLinks() {
    patchAll();
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'A' && isCalendlyLink(node)) patchDemoLink(node);
          node.querySelectorAll && node.querySelectorAll('a').forEach(function(a) {
            if (isCalendlyLink(a)) patchDemoLink(a);
          });
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Safety net
    setTimeout(patchAll, 800);
    setTimeout(patchAll, 2000);
  }

  /* ── Boot ───────────────────────────────────────────────── */
  function boot() {
    watchForLinks();
    // Preload Calendly assets in the background after 3s
    setTimeout(function() { loadCalendly(); }, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
