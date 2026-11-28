import { L, esc } from '../../assets/js/shell.js';
import { number } from './gaussian.js';

const text = (he, en) => L({ he, en });
const subscript = n => String(n).replace(/\d/g, digit => '₀₁₂₃₄₅₆₇₈₉'[digit]);
const axis = col => 'x' + subscript(col + 1);
const parameter = index => ['t', 's', 'u', 'v', 'w'][index] ?? 't' + subscript(index + 1);
const columns = matrix => matrix[0].slice(0, -1).map((_, i) => i);

// In echelon form the first nonzero coefficient of each nonzero row is its pivot.
export function freeColumns(matrix) {
  const pivots = new Set(matrix.map(row => row.slice(0, -1).findIndex(value => number(value) !== '0')));
  return columns(matrix).filter(i => !pivots.has(i));
}

export function correctFreeColumns(matrix, values) {
  const chosen = values.freeColumns ?? [];
  const expected = freeColumns(matrix);
  return Array.isArray(chosen) && chosen.length === expected.length && expected.every(col => chosen.includes(col));
}

export function coordinatePicker(matrix, values) {
  const expected = freeColumns(matrix);
  if (!expected.length) return '';
  const chosen = Array.isArray(values.freeColumns) ? values.freeColumns : [];
  const buttons = columns(matrix).map(col =>
    `<button type="button" class="chip" data-free-col="${col}" aria-pressed="${chosen.includes(col)}">${axis(col)}</button>`);
  const incorrect = chosen.length >= expected.length && !correctFreeColumns(matrix, values);
  const message = incorrect ? text('בדקו שוב את הסימון. משתנה חופשי מתאים לעמודה שאין בה איבר מוביל של שורה.',
    'Check your selection. A free variable corresponds to a column with no leading entry of a row.') : '';
  return `<fieldset><legend>${text('סמנו את המשתנים החופשיים', 'Select the free variables')}</legend>
    <div class="elim-controls free-columns" dir="ltr">${buttons.join('')}</div>
    <p class="elim-feedback" aria-live="polite">${message}</p></fieldset>`;
}

export function freeAssignments(matrix) {
  return freeColumns(matrix).map((col, i) => `${axis(col)} = ${parameter(i)}`).join(', ');
}

export function guidedElementForm(matrix, values) {
  const free = freeColumns(matrix);
  const fields = columns(matrix).map(col => {
    const index = free.indexOf(col);
    const field = index < 0
      ? `<input dir="ltr" type="text" data-key="coord${col}" aria-label="${axis(col)}"
          autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(values['coord' + col])}">`
      : `<input dir="ltr" type="text" readonly tabindex="-1" aria-label="${axis(col)}" value="${parameter(index)}">`;
    return `<label>${axis(col)} ${field}</label>`;
  });
  const assignments = free.length ? `<p>${text('נסמן', 'Let')} <bdi dir="ltr">${freeAssignments(matrix)}</bdi>.</p>` : '';
  return `<fieldset><legend>${text('השלימו את הקואורדינטות', 'Complete the coordinates')}</legend>
    ${assignments}<div class="elim-vector guided-vector" dir="ltr">${fields.join('')}</div></fieldset>`;
}

export function guidedElementSource(matrix, values) {
  const free = freeColumns(matrix);
  const coordinates = columns(matrix).map(col => {
    const index = free.indexOf(col);
    return index < 0 ? String(values['coord' + col] ?? '').trim() : parameter(index);
  });
  return coordinates.every(Boolean) ? '(' + coordinates.join(', ') + ')' : '';
}
