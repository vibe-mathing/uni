import { L, esc } from '../../assets/js/shell.js';
import { checkBasicSolutions } from './gaussian.js';

const text = (he, en) => L({ he, en });
const axes = ['x₁', 'x₂', 'x₃', 'x₄'];
const vectors = [
  ['point', 'פתרון פרטי', 'Particular solution'],
  ['first', 'פתרון יסודי ראשון', 'First basic solution'],
  ['second', 'פתרון יסודי שני', 'Second basic solution'],
];
const symbols = [
  ['−', 'מינוס', 'Minus'], ['/', 'קו שבר', 'Fraction slash'], ['.', 'נקודה עשרונית', 'Decimal point'],
];
const keyOf = (part, index) => part + 'X' + (index + 1);
const entries = (values, part) => axes.map((_, i) => values[keyOf(part, i)] ?? '');

export function columnVector(values) {
  const rows = values.map(value => `<mtr><mtd><mtext>${esc(value)}</mtext></mtd></mtr>`).join('');
  return `<math dir="ltr"><mrow><mo>(</mo><mtable>${rows}</mtable><mo>)</mo></mrow></math>`;
}

export function basicAnswer(values) {
  const groups = vectors.map(([part, he, en]) => {
    const title = text(he, en);
    const fields = axes.map((axis, i) => {
      const key = keyOf(part, i);
      return `<label>${axis}<input type="text" id="basic-${key}" data-key="${key}" data-axis="${axis}"
        dir="ltr" inputmode="decimal" autocomplete="off" spellcheck="false"
        enterkeyhint="${part === 'second' && i === 3 ? 'done' : 'next'}" aria-label="${title} · ${axis}"
        aria-describedby="basic-error-${part}" value="${esc(values[key])}"></label>`;
    }).join('');
    const keys = symbols.map(([symbol, heLabel, enLabel]) =>
      `<button type="button" class="btn-ghost" data-parameter-symbol="${symbol}" aria-controls="basic-${keyOf(part, 0)}"
        aria-label="${title} · ${text(heLabel, enLabel)}">${symbol}</button>`).join('');
    return `<fieldset class="basic-vector" data-basic-part="${part}" tabindex="-1" aria-describedby="basic-error-${part}"><legend>${title}</legend>
      <div class="elim-vector" dir="ltr">${fields}</div>
      <p class="elim-feedback" id="basic-error-${part}" data-param-error></p>
      <div class="basic-keys">
        <span>${text('מקשים עבור', 'Keys for')} <bdi dir="ltr" data-keypad-axis>${axes[0]}</bdi></span>
        <div dir="ltr" role="group" aria-label="${title} · ${text('מקשי הזנה', 'Input keys')}">${keys}</div>
      </div></fieldset>`;
  }).join('');
  return `<h3>${text('פתרון פרטי ופתרונות יסודיים', 'Particular and basic solutions')}</h3>
    <p>${text('הזינו שלושה וקטורים ב־ℝ⁴. הראשון הוא פתרון פרטי של המערכת, והשניים האחרים הם פתרונות יסודיים של המערכת ההומוגנית, אחד לכל משתנה חופשי. אפשר להזין את הפתרונות היסודיים בכל סדר.',
      'Enter three vectors in ℝ⁴. The first is a particular solution of the system. The other two are basic solutions of the homogeneous system, one for each free variable, in either order.')}</p>
    <div class="basic-vectors">${groups}</div><button type="submit" class="btn">${text('בדיקת הפתרונות', 'Check solutions')}</button>`;
}

export function checkBasicAnswer(matrix, values) {
  const [point, first, second] = vectors.map(([part]) => entries(values, part));
  const error = checkBasicSolutions(matrix, point, first, second);
  if (!error) return null;
  const index = error.index ?? 0;
  const advice = {
    number: text(`הזינו ב־${axes[index]} מספר שלם, שבר או מספר עשרוני.`, `Enter an integer, fraction or decimal for ${axes[index]}.`),
    point: text('הציבו את הפתרון הפרטי במערכת ובדקו את אגף ימין בכל שורה.', 'Substitute the particular solution and check the right-hand side of every row.'),
    homogeneous: text('הציבו את הווקטור במערכת ההומוגנית ובדקו שמתקבל אפס בכל שורה.', 'Substitute this vector into the homogeneous system and check that every row gives zero.'),
    basic: text('בפתרון יסודי משתנה חופשי אחד מקבל 1 וכל שאר המשתנים החופשיים מקבלים 0.', 'In a basic solution, one free variable equals 1 and every other free variable equals 0.'),
    duplicate: text('כבר הזנתם את הפתרון הזה. הזינו את הפתרון היסודי המתאים למשתנה החופשי השני.', 'You already entered this solution. Enter the basic solution for the other free variable.'),
  };
  const target = error.index === undefined ? `[data-basic-part="${error.part}"]` : `[data-key="${keyOf(error.part, index)}"]`;
  return { target, message: advice[error.code] };
}

export function basicResult(values) {
  const [p, v, w] = vectors.map(([part]) => columnVector(entries(values, part)));
  return `<p class="elim-set" dir="ltr">S = { ${p} + t·${v} + u·${w} | t, u ∈ ℝ }</p>`;
}
