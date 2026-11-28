import { esc, L, lang } from '../../assets/js/shell.js';
import { checkMatrixRows } from './matrix-proofs.js';

const given = { he: 'נתון', en: 'Given' };
const t = (he, en) => L({he, en});
const variants = text => typeof text === 'string' ? [text] : [text.he, text.en];

function normalize(value) {
  return value.toLowerCase().replace(/⁻¹/g, '^-1').replace(/ᵀ/g, '^t').replace(/²/g, '^2')
    .normalize('NFKC').replace(/[\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u200e\u200f\u2066-\u2069]/g, '')
    .replace(/<=>|<->|⟺|↔/g, '⇔').replace(/=>|⟹/g, '⇒').replace(/!=/g, '≠')
    .replace(/[−–]/g, '-').replace(/[×⋅*]/g, '·').replace(/\s+/g, '');
}

function indexReasons(q) {
  return Object.entries({given, ...q.reasons}).map(([id, name]) => {
    const rules = q.rules.filter(([, reason]) => reason === id);
    const claims = new Set(rules.flatMap(([claim,, from]) => [claim, ...from]));
    return {id, name, rules, titles: variants(name).map(normalize),
      signatures: [...claims].flatMap(claim => variants(q.claims[claim]).map(normalize))};
  });
}

export function matrixReasonSearch() {
  return `<dialog class="g-lookup" data-matrix-lookup aria-labelledby="mp-reason-heading">
    <header><h2 id="mp-reason-heading"></h2><button type="button" class="btn-ghost" data-close>${t('סגירה', 'Close')}</button></header>
    <label for="mp-reason-query">${t('שם בעברית, שם באנגלית או סימן מתמטי', 'Hebrew name, English name or math symbol')}</label>
    <input type="search" class="search" id="mp-reason-query" dir="auto" autocomplete="off">
    <p class="count" role="status"></p><ul class="rlist"></ul></dialog>`;
}

function usage(entry, claim, proved) {
  if (!entry.rules.length) return t('אין בתרגיל הזה טענה שנובעת מהנימוק הזה.',
    'This reason does not establish any of the claims in this exercise.');
  if (!claim) return entry.id === 'given' ? t('משמש לטענה שמופיעה בנתוני השאלה.', 'Use for a hypothesis stated in the question.')
    : t('בחרו טענה כדי לראות אילו שורות נדרשות עבורה.', 'Choose a claim to see which earlier steps it requires.');
  const options = entry.rules.filter(([result]) => result === claim);
  if (!options.length) return t('הנימוק אינו מצדיק את הטענה שנבחרה.', 'This reason does not justify the selected claim.');
  if (options.some(([, , from]) => !from.length)) return t('אפשר להשתמש בנימוק בשורה זו ללא הפניות.',
    'You can use this reason on this row without citations.');
  const ready = options.find(([, , from]) => from.every(id => proved.has(id)));
  if (ready) return t('אפשר להשתמש בנימוק. סמנו את השורות הקודמות המתאימות.',
    'You can use this reason. Cite the earlier rows that establish its premises.');
  const needed = Math.min(...options.map(([, , from]) => from.filter(id => !proved.has(id)).length));
  return t('מספר הטענות המקדימות שעוד צריך להוכיח', 'Premises that still need to be proved') + ' · ' + needed;
}

export function bindMatrixReasonSearch(root, q, {row, choose}) {
  const dialog = root.querySelector('[data-matrix-lookup]');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const entries = indexReasons(q);
  let index, claim, proved;

  function search() {
    const query = normalize(input.value);
    const matches = entries.map(entry => {
      const rank = !query || entry.titles.includes(query) ? 0 : entry.titles.some(v => v.includes(query)) ? 1
        : entry.signatures.some(v => v.includes(query)) ? 2 : 3;
      return {entry, rank};
    }).filter(hit => hit.rank < 3).sort((a, b) => a.rank - b.rank || L(a.entry.name).localeCompare(L(b.entry.name), lang()));
    dialog.querySelector('[role="status"]').textContent = matches.length
      ? t('מספר התוצאות', 'Results') + ' · ' + matches.length : t('לא נמצאו נימוקים מתאימים.', 'No matching reasons.');
    list.innerHTML = matches.map(({entry}) => {
      const alternate = typeof entry.name === 'string' ? '' : entry.name[lang() === 'he' ? 'en' : 'he'];
      return `<li><strong dir="auto">${esc(L(entry.name))}</strong> <bdi class="count">${esc(alternate)}</bdi>
        <p>${esc(usage(entry, claim, proved))}</p>
        <button type="button" class="btn-ghost" data-use="${esc(entry.id)}">${t('בחירה לשורה', 'Use in row')} ${index + 1}</button></li>`;
    }).join('');
  }
  root.addEventListener('click', event => {
    const opener = event.target.closest('[data-find-reason]');
    const tr = opener?.closest('[data-row]');
    if (!tr) return;
    index = Number(tr.dataset.row);
    claim = row(index).claim;
    const previous = Array.from({length:index}, (_, i) => row(i));
    const {states} = checkMatrixRows(q, previous);
    proved = new Set(previous.filter((_,i) => states[i] === 'ok').map(r => r.claim));
    dialog.querySelector('h2').textContent = t('חיפוש נימוק · שורה', 'Find a reason · row') + ' ' + (index + 1);
    input.value = '';
    search();
    dialog.showModal();
    dialog.scrollTop = 0;
    input.focus();
  });
  input.addEventListener('input', search);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  list.addEventListener('click', event => {
    const use = event.target.closest('[data-use]');
    if (!use || !entries.some(entry => entry.id === use.dataset.use)) return;
    dialog.close();
    choose(index, use.dataset.use);
  });
}
