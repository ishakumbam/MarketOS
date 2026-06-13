/* ============================================================
   MarketOS — Waitlist / Email Capture Modal  v2
   Uses MutationObserver to catch React-rendered links async
   ============================================================ */
(function () {
  'use strict';

  /* ── Modal HTML ─────────────────────────────────────────── */
  var MODAL_HTML = `
<div id="wl-overlay" style="
  position:fixed;inset:0;z-index:99999;
  background:rgba(4,5,9,0.82);
  display:flex;align-items:center;justify-content:center;
  padding:20px;
  opacity:0;transition:opacity .35s cubic-bezier(.16,1,.3,1);
  pointer-events:none;
">
  <div id="wl-modal" style="
    position:relative;width:100%;max-width:480px;
    padding:44px 40px 40px;border-radius:24px;
    background:linear-gradient(160deg,rgba(20,12,32,0.98),rgba(8,9,14,0.98));
    border:1px solid rgba(255,255,255,0.1);
    transform:translateY(24px) scale(0.97);
    transition:transform .4s cubic-bezier(.16,1,.3,1),opacity .35s;
    opacity:0;
  ">
    <button id="wl-close" aria-label="Close" style="
      position:absolute;top:16px;right:16px;
      width:32px;height:32px;border-radius:9px;
      background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
      color:#9aa0ac;cursor:pointer;display:flex;align-items:center;justify-content:center;
      font-size:18px;line-height:1;transition:background .2s,color .2s;
    " onmouseover="this.style.background='rgba(255,255,255,0.12)';this.style.color='#fff'"
       onmouseout="this.style.background='rgba(255,255,255,0.06)';this.style.color='#9aa0ac'">×</button>

    <div style="position:absolute;top:-80px;left:50%;transform:translateX(-50%);
      width:320px;height:220px;
      background:radial-gradient(circle,rgba(139,92,246,0.38),transparent 65%);
      filter:blur(40px);pointer-events:none;"></div>

    <div id="wl-content">
      <div style="display:inline-flex;align-items:center;gap:8px;padding:5px 12px;
        border-radius:999px;background:rgba(139,92,246,0.1);border:1px solid rgba(139,92,246,0.28);
        margin-bottom:22px;">
        <span style="width:6px;height:6px;border-radius:50%;background:#22d3ee;
          box-shadow:0 0 10px #22d3ee;animation:wlGlow 2s infinite;display:inline-block;"></span>
        <span style="font-size:11px;font-weight:600;font-family:'Geist Mono',monospace;
          letter-spacing:0.1em;color:#c4b5fd;text-transform:uppercase;">Early Access</span>
      </div>

      <h2 style="margin:0 0 10px;font-size:28px;font-weight:800;letter-spacing:-0.03em;
        color:#f7f8fa;line-height:1.1;">Join the waitlist</h2>
      <p style="margin:0 0 28px;font-size:14.5px;line-height:1.6;color:#9aa0ac;">
        MarketOS is in early access. Drop your email and we'll let you in as soon as your spot opens.
      </p>

      <form id="wl-form" style="display:flex;flex-direction:column;gap:12px;" onsubmit="return false;">
        <input id="wl-name" type="text" placeholder="Your name" autocomplete="name"
          style="width:100%;height:48px;padding:0 16px;border-radius:12px;
          background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);
          color:#f4f5f7;font-size:14px;font-family:'Geist',sans-serif;outline:none;
          transition:border-color .2s,box-shadow .2s;box-sizing:border-box;"
          onfocus="this.style.borderColor='rgba(139,92,246,0.6)';this.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)'"
          onblur="this.style.borderColor='rgba(255,255,255,0.12)';this.style.boxShadow='none'">
        <input id="wl-email" type="email" placeholder="Work email address" required autocomplete="email"
          style="width:100%;height:48px;padding:0 16px;border-radius:12px;
          background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);
          color:#f4f5f7;font-size:14px;font-family:'Geist',sans-serif;outline:none;
          transition:border-color .2s,box-shadow .2s;box-sizing:border-box;"
          onfocus="this.style.borderColor='rgba(139,92,246,0.6)';this.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)'"
          onblur="this.style.borderColor='rgba(255,255,255,0.12)';this.style.boxShadow='none'">

        <button id="wl-submit" type="button" style="
          width:100%;height:50px;border-radius:13px;border:none;cursor:pointer;
          font-family:'Geist',sans-serif;font-size:15px;font-weight:600;color:#fff;
          background:linear-gradient(135deg,#a855f7,#7c5cff);
          box-shadow:0 8px 28px rgba(139,92,246,0.45);
          transition:filter .2s,transform .2s;margin-top:2px;
          position:relative;overflow:hidden;
        " onmouseover="this.style.filter='brightness(1.12)';this.style.transform='translateY(-1px)'"
           onmouseout="this.style.filter='';this.style.transform=''">
          <span id="wl-btn-text">Join the waitlist →</span>
          <span id="wl-btn-spinner" style="display:none;vertical-align:middle;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"
              stroke-linecap="round" style="animation:wlSpin .7s linear infinite;vertical-align:middle;">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
          </span>
        </button>

        <p id="wl-error" style="display:none;margin:0;font-size:12.5px;color:#f87171;text-align:center;"></p>
      </form>

      <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-top:22px;">
        <div style="display:flex;">
          <span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#22d3ee);border:2px solid rgba(20,12,32,0.98);margin-left:-6px;display:inline-block;"></span>
          <span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#f0518b,#a855f7);border:2px solid rgba(20,12,32,0.98);margin-left:-6px;display:inline-block;"></span>
          <span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#34d399,#22d3ee);border:2px solid rgba(20,12,32,0.98);margin-left:-6px;display:inline-block;"></span>
          <span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f0518b);border:2px solid rgba(20,12,32,0.98);margin-left:-6px;display:inline-block;"></span>
        </div>
        <span style="font-size:12.5px;color:#6b7079;">Joined by <span style="color:#e8e9ee;font-weight:600;">4,000+ teams</span></span>
      </div>
    </div>

    <div id="wl-success" style="display:none;text-align:center;padding:20px 0;">
      <div style="width:64px;height:64px;border-radius:50%;background:rgba(52,211,153,0.12);
        border:1px solid rgba(52,211,153,0.3);display:flex;align-items:center;justify-content:center;
        margin:0 auto 20px;font-size:28px;color:#34d399;">✓</div>
      <h3 style="margin:0 0 10px;font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#f7f8fa;">
        You're on the list!
      </h3>
      <p style="margin:0;font-size:14.5px;line-height:1.6;color:#9aa0ac;">
        We'll send your invite to <span id="wl-confirm-email" style="color:#c4b5fd;font-weight:600;"></span>.<br>
        Expect early access within the next few days.
      </p>
      <button id="wl-done-btn" style="
        margin-top:28px;height:46px;padding:0 28px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);
        background:rgba(255,255,255,0.05);color:#e8e9ee;cursor:pointer;
        font-family:'Geist',sans-serif;font-size:14px;font-weight:600;
        transition:background .2s;
      " onmouseover="this.style.background='rgba(255,255,255,0.1)'"
         onmouseout="this.style.background='rgba(255,255,255,0.05)'">
        Back to MarketOS
      </button>
    </div>
  </div>
</div>

<style>
@keyframes wlSpin  { to { transform: rotate(360deg); } }
@keyframes wlFadeIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
@keyframes wlGlow  { 0%,100%{opacity:.55;} 50%{opacity:1;} }
#wl-name::placeholder, #wl-email::placeholder { color:#4b5058; }
</style>`;

  /* ── Inject modal once ──────────────────────────────────── */
  var injected = false;
  function ensureModal() {
    if (injected) return;
    injected = true;
    var wrap = document.createElement('div');
    wrap.innerHTML = MODAL_HTML;
    document.body.appendChild(wrap);

    document.getElementById('wl-submit').addEventListener('click', handleSubmit);
    document.getElementById('wl-close').addEventListener('click', closeWaitlist);
    document.getElementById('wl-done-btn').addEventListener('click', closeWaitlist);
    document.getElementById('wl-overlay').addEventListener('click', function(e) {
      if (e.target === document.getElementById('wl-overlay')) closeWaitlist();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeWaitlist();
    });
  }

  /* ── Open / close ───────────────────────────────────────── */
  window.openWaitlist = function () {
    ensureModal();
    requestAnimationFrame(function() {
      var overlay = document.getElementById('wl-overlay');
      var modal   = document.getElementById('wl-modal');
      overlay.style.pointerEvents = 'all';
      overlay.style.opacity = '1';
      modal.style.opacity   = '1';
      modal.style.transform = 'translateY(0) scale(1)';
      document.body.style.overflow = 'hidden';
      setTimeout(function() {
        var e = document.getElementById('wl-email');
        if (e) e.focus();
      }, 380);
    });
  };

  window.closeWaitlist = function () {
    var overlay = document.getElementById('wl-overlay');
    var modal   = document.getElementById('wl-modal');
    if (!overlay) return;
    overlay.style.opacity       = '0';
    overlay.style.pointerEvents = 'none';
    modal.style.opacity   = '0';
    modal.style.transform = 'translateY(24px) scale(0.97)';
    document.body.style.overflow = '';
    // Reset form after close animation
    setTimeout(resetForm, 400);
  };

  function resetForm() {
    var nameEl = document.getElementById('wl-name');
    var emailEl = document.getElementById('wl-email');
    if (nameEl)  nameEl.value = '';
    if (emailEl) emailEl.value = '';
    var errEl = document.getElementById('wl-error');
    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
    var btnText    = document.getElementById('wl-btn-text');
    var btnSpinner = document.getElementById('wl-btn-spinner');
    var submitBtn  = document.getElementById('wl-submit');
    if (btnText)    btnText.style.display = '';
    if (btnSpinner) btnSpinner.style.display = 'none';
    if (submitBtn)  submitBtn.disabled = false;
    var content = document.getElementById('wl-content');
    var success = document.getElementById('wl-success');
    if (content) content.style.display = '';
    if (success) success.style.display = 'none';
  }

  /* ── Form submit ────────────────────────────────────────── */
  function handleSubmit() {
    var email  = (document.getElementById('wl-email').value || '').trim();
    var name   = (document.getElementById('wl-name').value  || '').trim();
    var errEl  = document.getElementById('wl-error');

    if (!email) { showError('Please enter your email address.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('Please enter a valid email address.'); return;
    }
    errEl.style.display = 'none';

    var btnText    = document.getElementById('wl-btn-text');
    var btnSpinner = document.getElementById('wl-btn-spinner');
    var submitBtn  = document.getElementById('wl-submit');
    btnText.style.display    = 'none';
    btnSpinner.style.display = 'inline';
    submitBtn.disabled = true;

    fetch('https://formspree.io/f/mykalgpg', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name: name, email: email, _subject: 'New MarketOS waitlist signup' })
    }).then(function(r) {
      btnText.style.display = ''; btnSpinner.style.display = 'none'; submitBtn.disabled = false;
      if (r.ok) {
        showSuccess(email);
      } else {
        r.json().then(function(data) {
          showError((data && data.error) ? data.error : 'Something went wrong — please try again.');
        }).catch(function() { showError('Something went wrong — please try again.'); });
      }
    }).catch(function() {
      btnText.style.display = ''; btnSpinner.style.display = 'none'; submitBtn.disabled = false;
      showError('Network error — please check your connection and try again.');
    });
  }

  function showError(msg) {
    var e = document.getElementById('wl-error');
    e.textContent = msg;
    e.style.display = 'block';
  }

  function showSuccess(email) {
    document.getElementById('wl-content').style.display = 'none';
    document.getElementById('wl-confirm-email').textContent = email;
    var s = document.getElementById('wl-success');
    s.style.display = 'block';
    s.style.animation = 'wlFadeIn .45s cubic-bezier(.16,1,.3,1) both';
  }

  /* ── Patch a single <a> element so it opens the modal ───── */
  function patchLink(el) {
    if (el.__wlPatched) return;
    el.__wlPatched = true;
    el.removeAttribute('href');        // kill navigation
    el.style.cursor = 'pointer';
    el.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      openWaitlist();
    });
  }

  /* ── Find + patch all current app.html links ────────────── */
  var TARGETS = ['app.html', './app.html'];
  function patchAll() {
    document.querySelectorAll('a').forEach(function(a) {
      var h = a.getAttribute('href') || '';
      if (TARGETS.indexOf(h) !== -1) patchLink(a);
    });
  }

  /* ── MutationObserver: catch links as React renders them ── */
  function watchForLinks() {
    patchAll(); // catch anything already rendered
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          // Check the node itself
          if (node.tagName === 'A') {
            var h = node.getAttribute('href') || '';
            if (TARGETS.indexOf(h) !== -1) patchLink(node);
          }
          // Check descendants
          node.querySelectorAll && node.querySelectorAll('a').forEach(function(a) {
            var h = a.getAttribute('href') || '';
            if (TARGETS.indexOf(h) !== -1) patchLink(a);
          });
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ── Cursor glow ────────────────────────────────────────── */
  function initCursorGlow() {
    var glow = document.createElement('div');
    glow.id = 'cursor-glow';
    document.body.appendChild(glow);
    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var cx = mx, cy = my;
    document.addEventListener('mousemove', function(e) { mx = e.clientX; my = e.clientY; });
    (function tick() {
      cx += (mx - cx) * 0.07;
      cy += (my - cy) * 0.07;
      glow.style.left = cx + 'px';
      glow.style.top  = cy + 'px';
      requestAnimationFrame(tick);
    })();
  }

  /* ── Boot ───────────────────────────────────────────────── */
  function boot() {
    watchForLinks();
    initCursorGlow();
    // Also run patchAll after a short delay to catch any late-renders
    setTimeout(patchAll, 600);
    setTimeout(patchAll, 1500);
    setTimeout(patchAll, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
