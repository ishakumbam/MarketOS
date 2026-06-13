/* ============================================================
   MarketOS — Mobile Navigation
   Injects a hamburger menu + slide-in panel for screens <768px
   ============================================================ */
(function () {
  'use strict';

  var NAV_LINKS = [
    { label: 'Product',   href: 'product.html' },
    { label: 'Solutions', href: 'solutions.html' },
    { label: 'Pricing',   href: 'pricing.html' },
    { label: 'Customers', href: 'customers.html' },
  ];

  /* ── CSS ─────────────────────────────────────────────────── */
  var CSS = `
@media (max-width: 767px) {
  /* Hide desktop-only nav items */
  .mn-desktop-links { display: none !important; }
  .mn-desktop-signin { display: none !important; }
  .mn-desktop-cta   { display: none !important; }
  /* Show hamburger */
  .mn-hamburger { display: flex !important; }
}
@media (min-width: 768px) {
  /* Hide mobile-only elements on desktop */
  .mn-hamburger { display: none !important; }
  #mn-panel     { display: none !important; }
  #mn-backdrop  { display: none !important; }
}

/* Hamburger button */
.mn-hamburger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px; height: 38px;
  border-radius: 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  cursor: pointer;
  gap: 0;
  flex-direction: column;
  padding: 0;
  margin-left: auto;
  flex-shrink: 0;
}
.mn-bar {
  width: 16px; height: 1.5px;
  background: #c4c7cf;
  border-radius: 2px;
  transition: transform 0.28s cubic-bezier(.16,1,.3,1),
              opacity   0.2s,
              width     0.28s;
  pointer-events: none;
}
.mn-bar:nth-child(1) { margin-bottom: 4px; }
.mn-bar:nth-child(3) { margin-top: 4px; }

/* Open state */
.mn-hamburger.mn-open .mn-bar:nth-child(1) {
  transform: translateY(5.5px) rotate(45deg);
}
.mn-hamburger.mn-open .mn-bar:nth-child(2) {
  opacity: 0; width: 0;
}
.mn-hamburger.mn-open .mn-bar:nth-child(3) {
  transform: translateY(-5.5px) rotate(-45deg);
}

/* Backdrop */
#mn-backdrop {
  position: fixed; inset: 0; z-index: 998;
  background: rgba(4,5,9,0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
#mn-backdrop.mn-visible {
  opacity: 1;
  pointer-events: all;
}

/* Slide-in panel */
#mn-panel {
  position: fixed;
  top: 0; right: 0; bottom: 0;
  z-index: 999;
  width: min(340px, 88vw);
  background: linear-gradient(180deg, rgba(12,8,20,0.98) 0%, rgba(6,7,10,0.99) 100%);
  border-left: 1px solid rgba(255,255,255,0.08);
  padding: 70px 28px 40px;
  display: flex;
  flex-direction: column;
  gap: 0;
  transform: translateX(100%);
  transition: transform 0.38s cubic-bezier(.16,1,.3,1);
  overflow-y: auto;
}
#mn-panel.mn-visible {
  transform: translateX(0);
}

.mn-panel-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 0;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  text-decoration: none;
  font-size: 17px;
  font-weight: 600;
  color: #c4c7cf;
  letter-spacing: -0.01em;
  transition: color 0.2s, padding-left 0.2s;
  font-family: 'Geist', sans-serif;
}
.mn-panel-link:hover {
  color: #f4f5f7;
  padding-left: 6px;
}
.mn-panel-link:last-of-type {
  border-bottom: none;
}

.mn-panel-divider {
  height: 1px;
  background: rgba(255,255,255,0.06);
  margin: 20px 0;
}

.mn-panel-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 52px;
  border-radius: 13px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #a855f7, #7c5cff);
  box-shadow: 0 8px 28px rgba(139,92,246,0.4);
  margin-top: 8px;
  font-family: 'Geist', sans-serif;
  transition: filter 0.2s, transform 0.2s;
}
.mn-panel-cta:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
}

.mn-panel-signin {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  border-radius: 13px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  color: #c4c7cf;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  margin-top: 10px;
  font-family: 'Geist', sans-serif;
  transition: background 0.2s, color 0.2s;
}
.mn-panel-signin:hover {
  background: rgba(255,255,255,0.08);
  color: #fff;
}

.mn-panel-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 24px;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  font-family: 'Geist', sans-serif;
}
.mn-panel-logo-mark {
  width: 32px; height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, #a855f7, #22d3ee);
  box-shadow: 0 4px 16px rgba(139,92,246,0.5);
  flex-shrink: 0;
}
.mn-panel-logo span {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #f4f5f7;
}
`;

  /* ── Inject CSS ─────────────────────────────────────────── */
  function injectCSS() {
    var s = document.createElement('style');
    s.id = 'mn-styles';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ── Build panel HTML ───────────────────────────────────── */
  function buildPanel() {
    var backdrop = document.createElement('div');
    backdrop.id = 'mn-backdrop';

    var panel = document.createElement('nav');
    panel.id = 'mn-panel';
    panel.setAttribute('aria-label', 'Mobile navigation');
    panel.setAttribute('role', 'dialog');

    var logoDiv = document.createElement('div');
    logoDiv.className = 'mn-panel-logo';
    logoDiv.innerHTML = '<div class="mn-panel-logo-mark"></div><span>MarketOS</span>';

    panel.appendChild(logoDiv);

    NAV_LINKS.forEach(function(link) {
      var a = document.createElement('a');
      a.href = link.href;
      a.className = 'mn-panel-link';
      a.textContent = link.label;
      panel.appendChild(a);
    });

    var divider = document.createElement('div');
    divider.className = 'mn-panel-divider';
    panel.appendChild(divider);

    var cta = document.createElement('a');
    cta.href = 'app.html';
    cta.className = 'mn-panel-cta';
    cta.textContent = 'Start free trial →';
    panel.appendChild(cta);

    var signin = document.createElement('a');
    signin.href = 'app.html';
    signin.className = 'mn-panel-signin';
    signin.textContent = 'Sign in';
    panel.appendChild(signin);

    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    backdrop.addEventListener('click', closeMobileNav);
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeMobileNav();
    });
  }

  /* ── Open / close ───────────────────────────────────────── */
  var isOpen = false;
  function openMobileNav() {
    isOpen = true;
    document.getElementById('mn-panel').classList.add('mn-visible');
    document.getElementById('mn-backdrop').classList.add('mn-visible');
    document.body.style.overflow = 'hidden';
    var btn = document.querySelector('.mn-hamburger');
    if (btn) btn.classList.add('mn-open');
  }
  function closeMobileNav() {
    isOpen = false;
    document.getElementById('mn-panel').classList.remove('mn-visible');
    document.getElementById('mn-backdrop').classList.remove('mn-visible');
    document.body.style.overflow = '';
    var btn = document.querySelector('.mn-hamburger');
    if (btn) btn.classList.remove('mn-open');
  }
  window.toggleMobileNav = function() { isOpen ? closeMobileNav() : openMobileNav(); };

  /* ── Inject hamburger into existing nav ─────────────────── */
  function patchNav(nav) {
    if (nav.__mnPatched) return;
    nav.__mnPatched = true;

    // Tag desktop-only items so CSS can hide them on mobile
    var children = Array.from(nav.children);

    // The center links div (flex:1) — typically index 1
    children.forEach(function(child) {
      var s = child.getAttribute('style') || '';
      if (s.indexOf('flex:1') !== -1 || s.indexOf('justify-content:center') !== -1) {
        child.classList.add('mn-desktop-links');
      }
      // Sign-in link (has color:#c4c7cf or similar, no gradient bg)
      var tag = child.tagName;
      if (tag === 'A') {
        var bg = s.indexOf('linear-gradient(135deg,#a855f7') !== -1;
        if (!bg) child.classList.add('mn-desktop-signin');
        else      child.classList.add('mn-desktop-cta');
      }
    });

    // Build hamburger button
    var btn = document.createElement('button');
    btn.className = 'mn-hamburger';
    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<div class="mn-bar"></div><div class="mn-bar"></div><div class="mn-bar"></div>';
    btn.addEventListener('click', function() {
      var open = !isOpen;
      btn.setAttribute('aria-expanded', String(open));
      window.toggleMobileNav();
    });

    nav.appendChild(btn);
  }

  /* ── Watch for nav rendered by dc-runtime ───────────────── */
  function watchForNav() {
    // Try immediately first
    var navEl = document.querySelector('nav, header');
    if (navEl) patchNav(navEl);

    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'NAV' || node.tagName === 'HEADER') {
            patchNav(node);
          }
          var found = node.querySelector && node.querySelector('nav, header');
          if (found) patchNav(found);
        });
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    // Safety net for slow renders
    setTimeout(function() {
      var el = document.querySelector('nav, header');
      if (el && !el.__mnPatched) patchNav(el);
    }, 800);
    setTimeout(function() {
      var el = document.querySelector('nav, header');
      if (el && !el.__mnPatched) patchNav(el);
    }, 2000);
  }

  /* ── Boot ───────────────────────────────────────────────── */
  function boot() {
    injectCSS();
    buildPanel();
    watchForNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
