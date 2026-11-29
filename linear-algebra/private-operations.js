import { L, esc, md } from '../assets/js/shell.js';
import { lectureTable, operationRows } from './private-lecture-figures.js';
import { tableKeyHint } from './game/table-keys.js';

const t = (he,en) => L({he,en});
const solution = operationRows.flatMap(row => row.slice(1));

export function operationsDraft(saved) {
  const marks = solution.map((_, i) => ['V','X'].includes(saved?.marks?.[i]) ? saved.marks[i] : '');
  return {marks, checked:saved?.checked === true, revealed:saved?.revealed === true};
}

export function operationsPractice(draft) {
  const {marks, checked, revealed} = draft;
  const missing = marks.filter(mark => !mark).length;
  const wrong = marks.filter((mark,i) => mark && mark !== solution[i]).length;
  const solved = checked && !missing && !wrong;
  const table = lectureTable('operations', (expected, row, column, system, heading) => {
    if (revealed) return `<bdi dir="ltr">${expected}</bdi>`;
    const i = row * (operationRows[row].length - 1) + column;
    const invalid = checked && marks[i] !== expected;
    return `<select data-op-cell="${i}" dir="ltr" aria-label="${esc(system + ' · ' + L(heading))}" ${invalid ? 'aria-invalid="true"' : ''}>
      <option value="">—</option>${['V','X'].map(v => `<option${marks[i] === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
  });
  const feedback = [];
  if (revealed) feedback.push(t('פתרון הטבלה', 'Table solution'));
  else if (solved) feedback.push(t('כל הסימונים נכונים.', 'Every entry is correct.'));
  else if (checked) {
    if (missing) feedback.push(t(`תאים שעדיין צריך למלא: ${missing}.`, `Empty cells: ${missing}.`));
    if (wrong) feedback.push(t(`סימונים שצריך לתקן: ${wrong}.`, `Entries to correct: ${wrong}.`));
  }
  const explanation = t('הטבעיים והשלמים סגורים לחיבור ולכפל. בחיסור, 1 − 2 = −1 מחוץ לטבעיים, אבל הפרש של שני שלמים הוא תמיד שלם. בחילוק, 1/2 אינו שלם ולכן גם אינו טבעי. ברציונליים ובממשיים כל ארבע הפעולות משאירות את התוצאה בקבוצה, ובחילוק דורשים שהמחלק יהיה שונה מאפס.',
    'Addition and multiplication preserve both the natural numbers and the integers. Subtracting gives 1 − 2 = −1 outside the natural numbers, while the difference of two integers is always an integer. The quotient 1/2 is neither an integer nor a natural number. Rational and real numbers are closed under all four operations, with a nonzero divisor for division.');
  return `${revealed ? '' : '<p class="count">'+esc(tableKeyHint())+'</p>'}${table}<div class="tutor-options">
    ${revealed ? `<button type="button" data-op-action="retry">${t('חזרה לתרגול','Return to practice')}</button>` :
    `<button type="button" data-op-action="check">${t('בדיקת הטבלה','Check table')}</button>
    ${solved ? '' : `<button type="button" data-op-action="reveal">${t('דלג והצג את הטבלה המלאה','Skip and show the completed table')}</button>`}`}</div>
    <div class="tutor-feedback" role="status" tabindex="-1">${esc(feedback.join(' '))}${solved || revealed ? `<p>${md(explanation)}</p>` : ''}</div>`;
}
