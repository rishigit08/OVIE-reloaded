/* Files onboarding tips (first-run). Same pattern as the Home tips: dim scrim with a ring on the target and a small popover.
   Rare tier, purpose: explanation + spatial anchoring. Opacity + scale(.95) from the arrow, 200ms; reduced motion is opacity only.
   The Files page is a compiled bundle, so this enhances the rendered DOM instead of editing the bundle. */
(() => {
  'use strict';

  const KEY = 'mosey-files-tips-seen';
  const ease = 'cubic-bezier(.23,1,.32,1)';

  const css = `
.tips-layer{position:fixed;inset:0;z-index:1200;opacity:0;transition:opacity 200ms ${ease}}
.tips-layer.is-open{opacity:1}
.tips-layer[hidden]{display:none}
.tips-ring{position:fixed;border-radius:12px;box-shadow:0 0 0 100vmax rgba(17,24,23,.58);pointer-events:none}
.tips-pop{position:fixed;padding:16px;border-radius:12px;background:#fff;color:#111;box-shadow:0 6px 16px rgba(17,17,17,.12);opacity:0;transform:scale(.95);transition:opacity 200ms ${ease},transform 200ms ${ease}}
.tips-layer.is-open .tips-pop.is-in{opacity:1;transform:scale(1)}
.tips-top{position:absolute;top:calc(100% + 8px);left:0;display:flex;align-items:center;gap:8px}
.tips-badge{flex:0 0 auto;width:40px;height:40px;border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 4px 8px rgba(84,50,77,.28)}
.tips-logo{width:100%;height:100%}
.tips-title{margin:0;font-size:18px;line-height:24px;font-weight:600}
.tips-body{margin:4px 0 0;color:#5f6368;font-size:14px;line-height:20px}
.tips-titlerow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tips-titlerow .tips-skip{width:44px;padding:0;display:grid;place-items:center;margin:-10px -15px -10px 0}
.tips-actions{margin-top:12px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}
.tips-actions .tips-back{justify-self:start;margin-left:-12px}
.tips-actions .tips-next{justify-self:end;padding:0 16px}
.tips-back[hidden]{display:block;visibility:hidden}
.tips-count{color:#5f6368;font-size:12px;line-height:16px;font-weight:600}
.tips-skip,.tips-back,.tips-next{min-height:44px;padding:0 12px;border:0;border-radius:12px;font:inherit;font-weight:600;cursor:pointer;transition:transform 160ms ${ease},background-color 160ms ease}
.tips-skip,.tips-back{background:transparent;color:#5f6368}
.tips-next{background:#6b4062;color:#fff}
.tips-skip:active,.tips-back:active,.tips-next:active{transform:scale(.97)}
.tips-next:active{background:#54324d}
.tips-skip:focus-visible,.tips-back:focus-visible,.tips-next:focus-visible{outline:0;box-shadow:0 0 0 3px rgba(107,64,98,.24)}
@media (hover:hover) and (pointer:fine){.tips-next:hover{background:#54324d}.tips-skip:hover,.tips-back:hover{background:#f6f6f6;color:#6b4062}}
.tips-arrow{position:absolute;left:var(--arrow-x,50%);top:-6px;width:12px;height:12px;margin-left:-6px;transform:rotate(45deg);border-radius:2px;background:#fff}
@media (prefers-reduced-motion:reduce){
  .tips-layer,.tips-pop{transition-duration:125ms}
  .tips-pop{transform:none}
  .tips-skip:active,.tips-back:active,.tips-next:active{transform:none}
}
`;

  const markup = `
<div class="tips-layer" id="moseyTips" role="dialog" aria-labelledby="moseyTipTitle" aria-describedby="moseyTipBody" hidden>
  <div class="tips-ring" aria-hidden="true"></div>
  <div class="tips-pop is-in">
    <span class="tips-arrow" aria-hidden="true"></span>
    <div class="tips-top"><span class="tips-badge" aria-hidden="true"><svg class="tips-logo" aria-hidden="true" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="54" height="54" rx="27" fill="url(#paint0_linear_filestips)"/><path d="M10 27C10 24.7675 10.4397 22.5569 11.294 20.4944C12.1484 18.4318 13.4006 16.5578 14.9792 14.9792C16.5578 13.4006 18.4318 12.1484 20.4944 11.294C22.5569 10.4397 24.7675 10 27 10C29.2325 10 31.4431 10.4397 33.5056 11.294C35.5682 12.1484 37.4422 13.4006 39.0208 14.9792C40.5994 16.5578 41.8516 18.4318 42.706 20.4944C43.5603 22.5569 44 24.7675 44 27C44 29.2325 43.5603 31.4431 42.706 33.5056C41.8516 35.5682 40.5994 37.4422 39.0208 39.0208C37.4422 40.5994 35.5682 41.8516 33.5056 42.706C31.4431 43.5603 29.2325 44 27 44C24.7675 44 22.5569 43.5603 20.4944 42.706C18.4318 41.8516 16.5578 40.5994 14.9792 39.0208C13.4006 37.4422 12.1484 35.5682 11.294 33.5056C10.4397 31.4431 10 29.2325 10 27ZM21.1633 36.7148C23.5348 38.1396 26.3455 38.6477 29.0657 38.1435C31.7859 37.6392 34.2277 36.1574 35.931 33.9773C37.6342 31.7972 38.4811 29.0694 38.3122 26.308C38.1433 23.5466 36.9701 20.9424 35.0139 18.9861C33.0576 17.0299 30.4534 15.8567 27.692 15.6878C24.9306 15.5189 22.2028 16.3658 20.0227 18.069C17.8426 19.7723 16.3608 22.2141 15.8565 24.9343C15.3523 27.6545 15.8604 30.4652 17.2852 32.8367L16.1023 37.8977L21.1633 36.7148Z" fill="white"/><defs><linearGradient id="paint0_linear_filestips" x1="51.3" y1="3.78" x2="2.16" y2="49.14" gradientUnits="userSpaceOnUse"><stop stop-color="#92237B"/><stop offset="1" stop-color="#6B4062"/></linearGradient></defs></svg></span></div>
    <div class="tips-titlerow">
      <h2 class="tips-title" id="moseyTipTitle"></h2>
      <button class="tips-skip" type="button" aria-label="Close tips"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg></button>
    </div>
    <p class="tips-body" id="moseyTipBody"></p>
    <div class="tips-actions">
      <button class="tips-back" type="button">Back</button>
      <span class="tips-count" aria-live="polite"></span>
      <button class="tips-next" type="button">Next</button>
    </div>
  </div>
</div>`;

  /* Targets are resolved lazily: the cards and the three-dots button are rendered/enhanced after load. */
  const steps = [
    { target: () => document.querySelector('#files-panel .folder-open') || document.querySelector('#files-panel .folder-row'), radius: '12px', pad: 0, title: 'Policy summary', body: 'Tap a policy card to open its summary: coverage, limits, dates and what needs your attention.' },
    { target: () => document.querySelector('#files-panel .policy-actions-btn'), radius: '12px', pad: 0, title: 'More actions', body: 'Use the three dots to share a policy, see its associated documents, or delete it.' },
    { target: () => document.querySelector('#files-tab-shared'), radius: '8px', pad: 4, title: 'Shared with me', body: 'Policies and summaries other people have shared with you show up here.' },
    { target: () => document.querySelector('#files-tab-documents'), radius: '8px', pad: 4, title: 'Documents', body: 'Everything you upload that is not a policy lives here, such as ID cards, claims and receipts.' }
  ];

  let layer, ring, pop, titleEl, bodyEl, countEl, nextBtn, skipBtn, backBtn;
  let live = [];
  let index = 0;
  let returnFocus = null;

  const shellRect = () => {
    const el = document.querySelector('.mobile-shell, main') || document.body;
    return el.getBoundingClientRect();
  };

  const place = () => {
    const step = live[index];
    const el = step.target();
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pad = step.pad;
    ring.style.borderRadius = step.radius;
    ring.style.left = (r.left - pad) + 'px';
    ring.style.top = (r.top - pad) + 'px';
    ring.style.width = (r.width + pad * 2) + 'px';
    ring.style.height = (r.height + pad * 2) + 'px';
    const s = shellRect();
    const lo = Math.max(s.left, 0) + 16;
    const hi = Math.min(s.right, window.innerWidth) - 16;
    const w = Math.min(280, hi - lo);
    pop.style.width = w + 'px';
    const center = r.left + r.width / 2;
    const left = Math.max(lo, Math.min(center - w / 2, hi - w));
    pop.style.left = left + 'px';
    pop.style.top = (r.bottom + pad + 12) + 'px';
    const arrowX = Math.max(20, Math.min(center - left, w - 20));
    pop.style.setProperty('--arrow-x', arrowX + 'px');
    pop.style.transformOrigin = arrowX + 'px 0';
  };

  const render = () => {
    const step = live[index];
    titleEl.textContent = step.title;
    bodyEl.textContent = step.body;
    countEl.textContent = (index + 1) + '/' + live.length;
    nextBtn.textContent = index === live.length - 1 ? 'Got it' : 'Next';
    backBtn.hidden = index === 0;
    place();
  };

  const show = () => {
    returnFocus = document.activeElement;
    layer.hidden = false;
    render();
    requestAnimationFrame(() => {
      layer.classList.add('is-open');
      nextBtn.focus({ preventScroll: true });
    });
  };

  const finish = () => {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    layer.classList.remove('is-open');
    window.setTimeout(() => { layer.hidden = true; }, 200);
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
  };

  const go = (delta) => {
    index += delta;
    /* Retarget instantly; the popover re-fades so the new anchor reads as a fresh tip. */
    pop.classList.remove('is-in');
    render();
    void pop.offsetWidth;
    pop.classList.add('is-in');
    nextBtn.focus({ preventScroll: true });
  };

  const init = () => {
    live = steps.filter((s) => s.target());
    if (!live.length) return;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    const wrap = document.createElement('div');
    wrap.innerHTML = markup.trim();
    layer = wrap.firstElementChild;
    document.body.appendChild(layer);
    ring = layer.querySelector('.tips-ring');
    pop = layer.querySelector('.tips-pop');
    titleEl = layer.querySelector('#moseyTipTitle');
    bodyEl = layer.querySelector('#moseyTipBody');
    countEl = layer.querySelector('.tips-count');
    nextBtn = layer.querySelector('.tips-next');
    skipBtn = layer.querySelector('.tips-skip');
    backBtn = layer.querySelector('.tips-back');

    nextBtn.addEventListener('click', () => { if (index >= live.length - 1) finish(); else go(1); });
    backBtn.addEventListener('click', () => { if (index > 0) go(-1); });
    skipBtn.addEventListener('click', finish);
    layer.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); finish(); }
      if (event.key === 'Tab') {
        const focusables = [backBtn, skipBtn, nextBtn].filter((el) => !el.hidden);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', () => { if (!layer.hidden) place(); });
    show();
  };

  /* Prototype: show the tips on every load (the "seen" flag is still stored for a future first-run-only mode).
     Wait until the bundle has rendered the cards and the policy-actions enhancer has added the three-dots button. */
  const start = () => {
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      const ready = document.querySelector('#files-panel .folder-row') && document.querySelector('#files-tab-documents');
      const dotsReady = document.querySelector('#files-panel .policy-actions-btn');
      if ((ready && dotsReady) || tries > 30) {
        window.clearInterval(timer);
        if (ready) window.setTimeout(init, 300);
      }
    }, 150);
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
