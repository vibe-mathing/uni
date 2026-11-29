import { L, esc } from './shell.js';

// Store the clicked link on the history entry it belongs to. Each Back action
// can then restore its own source, including a link inside a closed outline.
const site = new URL('../../', import.meta.url);
const documents = new Set(['', 'index.html', 'linear-algebra/', 'linear-algebra/index.html']
  .map(path => new URL(path, site).pathname));
const pendingKey = 'uni.pending-link';
let pending;
let bar;

function linksTo(scope, href) {
  return [...scope.querySelectorAll('a[href]:not([data-return-link])')].filter(a => a.href === href);
}

export function installReturnNavigation() {
  bar = document.createElement('div');
  bar.className = 'link-return';
  bar.hidden = true;
  document.getElementById('topbar').before(bar);
  try {
    pending = JSON.parse(sessionStorage.getItem(pendingKey));
    sessionStorage.removeItem(pendingKey);
  } catch { /* Same-document links also work without storage. */ }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    if (link.hasAttribute('data-return-link')) {
      if (history.state?.uniFrom) { event.preventDefault(); history.back(); }
      return;
    }
    const to = new URL(link.href);
    if (to.origin !== site.origin || !documents.has(to.pathname) || to.href === location.href) return;
    const scope = link.parentElement.closest('[id]') || document;
    const spot = { id:link.id, scope:scope.id, href:link.href, index:linksTo(scope,link.href).indexOf(link),
      top:link.getBoundingClientRect().top, scroll:window.scrollY };
    const sheet = document.querySelector('.tutor-sheet');
    if (sheet) spot.sheetScroll = sheet.scrollTop;
    history.replaceState({...history.state, uniSpot:spot}, '');
    pending = {from:location.href, to:to.href};
    if (to.pathname !== location.pathname || to.search !== location.search) {
      try { sessionStorage.setItem(pendingKey, JSON.stringify(pending)); } catch { /* Storage is optional. */ }
      pending = null;
    }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restoreClickedLink(); });
}

export function showReturnLink(fallback = '') {
  if (pending?.to === location.href) {
    history.replaceState({...history.state, uniFrom:pending.from, uniSpot:null}, '');
  }
  pending = null;
  const from = history.state?.uniFrom;
  // For a bookmarked exercise the lesson link still works without any history.
  const markup = from ? `<a data-return-link href="${esc(from)}">${esc(L({he:'חזרה למקום שממנו הגעתי', en:'Back to where I was'}))}</a>` : fallback;
  bar.innerHTML = markup ? '<div class="wrap">' + markup + '</div>' : '';
  bar.hidden = !markup;
  return markup;
}

export function restoreClickedLink() {
  const spot = history.state?.uniSpot;
  if (!spot) return false;
  const scope = document.getElementById(spot.scope) || document;
  const link = (spot.id && document.getElementById(spot.id)) || linksTo(scope,spot.href)[spot.index];
  const sheet = document.querySelector('.tutor-sheet');
  if (sheet && Number.isFinite(spot.sheetScroll)) sheet.scrollTop = spot.sheetScroll;
  if (link) {
    for (let el = link.parentElement; el; el = el.parentElement) if (el.tagName === 'DETAILS') el.open = true;
    link.focus({preventScroll:true});
    const scroller = sheet?.contains(link) ? sheet : window;
    scroller.scrollBy(0, link.getBoundingClientRect().top - spot.top);
  } else window.scrollTo(0, spot.scroll);
  return true;
}
