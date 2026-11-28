import { L, esc } from '../../assets/js/shell.js';

const t = (he, en) => L({he,en});
export const subscript = n => String(n).replace(/\d/g, digit => '₀₁₂₃₄₅₆₇₈₉'[digit]);
export const rowName = i => Number.isInteger(i) ? 'R' + subscript(i + 1) : '□';
export const freshOperation = () => ({ kind: '', target: null, source: null, factor: '' });
export function notation(op) {
  const d = rowName(op.target), s = rowName(op.source);
  if (op.kind === 'swap') return `${d} ↔ ${s}`;
  const c = op.factor.trim() || 'c';
  const coefficient = c === 'c' || /^\d+$/.test(c) ? c : `(${c})`;
  return op.kind === 'scale' ? `${d} → ${coefficient}${d}` : `${d} → ${d} + ${coefficient}${s}`;
}

export function rowOperationForm(op, table, manualTable, submit) {
  const kinds = [['add',t('הוספת כפולה של שורה','Add a multiple')], ['scale',t('כפל שורה בסקלר','Scale a row')], ['swap',t('החלפת שורות','Swap rows')]];
  const selected = op.target != null && (op.kind === 'scale' || op.source != null);
  const prompt = op.target == null
    ? t('בחרו במטריצה את השורה שתרצו לשנות.', 'Select the row you want to change.')
    : op.kind === 'swap' ? t('בחרו את השורה שתרצו להחליף איתה.', 'Select the row to swap with it.')
    : t('הזינו את הסקלר c ואז בחרו את השורה שאת כפולתה תוסיפו.', 'Enter the scalar c, then select the row whose multiple you want to add.');
  return `<h3>${t('פעולת השורה הבאה','Next row operation')}</h3>
    <div class="elim-controls" role="group" aria-label="${t('סוג הפעולה','Operation type')}">${kinds.map(([id,label]) =>
      `<button type="button" class="chip" data-kind="${id}" aria-pressed="${id === op.kind}">${label}</button>`).join('')}</div>
    ${op.kind && !selected ? `<p aria-live="polite">${prompt}</p>` : ''}
    ${op.target != null && op.kind !== 'swap' ? `<label>${t('סקלר c','Scalar c')} <input dir="ltr" data-control="factor" autocomplete="off" value="${esc(op.factor)}"${op.kind === 'add' && op.source == null ? ' enterkeyhint="next"' : ''}></label>` : ''}
    ${table}
    ${op.kind ? `<p class="elim-formula"><bdi dir="ltr" data-formula>${esc(notation(op))}</bdi></p>` : ''}
    ${selected && manualTable ? `<p>${t('הזינו את הערכים החדשים בשורות שבחרתם.', 'Enter the new values in the rows you selected.')}</p>${manualTable}` : ''}
    ${selected ? `<button type="${submit ? 'submit' : 'button'}" data-apply-row class="btn">${manualTable ? t('בדיקת הפעולה','Check operation') : t('ביצוע הפעולה','Apply operation')}</button>` : ''}`;
}
