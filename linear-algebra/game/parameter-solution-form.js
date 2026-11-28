import { L, esc } from '../../assets/js/shell.js';
import { checkParameterExpressions } from './parameter-expressions.js';

const text = (he, en) => L({ he, en });
const axes = ['x₁', 'x₂', 'x₃'];
const sections = [
  { part: 'unique', variable: 'a', title: { he: 'הפתרון היחיד', en: 'Unique solution' }, when: 'a ≠ ±1' },
  { part: 'family', variable: 't', title: { he: 'קבוצת הפתרונות', en: 'Solution set' }, when: 'a = 1' },
];
const keyOf = (part, i) => part + 'X' + (i + 1);
const symbols = [
  ['+', 'חיבור', 'Add'], ['−', 'חיסור', 'Subtract'], ['·', 'כפל', 'Multiply'],
  ['/', 'קו שבר', 'Fraction slash'], ['(', 'סוגר פותח', 'Open parenthesis'],
  [')', 'סוגר סוגר', 'Close parenthesis'], ['^', 'חזקה', 'Power'],
];

export function solutionForm(values) {
  const fields = sections.map(({ part, variable, title, when }) => {
    const name = L(title);
    const instructions = part === 'unique'
      ? text('כתבו כל קואורדינטה כביטוי ב־a.', 'Write each coordinate as an expression in a.')
      : text('תארו את כל הפתרונות בעזרת פרמטר חופשי <bdi dir="ltr">t ∈ ℝ</bdi>. כתבו כל קואורדינטה בצורה <bdi dir="ltr">mt + b</bdi> עם מקדמים קבועים.',
          'Describe the whole solution set using a free parameter t ∈ ℝ. Write each coordinate in the form mt + b with constant coefficients.');
    const coordinates = axes.map((axis, i) => {
      const key = keyOf(part, i), id = 'param-' + key;
      return `<div data-expression-field>
        <label for="${id}" dir="ltr">${axis} =</label>
        <input type="text" id="${id}" dir="ltr" data-key="${key}" data-axis="${axis}" inputmode="decimal"
          autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="${part === 'family' && i === 2 ? 'done' : 'next'}"
          aria-label="${name} · ${axis}" aria-describedby="${id}-error" value="${esc(values[key])}">
        <p class="elim-feedback" data-param-error id="${id}-error"></p>
      </div>`;
    }).join('');
    const keys = [[variable, variable, variable], ...symbols].map(([symbol, he, en]) =>
      `<button type="button" class="btn-ghost" data-parameter-symbol="${symbol}"
        aria-controls="param-${keyOf(part, 0)}" aria-label="${name} · ${text(he, en)}">${symbol}</button>`).join('');
    return `<fieldset class="param-case expression-case"><legend>${name} · <bdi dir="ltr">${when}</bdi></legend>
      <p>${instructions}</p>${coordinates}
      <div class="expression-target">${text('מקשים עבור', 'Keys for')} <bdi dir="ltr" data-keypad-axis>${axes[0]}</bdi></div>
      <div class="expression-keys" dir="ltr" role="group" aria-label="${name} · ${text('מקשי ביטויים', 'Expression keys')}">${keys}</div>
    </fieldset>`;
  }).join('');
  return fields + `<button type="submit" class="btn">${text('בדיקת הפתרונות', 'Check solutions')}</button>`;
}

export function focusSolutionInput(input) {
  if (!input.matches('[data-expression-field] input')) return;
  const group = input.closest('fieldset');
  group.querySelector('[data-keypad-axis]').textContent = input.dataset.axis;
  for (const key of group.querySelectorAll('[data-parameter-symbol]')) key.setAttribute('aria-controls', input.id);
}

export function advanceSolutionInput(event) {
  if (event.key !== 'Enter' || event.isComposing || !event.target.matches('[data-expression-field] input')) return;
  const inputs = Array.from(event.target.form.querySelectorAll('[data-expression-field] input'));
  const next = inputs[inputs.indexOf(event.target) + 1];
  if (next) {
    event.preventDefault();
    next.focus();
  }
}

export function checkSolutionAnswer(values) {
  const [unique, family] = sections.map(({ part }) => axes.map((_, i) => values[keyOf(part, i)] ?? ''));
  const error = checkParameterExpressions(unique, family);
  if (!error) return null;
  const { part, index, code } = error;
  const variable = part === 'unique' ? 'a' : 't';
  const advice = {
    blank: text('הזינו ביטוי לקואורדינטה הזאת.', 'Enter an expression for this coordinate.'),
    syntax: text(`בדקו את הסוגריים, את סימני הפעולות ואת השימוש במשתנה ${variable}.`,
      `Check the parentheses, operators and use of the variable ${variable}.`),
    complexity: text('נסו לכתוב את הביטוי בצורה פשוטה יותר.', 'Try writing the expression in a simpler form.'),
    domain: part === 'unique'
      ? text('הביטוי חייב להיות מוגדר לכל ערך של a במקרה של פתרון יחיד.', 'The expression must be defined for every a in the unique-solution case.')
      : text('הביטוי חייב להיות מוגדר לכל t ממשי.', 'The expression must be defined for every real t.'),
    coordinate: part === 'unique'
      ? text('בדקו את הקואורדינטה בעזרת המטריצה המדורגת.', 'Check this coordinate against the echelon matrix.')
      : text('הציבו את שלוש הקואורדינטות ובדקו שהמשוואות מתקיימות לכל t.', 'Substitute the three coordinates and check that the equations hold for every t.'),
    line: text('כתבו קואורדינטות מהצורה mt + b כך ששינוי t ייתן את כל הישר.', 'Use coordinates of the form mt + b so that varying t gives the entire line.'),
  };
  return { key: keyOf(part, index), message: advice[code] };
}

export function solutionResult(values) {
  return sections.map(({ part, title, when }) => {
    const tuple = '(' + axes.map((_, i) => esc(values[keyOf(part, i)])).join(', ') + ')';
    const math = part === 'unique' ? `(x₁, x₂, x₃) = ${tuple}` : `S = { ${tuple} | t ∈ ℝ }`;
    return `<h3>${L(title)} · <bdi dir="ltr">${when}</bdi></h3><p class="elim-set" dir="ltr">${math}</p>`;
  }).join('');
}
