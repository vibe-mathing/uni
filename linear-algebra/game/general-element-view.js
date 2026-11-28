import { L, esc } from '../../assets/js/shell.js';
import { parseGeneralElement } from './general-element.js';
import { columnVector } from './basic-answer.js';

const t = (he, en) => L({he, en});
const messages = {
  syntax: ['כתבו n-ייה בסוגריים עם פסיקים, או סכום של n-יות כפולות בסקלרים.', 'Use a tuple with comma-separated coordinates, or a sum of scalar multiples of tuples.'],
  dimension: ['בדקו שמספר הרכיבים בכל וקטור שווה למספר הנעלמים במערכת.', 'Each vector needs one coordinate per unknown.'],
  affine: ['השתמשו בביטויים לינאריים בפרמטרים עם איבר קבוע.', 'Use affine expressions in your parameters.'],
  denominator: ['המכנה צריך להיות מספר קבוע ושונה מאפס.', 'Use a nonzero constant denominator.'],
  point: ['הציבו אפס בכל הפרמטרים ובדקו שהנקודה המתקבלת מקיימת את המערכת.', 'Set all parameters to zero and check that the resulting point satisfies the system.'],
  homogeneous: ['בדקו שהאיבר מקיים את המשוואות לכל ערך של הפרמטרים.', 'Check that the expression satisfies the equations for every parameter value.'],
  span: ['הביטוי מתאר רק חלק מקבוצת הפתרונות. בדקו אילו כיוונים חסרים.', 'This describes only part of the solution set. Check which directions are missing.'],
};
export const generalElementMessage = code => t(...(messages[code] || messages.syntax));

export function generalElementInput(key, value, dimension) {
  return `<label class="general-element">${t('איבר כללי של קבוצת הפתרונות', 'General element of the solution set')}
    <textarea dir="ltr" data-key="${esc(key)}" rows="2" maxlength="480" autocomplete="off" spellcheck="false">${esc(value || '')}</textarea></label>
    <p>${t(`כתבו איבר בעל ${dimension} רכיבים, כווקטור אחד או כסכום של וקטורים. אפשר לבחור שמות לפרמטרים הממשיים.`,
      `Write an element with ${dimension} coordinates as one tuple or a sum of vectors. You may choose your own real parameter names.`)}</p>`;
}

export function generalElementResult(source, constants = {}) {
  const { point, directions } = parseGeneralElement(source, constants);
  const terms = directions.map(({name, vector}) => ` + ${esc(name)}·${columnVector(vector)}`).join('');
  const domain = directions.length ? ` | ${directions.map(d => esc(d.name)).join(', ')} ∈ ℝ` : '';
  return `<p class="elim-set" dir="ltr">S = { ${columnVector(point)}${terms}${domain} }</p>`;
}
