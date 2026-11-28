import { L, esc } from '../../assets/js/shell.js';
import { checkParameterCase, parameterValues } from './parameter.js';

const text = (he, en) => L({ he, en });
const outcomes = [
  ['one', 'פתרון יחיד', 'One solution'],
  ['none', 'אין פתרון', 'No solution'],
  ['infinite', 'אינסוף פתרונות', 'Infinitely many solutions'],
];
const modes = [
  ['', 'בחרו תנאי…', 'Choose a condition…'],
  ['only', 'רק לערכים הבאים', 'Only the listed values'],
  ['except', 'לכל הערכים חוץ מהבאים', 'All except the listed values'],
  ['all', 'לכל ערך ממשי', 'Every real value'],
  ['never', 'לאף ערך', 'No values'],
];
const needsValues = mode => mode === 'only' || mode === 'except';
const symbolKeys = [
  ['−', 'הוספת סימן מינוס', 'Insert minus sign'],
  ['/', 'הוספת קו שבר', 'Insert fraction slash'],
  [',', 'הפרדה בין ערכים', 'Separate values'],
];

export function parameterAnswer(values) {
  const conditions = outcomes.map(([kind, he, en]) => {
    const title = text(he, en);
    const mode = values[kind + 'Mode'];
    const key = kind + 'Values';
    const label = text('ערכי הפרמטר', 'Parameter values');
    const options = modes.map(([id, heLabel, enLabel]) =>
      `<option value="${id}"${mode === id ? ' selected' : ''}>${text(heLabel, enLabel)}</option>`).join('');
    const keys = symbolKeys.map(([symbol, heLabel, enLabel]) => {
      const action = text(heLabel, enLabel);
      return `<button type="button" class="btn-ghost" data-parameter-symbol="${symbol}"
        aria-controls="param-${key}" aria-label="${title} · ${action}" title="${action}">${symbol}</button>`;
    }).join('');
    return `<fieldset class="param-case"><legend>${title}</legend>
      <select aria-label="${title} · ${text('תנאי על a', 'Condition on a')}" aria-describedby="param-error-${kind}" data-control="${kind}Mode">${options}</select>
      ${needsValues(mode) ? `<label for="param-${key}">${label}</label>
        <div class="param-values" dir="ltr"><input id="param-${key}" data-key="${key}" type="text" dir="ltr"
          inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="${title} · ${label}"
          aria-describedby="param-error-${kind}" value="${esc(values[key])}">${keys}</div>` : ''}
      <p class="elim-feedback" data-param-error id="param-error-${kind}"></p></fieldset>`;
  }).join('');
  return `<h3>${text('מספר הפתרונות לפי הפרמטר', 'Number of solutions by parameter value')}</h3>
    <p>${text('עבור המערכת מעל ℝ, בחרו בכל מקרה את התנאי על <bdi dir="ltr">a ∈ ℝ</bdi>. אם יש כמה ערכים, הפרידו ביניהם בפסיק.', 'For this system over ℝ, choose the condition on a ∈ ℝ for each case. Separate multiple values with a comma.')}</p>
    ${conditions}<button type="submit" class="btn">${text('בדיקת הסיווג', 'Check classification')}</button>`;
}

export function insertParameterSymbol(button) {
  const input = button.ownerDocument.getElementById(button.getAttribute('aria-controls'));
  const symbol = button.dataset.parameterSymbol;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  input.setRangeText(symbol, start, end, 'end');
  input.focus();
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

export function checkParameterAnswer(values) {
  for (const [kind, he, en] of outcomes) {
    const mode = values[kind + 'Mode'];
    const error = checkParameterCase(kind, mode, values[kind + 'Values']);
    if (!error) continue;
    const key = kind + (needsValues(mode) ? 'Values' : 'Mode');
    const title = text(he, en);
    let advice;
    if (error === 'mode') advice = text('בחרו תנאי על הפרמטר.', 'Choose a condition on the parameter.');
    else if (error === 'number') advice = text('הזינו מספר או כמה מספרים מופרדים בפסיק.', 'Enter a number or a comma-separated list of numbers.');
    else if (kind === 'one') advice = text('בדקו מתי יש ציר בכל עמודת נעלם.', 'Check when every variable column has a pivot.');
    else if (kind === 'none') advice = text('בדקו מתי מתקבלת שורת סתירה.', 'Check when a row gives a contradiction.');
    else advice = text('בדקו מתי המערכת עקבית ויש משתנה חופשי.', 'Check when the system is consistent and has a free variable.');
    return { key, message: `${title} · ${advice}` };
  }
  return null;
}

export function parameterResult(values) {
  const rows = outcomes.map(([kind, he, en]) => {
    const mode = values[kind + 'Mode'];
    const numbers = parameterValues(values[kind + 'Values']);
    const condition = numbers.length === 1
      ? `a ${mode === 'only' ? '=' : '≠'} ${numbers[0]}`
      : `a ∈ ${mode === 'except' ? 'ℝ ∖ ' : ''}{ ${numbers.join(', ')} }`;
    return `<li>${text(he, en)} · <bdi dir="ltr">${esc(condition)}</bdi></li>`;
  });
  return `<ul>${rows.join('')}</ul>`;
}
