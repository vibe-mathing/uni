import { L, esc } from '../../assets/js/shell.js';
import { checkUniqueSolution, checkParameterExpressions } from './parameter-expressions.js';
import { checkGeneralElement } from './general-element.js';
import { generalElementInput, generalElementMessage, generalElementResult } from './general-element-view.js';
import { columnVector } from './basic-answer.js';

const text = (he, en) => L({ he, en });
const axes = ['x₁', 'x₂', 'x₃'];
const sections = [
  { part: 'unique', variable: 'a', title: { he: 'הפתרון היחיד', en: 'Unique solution' }, when: 'a ∈ ℝ ∖ {−1, 1}' },
  { part: 'family', variable: 't', title: { he: 'קבוצת הפתרונות', en: 'Solution set' }, when: 'a = 1' },
];
const keyOf = (part, i) => part + 'X' + (i + 1);
const fixedParameter = { a: '1' };
const familyMatrix = [['1','1','1','1'], ['0','1','2','1'], ['0','0','0','0']];
function coordinateFamily(values) {
  if (values.familyMode) return values.familyMode === 'coordinates';
  return axes.some((_, i) => Boolean(values[keyOf('family', i)]));
}
function familySelector(coordinates) {
  return `<label>${text('אופן הזנת קבוצת הפתרונות', 'How to enter the solution set')}
    <select data-control="familyMode">
      <option value="element"${coordinates ? '' : ' selected'}>${text('ביטוי לאיבר כללי', 'General element in one expression')}</option>
      <option value="coordinates"${coordinates ? ' selected' : ''}>${text('קואורדינטה אחר קואורדינטה', 'One coordinate at a time')}</option>
    </select></label>`;
}
const symbols = [
  ['+', 'חיבור', 'Add'], ['−', 'חיסור', 'Subtract'], ['·', 'כפל', 'Multiply'],
  ['/', 'קו שבר', 'Fraction slash'], ['(', 'סוגר פותח', 'Open parenthesis'],
  [')', 'סוגר סוגר', 'Close parenthesis'], ['^', 'חזקה', 'Power'],
];

export function solutionForm(values) {
  const fields = sections.map(({ part, variable, title, when }) => {
    const name = L(title);
    const isFamily = part === 'family';
    const selector = isFamily ? familySelector(coordinateFamily(values)) : '';
    const legend = `<legend>${name} · <bdi dir="ltr">${when}</bdi></legend>`;
    if (isFamily && !coordinateFamily(values)) {
      return `<fieldset class="param-case expression-case">${legend}${selector}
        ${generalElementInput('familyElement', values.familyElement ?? '', axes.length)}</fieldset>`;
    }
    const instructions = part === 'unique'
      ? text('כתבו את שלוש הקואורדינטות של הפתרון ב־ℝ³ כביטויים ב־a.', 'Write the three coordinates of the solution in ℝ³ as expressions in a.')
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
    return `<fieldset class="param-case expression-case">${legend}${selector}
      <p>${instructions}</p>${coordinates}
      <div class="expression-target">${text('מקשים עבור', 'Keys for')} <bdi dir="ltr" data-keypad-axis>${axes[0]}</bdi></div>
      <div class="expression-keys" dir="ltr" role="group" aria-label="${name} · ${text('מקשי ביטויים', 'Expression keys')}">${keys}</div>
    </fieldset>`;
  }).join('');
  return fields + `<button type="submit" class="btn">${text('בדיקת הפתרונות', 'Check solutions')}</button>`;
}

export function focusSolutionInput(input) {
  if (!input.matches('input[data-axis]')) return;
  const group = input.closest('fieldset');
  group.querySelector('[data-keypad-axis]').textContent = input.dataset.axis;
  for (const key of group.querySelectorAll('[data-parameter-symbol]')) key.setAttribute('aria-controls', input.id);
}

export function advanceSolutionInput(event) {
  if (event.key !== 'Enter' || event.isComposing || !event.target.matches('input[data-axis]')) return;
  const inputs = Array.from(event.target.form.querySelectorAll('input[data-axis], [data-key="familyElement"]'));
  const next = inputs[inputs.indexOf(event.target) + 1];
  if (next) {
    event.preventDefault();
    next.focus();
  }
}

export function checkSolutionAnswer(values) {
  const [unique, family] = sections.map(({ part }) => axes.map((_, i) => values[keyOf(part, i)] ?? ''));
  const coordinates = coordinateFamily(values);
  const error = coordinates ? checkParameterExpressions(unique, family) : checkUniqueSolution(unique);
  if (!error && !coordinates) {
    const code = checkGeneralElement(familyMatrix, values.familyElement, fixedParameter);
    return code ? { key: 'familyElement', message: generalElementMessage(code) } : null;
  }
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
    const heading = `<h3>${L(title)} · <bdi dir="ltr">${when}</bdi></h3>`;
    if (part === 'family' && !coordinateFamily(values)) {
      return heading + generalElementResult(values.familyElement, fixedParameter);
    }
    const column = columnVector(axes.map((_, i) => values[keyOf(part, i)]));
    const math = part === 'unique' ? `x = ${column}` : `S = { ${column} | t ∈ ℝ }`;
    return heading + `<p class="elim-set" dir="ltr">${math}</p>`;
  }).join('');
}
