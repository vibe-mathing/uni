import { esc } from '../assets/js/shell.js';

export function matrixGivens(matrices) {
  return Object.entries(matrices || {}).map(([name, rows]) => `<div class="calc-given" dir="ltr"><b>${esc(name)} =</b>
    <table aria-label="${esc(name)}"><tbody>${rows.map(row => `<tr>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
}
