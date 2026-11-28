import { esc, L, lang, md } from '../../assets/js/shell.js';
import { REASONS } from './rules.js';
import { QUESTIONS } from './questions.js';

const T = {
  find: { he: 'חיפוש נימוק', en: 'Find a reason' },
  row: { he: 'שורה', en: 'Row' },
  slot: { he: 'נימוק', en: 'Reason' },
  query: { he: 'שם בעברית, שם באנגלית או סימן מתמטי', en: 'Hebrew name, English name or math symbol' },
  available: { he: 'זמין בשורה זו', en: 'Available in this row' },
  prove: { he: 'בשאלה זו מוכיחים את הטענה עצמה.', en: 'This question asks you to prove this result.' },
  other: { he: 'הנימוק אינו כלול בנימוקים המותרים בשאלה זו.', en: 'This question does not include this reason.' },
  tidy: { he: 'כדי להשתמש בנימוק, הפעילו סידור ופישוט אוטומטיים.', en: 'Turn on automatic order and simplification to use this reason.' },
  single: { he: 'נימוק זה עומד לבדו בשורה. בחרו אותו במקום הנימוק הראשון.', en: 'This reason stands alone. Choose it as the first reason in the row.' },
  reference: { he: 'לעיון בקטלוג הקורס בלבד', en: 'Course reference only' },
  practice: { he: 'זמין למשל בשאלה', en: 'Available in the exercise' },
  lesson: { he: 'שיעור', en: 'Lesson' },
  later: { he: 'בהמשך הקורס', en: 'Later in the course' },
  example: { he: 'דוגמה', en: 'Example' },
  use: { he: 'בחירה לשורה', en: 'Use in row' },
  close: { he: 'סגירה', en: 'Close' },
  more: { he: 'הצגת תוצאות נוספות', en: 'Show more results' },
  count: { he: 'מספר התוצאות', en: 'Results' },
  none: { he: 'לא נמצאו נימוקים. נסו שם אחר או סימן מתמטי.', en: 'No matching reasons. Try another name or a math symbol.' },
};

// Symbols that the playable statements spell out, and short examples independent of the model proofs.
const symbols = { ax8: 'x⁻¹', fieldMember: '∈', elim: '∨', noZeroDiv: '∨', evalZn: 'ℤₙ mod' };
export const reasonExamples = {
  given: 'u = v ⇒ u = v', trans: 'u = v, v = w ⇒ u = w', symm: 'u = v ⇒ v = u',
  fieldMember: 'x ≠ 0 ⇒ x⁻¹ ∈ F',
  subst: 'u = v, w = u + 1 ⇒ w = v + 1', addBoth: 'u = v ⇒ u + w = v + w',
  mulBoth: 'u = v ⇒ u·w = v·w', elim: 'u = 0 ∨ v = 0, u ≠ 0 ⇒ v = 0',
  contra: 'u = v, u ≠ v ⇒ ⊥', evalZn: 'ℤ₅ ∶ 3 + 4 = 2', rearrange: '(u + 0) + v = v + u',
  calc: '(u + 1)·(u + 1) = u² + 2·u + 1', ax1: 'u + (v·w) = (v·w) + u',
  ax2: '(u + v) + 1 = u + (v + 1)', ax3: '(u + v) + 0 = u + v',
  ax4: '(u + v) + (−(u + v)) = 0', ax5: '(u + v)·w = w·(u + v)',
  ax6: '(u·v)·1 = u·(v·1)', ax7: '1·(u + v) = u + v',
  ax8: 'u ≠ 0 ⇒ u·u⁻¹ = 1', ax9: 'u·(v + 1) = u·v + u·1',
  cancelAdd: 'u + v = u + 0 ⇒ v = 0', zeroAdd: '0 + (u·v) = u·v',
  mulOne: '(u + v)·1 = u + v', addMul: '(u + 1)·v = u·v + 1·v', mulZero: '(u + v)·0 = 0',
  negDef: 'u + v = 0 ⇒ v = −u', negNeg: '−(−(u + v)) = u + v', signs: '(−u)·v = −(u·v)',
  cancelMul: 'u ≠ 0, u·v = u·w ⇒ v = w', invDef: 'u ≠ 0, u·v = 1 ⇒ v = u⁻¹',
  noZeroDiv: 'u·v = 0 ⇒ u = 0 ∨ v = 0', subZero: 'u − v = 0 ⇒ u = v',
};

function normalized(text = '') {
  return text.toLowerCase().replace(/⁻¹/g, '^-1').replace(/²/g, '^2').replace(/³/g, '^3')
    .normalize('NFKC').replace(/[\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u200e\u200f]/g, '')
    .replace(/!=/g, '≠').replace(/[−–]/g, '-').replace(/[×⋅*]/g, '·')
    .replace(/\s*([+·=≠^−()∨-])\s*/g, '$1').replace(/\s+/g, ' ').trim();
}

export function reasonStatus(rule, q, mode, lawsOnly) {
  if (!rule) return 'reference';
  if (!q.allowed.includes(rule.id)) return q.unlocks === rule.id ? 'prove' : 'other';
  if (rule.id === 'rearrange' && !mode.free) return 'tidy';
  if (lawsOnly && rule.kind !== 'law') return 'single';
  return 'available';
}

