/* Files_upd navigation: Home returns to index, Coverage opens the Coverage list (the nav item was formerly "Insights"). */
(() => {
  'use strict';
  /* The dark copy of Files stays within the dark pages (local servers may drop the .html). */
  const dark = /_dark(\.html)?$/.test(location.pathname);
  const target = dark ? 'Ovie_Insights_Assets_V3_dark.html' : 'Ovie_Insights_Assets_V3.html';
  const routes = { Home: dark ? 'index_dark.html' : 'index.html', Coverage: target, Insights: target };
  const navButtons = '.mobile-nav button, .sidebar nav button, .sidebar button';
  /* Files_upd is a compiled bundle, so relabel the rendered nav items instead of editing the bundle. */
  const relabel = () => document.querySelectorAll(navButtons).forEach(button => {
    const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeValue.trim() === 'Insights') node.nodeValue = node.nodeValue.replace('Insights', 'Coverage');
    }
  });
  new MutationObserver(relabel).observe(document.documentElement, {childList: true, subtree: true, characterData: true});
  relabel();
  document.addEventListener('click', event => {
    const button = event.target.closest(navButtons);
    if (!button || button.getAttribute('aria-current') === 'page') return;
    const route = routes[button.textContent.trim()];
    if (!route) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.href = route;
  }, true);
})();
