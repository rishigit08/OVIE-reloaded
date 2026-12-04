/* Files policy cards: trailing three-dots button + bottom sheet (See associated documents, Share, Delete policy).
   The Files page is a compiled bundle, so this enhances the rendered cards instead of editing the bundle. */
(() => {
  'use strict';

  const ease = 'cubic-bezier(.23,1,.32,1)';
  const drawer = 'cubic-bezier(.32,.72,0,1)';
  const css = `
.folder-row.has-policy-actions .folder-chevron{display:none}
.folder-row.has-policy-actions .folder-copy{padding-right:40px}
.folder-row.has-policy-actions .folder-title-line strong{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}
.folder-row > .policy-actions-btn{position:absolute;top:8px;right:4px;left:auto;bottom:auto;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:12px;display:grid;place-items:center;background:transparent;color:var(--icon-default,#5f6368);cursor:pointer;pointer-events:auto;transition:transform 160ms ${ease},background-color 160ms ease}
.folder-row > .policy-actions-btn:active{transform:scale(.97)}
.folder-row > .policy-actions-btn:focus-visible{outline:0;box-shadow:0 0 0 3px rgba(107,64,98,.24)}
@media (hover:hover) and (pointer:fine){.folder-row > .policy-actions-btn:hover{background:#f5edf3}}

.pa-sheet{position:fixed;z-index:1000;inset:auto auto 0 50%;width:min(100%,390px);max-width:none;margin:0;padding:0;overflow:hidden;border:0;border-radius:12px 12px 0 0;background:#fff;color:#111;box-shadow:0 6px 16px rgba(17,17,17,.12);transform:translate(-50%,100%);transition:transform 260ms ${drawer}}
.pa-sheet[open].is-visible{transform:translate(-50%,0)}
.pa-sheet::backdrop,.pa-confirm::backdrop{background:rgba(17,24,23,.58);opacity:0;transition:opacity 260ms ${ease}}
.pa-sheet.is-visible::backdrop,.pa-confirm.is-visible::backdrop{opacity:1}
.pa-sheet.instant,.pa-sheet.instant::backdrop,.pa-confirm.instant,.pa-confirm.instant::backdrop{transition:none}
.pa-inner{padding:8px 16px calc(18px + env(safe-area-inset-bottom))}
.pa-handle{width:36px;height:4px;margin:0 auto 8px;border-radius:999px;background:#d8dddb}
.pa-header{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px}
.pa-header h2{min-width:0;margin:0;overflow:hidden;font-size:18px;line-height:24px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}
.pa-close{flex:0 0 auto;width:44px;height:44px;margin-right:-10px;border:0;border-radius:12px;display:grid;place-items:center;background:transparent;color:#5f6368;cursor:pointer}
.pa-list{margin-top:4px;display:grid}
.pa-row{width:100%;min-height:60px;padding:8px 4px;display:flex;align-items:center;gap:12px;border:0;border-top:1px solid #ecefed;background:transparent;color:#111;font:inherit;text-align:left;cursor:pointer}
.pa-row:first-child{border-top:0}
.pa-row:active{background:#f6f6f6}
.pa-icon{width:40px;height:40px;flex:0 0 auto;display:grid;place-items:center;border-radius:12px;background:#f5edf3;color:#6b4062}
.pa-label{font-size:14px;line-height:20px;font-weight:600}
.pa-row.danger{color:#a63a33}
.pa-row.danger .pa-icon{background:#ffeded;color:#a63a33}
.pa-sheet button:focus-visible,.pa-confirm button:focus-visible{outline:0;box-shadow:0 0 0 3px rgba(107,64,98,.24)}
@media (hover:hover) and (pointer:fine){.pa-row:hover{background:#f6f6f6}.pa-close:hover{background:#f6f6f6}}

.pa-confirm{position:fixed;z-index:1000;inset:50% auto auto 50%;width:min(calc(100% - 32px),358px);max-width:none;margin:0;padding:16px;border:0;border-radius:12px;background:#fff;color:#111;box-shadow:0 6px 16px rgba(17,17,17,.12);opacity:0;transform:translate(-50%,-50%) scale(.96);transition:opacity 260ms ${ease},transform 260ms ${ease}}
.pa-confirm[open].is-visible{opacity:1;transform:translate(-50%,-50%) scale(1)}
.pa-confirm h2{margin:0;font-size:18px;line-height:24px;font-weight:600}
.pa-confirm p{margin:8px 0 0;color:#5f6368;overflow-wrap:anywhere}
.pa-confirm-actions{margin-top:16px;display:flex;gap:8px;justify-content:flex-end}
.pa-btn{min-height:44px;padding:0 16px;border:1px solid #d8dddb;border-radius:12px;background:#fff;color:#111;font:inherit;font-weight:600;cursor:pointer;transition:transform 160ms ${ease}}
.pa-btn:active{transform:scale(.97)}
.pa-btn.danger{border-color:#a63a33;background:#a63a33;color:#fff}

.pa-toast{position:fixed;z-index:1100;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));width:min(calc(100% - 32px),358px);padding:12px 14px;border-radius:10px;background:#111;color:#fff;opacity:0;transform:translate(-50%,8px);pointer-events:none;transition:opacity 200ms ${ease},transform 200ms ${ease}}
.pa-toast.show{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){
  .pa-sheet{transform:translate(-50%,0);opacity:0;transition:opacity 125ms ${ease}}
  .pa-sheet[open].is-visible{opacity:1}
  .pa-sheet::backdrop,.pa-confirm::backdrop{transition-duration:125ms}
  .pa-confirm{transform:translate(-50%,-50%);transition:opacity 125ms ${ease}}
  .pa-confirm[open].is-visible{transform:translate(-50%,-50%)}
  .pa-toast{transform:translate(-50%,0);transition-duration:125ms}
  .folder-row > .policy-actions-btn:active,.pa-btn:active{transform:none}
}
`;

  const svg = (paths, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const icons = {
    dots: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    folder: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };

  const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  let sheet, confirm, toast, toastTimer, current, opener, closeTimer;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  function info(row) {
    return {
      row,
      title: (row.querySelector('.folder-title-line strong')?.textContent || 'Policy').trim(),
      number: (row.querySelector('.policy-number-line strong')?.textContent || '').trim()
    };
  }

  function showToast(message) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'pa-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function open(dialog, instant) {
    dialog.classList.toggle('instant', instant);
    dialog.showModal();
    dialog.getBoundingClientRect();
    dialog.classList.add('is-visible');
  }

  function close(dialog, instant, after) {
    if (!dialog || !dialog.open) { after && after(); return; }
    dialog.classList.toggle('instant', instant);
    dialog.classList.remove('is-visible');
    const finish = () => { dialog.close(); after && after(); };
    clearTimeout(closeTimer);
    if (instant) finish(); else closeTimer = setTimeout(finish, reduced() ? 125 : 260);
  }

  function restoreFocus() {
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }

  function buildSheet() {
    sheet = document.createElement('dialog');
    sheet.className = 'pa-sheet';
    sheet.setAttribute('aria-labelledby', 'pa-title');
    sheet.innerHTML = `<div class="pa-inner"><div class="pa-handle" aria-hidden="true"></div>
      <div class="pa-header"><h2 id="pa-title"></h2><button class="pa-close" type="button" aria-label="Close policy actions">${svg(icons.x, 22)}</button></div>
      <div class="pa-list">
        <button class="pa-row" type="button" data-action="documents"><span class="pa-icon">${svg(icons.folder)}</span><span class="pa-label">See associated documents</span></button>
        <button class="pa-row" type="button" data-action="share"><span class="pa-icon">${svg(icons.share)}</span><span class="pa-label">Share</span></button>
        <button class="pa-row danger" type="button" data-action="delete"><span class="pa-icon">${svg(icons.trash)}</span><span class="pa-label">Delete policy</span></button>
      </div></div>`;
    document.body.append(sheet);
    sheet.querySelector('.pa-close').addEventListener('click', (e) => close(sheet, e.detail === 0 || reduced(), restoreFocus));
    sheet.addEventListener('cancel', (e) => { e.preventDefault(); close(sheet, true, restoreFocus); });
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) { close(sheet, false, restoreFocus); return; }
      const row = e.target.closest('[data-action]');
      if (!row) return;
      const instant = e.detail === 0 || reduced();
      const action = row.dataset.action;
      const policy = current;
      if (action === 'documents') {
        close(sheet, instant, () => { document.querySelector('#files-tab-documents')?.click(); });
      } else if (action === 'share') {
        close(sheet, instant, () => window.dispatchEvent(new CustomEvent('ovie-share', { detail: { title: policy.title, policyNumber: policy.number } })));
      } else if (action === 'delete') {
        close(sheet, instant, () => openConfirm(policy, instant));
      }
    });
  }

  function buildConfirm() {
    confirm = document.createElement('dialog');
    confirm.className = 'pa-confirm';
    confirm.setAttribute('aria-labelledby', 'pa-confirm-title');
    confirm.setAttribute('aria-describedby', 'pa-confirm-copy');
    confirm.innerHTML = `<h2 id="pa-confirm-title">Delete this policy?</h2><p id="pa-confirm-copy"></p>
      <div class="pa-confirm-actions"><button class="pa-btn" type="button" data-cancel>Cancel</button><button class="pa-btn danger" type="button" data-confirm>Delete policy</button></div>`;
    document.body.append(confirm);
    confirm.querySelector('[data-cancel]').addEventListener('click', (e) => close(confirm, e.detail === 0 || reduced(), restoreFocus));
    confirm.addEventListener('cancel', (e) => { e.preventDefault(); close(confirm, true, restoreFocus); });
    confirm.addEventListener('click', (e) => { if (e.target === confirm) close(confirm, false, restoreFocus); });
    confirm.querySelector('[data-confirm]').addEventListener('click', (e) => {
      const policy = current;
      close(confirm, e.detail === 0 || reduced(), () => {
        removeRow(policy.row);
        showToast('Policy deleted');
      });
    });
  }

  function openConfirm(policy, instant) {
    if (!confirm) buildConfirm();
    confirm.querySelector('#pa-confirm-copy').textContent = `${policy.title} will be removed from your Files. This cannot be undone.`;
    open(confirm, instant);
    confirm.querySelector('[data-cancel]').focus({ preventScroll: true });
  }

  /* The cards are rendered by the page's own script, so hide rather than remove the node. */
  function removeRow(row) {
    row.style.display = 'none';
    row.setAttribute('aria-hidden', 'true');
    let heading = row.previousElementSibling;
    while (heading && !heading.classList.contains('folder-group-heading')) heading = heading.previousElementSibling;
    if (!heading) return;
    let sibling = heading.nextElementSibling;
    let any = false;
    while (sibling && !sibling.classList.contains('folder-group-heading')) {
      if (sibling.classList.contains('folder-row') && sibling.style.display !== 'none') any = true;
      sibling = sibling.nextElementSibling;
    }
    if (!any) heading.style.display = 'none';
  }

  function openFor(button, instant) {
    if (!sheet) buildSheet();
    if (sheet.open) return;
    opener = button;
    current = info(button.closest('.folder-row'));
    sheet.querySelector('#pa-title').textContent = current.title;
    open(sheet, instant);
    sheet.querySelector('.pa-row').focus({ preventScroll: true });
  }

  function enhance() {
    const policiesTab = document.querySelector('#files-tab-policies');
    if (!policiesTab || policiesTab.getAttribute('aria-selected') !== 'true') return;
    document.querySelectorAll('#files-panel .folder-row:not(.has-policy-actions)').forEach((row) => {
      const title = (row.querySelector('.folder-title-line strong')?.textContent || 'policy').trim();
      row.classList.add('has-policy-actions');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'folder-options policy-actions-btn';
      button.setAttribute('aria-label', `Actions for ${title}`);
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = svg(icons.dots);
      button.addEventListener('click', (e) => { e.stopPropagation(); openFor(button, e.detail === 0); });
      row.append(button);
    });
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(); });
  };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  schedule();
})();
