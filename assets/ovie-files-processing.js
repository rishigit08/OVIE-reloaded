/* Files and Home: while newly uploaded files are processed (reading, insights, then the coverage-map update),
   an animated upload arrow sits in the header beside Filter. No progress bar.
   Design preview only: reads the simulated batch state kept by the upload flow. */
(() => {
  'use strict';
  const key = 'ovie.upload.design-preview.v1';
  // Arrow + tray redrawn from "Upload arrow animated.json" (49 frames @ 60fps ≈ 816ms, looping).
  const css = `
.files-header-actions .ovie-upload-nav-progress{display:none!important}
.files-upload-active{color:var(--icon-brand,#6B4062)}
.files-upload-active svg{overflow:visible}
.files-upload-tray{transform-origin:12px 18px;animation:files-upload-tray 816ms linear infinite}
.files-upload-arrow{animation:files-upload-arrow 816ms linear infinite}
@keyframes files-upload-tray{0%{transform:rotate(0);animation-timing-function:ease-in-out}25%{transform:rotate(3deg);animation-timing-function:ease-in-out}49%{transform:rotate(-3deg);animation-timing-function:ease-in-out}74%,100%{transform:rotate(0)}}
@keyframes files-upload-arrow{0%{transform:translateY(0)}14%{transform:translateY(-.3px)}20%{transform:translateY(-1.65px)}37%{transform:translateY(-2px)}55%{transform:translateY(-1.4px)}59%{transform:translateY(-.4px)}76%,100%{transform:translateY(0)}}
@media (prefers-reduced-motion:reduce){.files-upload-tray,.files-upload-arrow{animation:none}}
.files-upload-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  let keyboardUsed = false;
  addEventListener('keydown', () => { keyboardUsed = true; }, { once: true, capture: true });
  // Returning from the upload page restores focus to Add programmatically; don't show a ring unless the keyboard is in use.
  setTimeout(() => {
    const active = document.activeElement;
    if (!keyboardUsed && active?.closest?.('.files-header-actions')) active.blur();
  }, 50);

  const arrowIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="files-upload-tray" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><g class="files-upload-arrow"><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></g></svg>';

  // Returns the batch while it is processing or updating the coverage map, otherwise null.
  function state() {
    try {
      const s = JSON.parse(localStorage.getItem(key));
      if (!s || !window.OvieUploadFlow || !s.custom?.length) return null;
      window.OvieUploadFlow.sync(s);
      return s.stage !== 4 || window.OvieUploadFlow.coverage(s) ? s : null;
    } catch { return null; }
  }

  let btn, sr, lastLabel;
  function build() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-button files-upload-active';
    btn.innerHTML = arrowIcon;
    // Opens the current batch's upload detail (where progress is shown), returning to Files.
    btn.addEventListener('click', () => {
      const s = state();
      const target = new URL('ovie_upload.html', location.href);
      target.searchParams.set('return', location.pathname.split('/').pop() || 'Files_upd.html');
      if (s) target.searchParams.set('batch', s.batchId);
      target.hash = 'detail';
      location.href = target.href;
    });
    sr = document.createElement('span');
    sr.className = 'files-upload-sr';
    sr.setAttribute('role', 'status');
    sr.setAttribute('aria-live', 'polite');
  }
  function update() {
    const s = state(), actions = document.querySelector('.files-header-actions, .header-actions');
    if (!s || !actions) { btn?.remove(); sr?.remove(); lastLabel = null; return; }
    if (!btn) build();
    const label = s.stage === 4 ? 'Updating coverage' : 'Upload in progress';
    if (lastLabel !== label) {
      btn.setAttribute('aria-label', label + '. Open upload status');
      btn.title = label;
      sr.textContent = label;
      lastLabel = label;
    }
    // Sits immediately left of Filter (first action when Filter is not shown, e.g. Home).
    const filter = actions.querySelector('.files-search-toggle');
    const anchor = filter || [...actions.children].find(el => el !== btn);
    if (btn.parentNode !== actions || btn.nextElementSibling !== anchor) actions.insertBefore(btn, anchor);
    if (!sr.isConnected) document.body.append(sr);
  }
  new MutationObserver(update).observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  window.addEventListener('storage', update);
  window.addEventListener('ovie-upload-preview-changed', update);
  setInterval(update, 500);
  update();
})();
