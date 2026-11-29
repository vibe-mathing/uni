import { L } from '../../assets/js/shell.js';

export const tableKeyHint = () => L({
  he:'רווח עובר לתא הבא. החצים ימינה ושמאלה עוברים בין התאים, גם בקצה השורה.',
  en:'Space moves to the next cell. Left and right arrows move between cells, wrapping at the end of a row.',
});

export function navigateTable(event) {
  const cell = event.target;
  if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (!cell.matches('[data-table-cell], select[data-op-cell]')) return;
  const scope = cell.closest('form, .operations-practice');
  const cells = [...scope.querySelectorAll('[data-table-cell], select[data-op-cell]')];
  const index = cells.indexOf(cell);
  const arrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
  let offset = 1;
  if (arrow) {
    const forward = getComputedStyle(cell.closest('table')).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    offset = event.key === forward ? 1 : -1;
    // Keep the ordinary caret movement while editing inside a numeric entry.
    if (cell.tagName === 'INPUT' && cell.selectionStart === cell.selectionEnd &&
        (offset > 0 ? cell.selectionEnd < cell.value.length : cell.selectionStart > 0)) return;
  } else if (event.key !== ' ' && !(event.key === 'Enter' && cell.tagName === 'INPUT')) return;
  const next = cells[index + offset] || (offset > 0 && scope.querySelector('button.btn, [data-op-action="check"]'));
  if (!next) return;
  event.preventDefault();
  event.stopPropagation();
  next.focus();
  if (next.tagName === 'INPUT') next.select();
}