export function buildReasonIndex(catalog) {
  const remaining = new Map(catalog.map((r) => [r.id, r]));
  function entry(rule, source) {
    const names = rule || source;
    const statement = rule?.st || { he: source.heStatement, en: source.enStatement };
    const titles = [names.he, names.en, source?.he, source?.en].filter(Boolean).map(normalized);
    const terms = [symbols[rule?.id], statement.he, statement.en, source?.heStatement, source?.enStatement]
      .filter(Boolean).map(normalized);
    return { rule, names, statement, stage: source?.stage, titles, terms };
  }
  const playable = REASONS.map((rule) => {
    const id = rule.catalog || (rule.id === 'calc' ? 'algebra' : rule.id);
    const source = remaining.get(id);
    remaining.delete(id);
    return entry(rule, source);
  });
  return playable.concat([...remaining.values()].map((source) => entry(null, source)));
}

export function searchReasons(index, query, q, mode, lawsOnly) {
  const term = normalized(query);
  const symbolQuery = term && /^[\p{S}\p{P}\d]+$/u.test(term);
  const results = [];
  for (const entry of index) {
    const status = reasonStatus(entry.rule, q, mode, lawsOnly);
    if (!term && status !== 'available') continue;
    let rank = 0;
    if (term && !entry.titles.includes(term)) {
      if (entry.titles.some((s) => s.includes(term)) || (symbolQuery && normalized(symbols[entry.rule?.id]).includes(term))) rank = 1;
      else if (entry.terms.some((s) => s.includes(term))) rank = 2;
      else continue;
    }
    results.push({ entry, status, rank });
  }
  const availableFirst = (a, b) => Number(b.status === 'available') - Number(a.status === 'available');
  return results.sort((a, b) => (symbolQuery ? availableFirst(a, b) : 0) || a.rank - b.rank ||
    availableFirst(a, b) ||
    Number(Boolean(b.entry.rule)) - Number(Boolean(a.entry.rule)));
}

const rowLabel = (row, slot) => `${L(T.row)} ${row + 1}${slot ? ` · ${L(T.slot)} ${slot + 1}` : ''}`;
export function reasonSearchButton(row, slot) {
  return `<button type="button" class="g-find" data-find-reason="${slot}" aria-haspopup="dialog"
    aria-label="${esc(L(T.find))} · ${esc(rowLabel(row, slot))}">${esc(L(T.find))}</button>`;
}

export function reasonDialog() {
  return `<dialog class="g-lookup" aria-labelledby="reason-heading">
    <header><h2 id="reason-heading"></h2><button type="button" class="btn-ghost" data-close>${esc(L(T.close))}</button></header>
    <label for="reason-query">${esc(L(T.query))}</label>
    <input type="search" class="search" id="reason-query" dir="auto" autocomplete="off" placeholder="נגדי · inverse · ≠">
    <p class="count" role="status"></p><ul class="rlist"></ul>
    <button type="button" class="btn-ghost" data-more hidden>${esc(L(T.more))}</button>
  </dialog>`;
}

export function bindReasonSearch(root, q, catalog, getMode) {
  const dialog = root.querySelector('.g-lookup');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const more = dialog.querySelector('[data-more]');
  let index, select, row, slot, results, shown;
  function card({ entry, status }) {
    const { rule, names, statement, stage } = entry;
    let note = L(T[status]);
    if (status === 'prove' || status === 'other') {
      const practice = QUESTIONS.find((p) => p.allowed.includes(rule.id));
      if (practice) note += ` ${L(T.practice)} “${L(practice.title)}”.`;
    }
    if (stage) note += ' · ' + (stage === 'later' ? L(T.later) : `${L(T.lesson)} ${stage.slice(3)}`);
    const alternate = lang() === 'he' ? names.en : names.he;
    const example = reasonExamples[rule?.id];
    return `<li><strong dir="auto">${esc(L(names))}</strong> <bdi class="count">${esc(alternate)}</bdi>
      <p>${md(L(statement))}</p><p class="count">${esc(note)}</p>
      ${example ? `<details><summary>${esc(L(T.example))}</summary><bdi dir="ltr">${esc(example)}</bdi></details>` : ''}
      ${status === 'available' ? `<button type="button" class="btn-ghost" data-use="${esc(rule.id)}">${esc(L(T.use))} ${row + 1}</button>` : ''}</li>`;
  }
  function nextPage() {
    const page = results.slice(shown, shown + 15);
    list.insertAdjacentHTML('beforeend', page.map(card).join(''));
    shown += page.length;
    more.hidden = shown >= results.length;
  }
  function search() {
    results = searchReasons(index, input.value, q, getMode(), slot > 0);
    dialog.querySelector('[role="status"]').textContent = results.length ? `${L(T.count)} · ${results.length}` : L(T.none);
    list.replaceChildren();
    shown = 0;
    nextPage();
  }
  root.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-find-reason]');
    if (!opener) return;
    index ??= buildReasonIndex(catalog);
    select = opener.closest('.g-reason-slot').querySelector('select');
    row = Number(opener.closest('.g-row').dataset.i);
    slot = Number(opener.dataset.findReason);
    dialog.querySelector('h2').textContent = `${L(T.find)} · ${rowLabel(row, slot)}`;
    input.value = '';
    search();
    dialog.showModal();
    dialog.scrollTop = 0;
    input.focus();
  });
  input.addEventListener('input', search);
  more.addEventListener('click', nextPage);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  list.addEventListener('click', (event) => {
    const use = event.target.closest('[data-use]');
    if (!use || ![...select.options].some((option) => option.value === use.dataset.use)) return;
    dialog.close();
    select.value = use.dataset.use;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
