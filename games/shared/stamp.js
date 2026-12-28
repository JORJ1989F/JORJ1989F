/* The credit line and the "last updated" date and time, together in the bottom right corner: 8pt, square corners, never blocks clicks.
   <script src="../shared/stamp.js" data-updated="YYYY-MM-DD HH:MM ET" defer></script>
   Change data-updated when the app changes. Leave it out, and add data-lift="17", where the app draws its own date in that corner.
   A page framed by one that already shows the line shows none. Produced by Jack Orville Rose Jr 2026 */
(() => {
  const me = document.currentScript, when = me && me.dataset.updated, lift = me && +me.dataset.lift || 2, CREDIT = 'Produced by Jack Orville Rose Jr 2026', ID = 'jorj-made-by';
  let s = null, again = 0;
  const put = () => {
    if (!document.body) return;
    const f = document.fullscreenElement, box = f && f !== document.documentElement && !/^(CANVAS|VIDEO|IFRAME|IMG)$/.test(f.tagName) ? f : document.body;
    if (s.parentNode !== box) box.appendChild(s);
  };
  const add = () => {
    try { if (window.frameElement && window.parent.document.getElementById(ID)) return; } catch (e) { }
    if (s || document.getElementById(ID)) return;
    s = document.createElement('div'); s.id = ID;
    s.textContent = CREDIT + (when ? ' \u00b7 last updated ' + when : '');
    s.style.cssText = ('position:fixed;right:3px;bottom:' + lift + 'px;left:auto;top:auto;width:auto;height:auto;max-width:calc(100vw - 6px);z-index:2147483647;margin:0;padding:1px 4px;border:0;border-radius:0;' +
      'display:block;visibility:visible;opacity:1;transform:none;font:8pt/1.2 system-ui,sans-serif;letter-spacing:normal;text-transform:none;text-align:right;color:#fff;background:rgba(0,0,0,.55);white-space:normal;pointer-events:none').replace(/;|$/g, ' !important;');
    put();
    // some games clear the page when they start, or lay a menu over all of it: the line is put back on top
    new MutationObserver(() => { const b = document.body; if ((!s.isConnected || s.parentNode === b && b.lastElementChild !== s) && again++ < 40) b.appendChild(s); }).observe(document.body, { childList: true });
    document.addEventListener('fullscreenchange', put);
  };
  if (document.body && document.readyState !== 'loading') add(); else document.addEventListener('DOMContentLoaded', add);
})();
