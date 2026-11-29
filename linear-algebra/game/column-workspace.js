import { L, esc } from '../../assets/js/shell.js';
import { number, operated } from './gaussian.js';

const t = (he, en) => L({ he, en });
const transpose = matrix => matrix[0].map((_, j) => matrix.map(row => row[j]));
const column = j => 'C' + String(j + 1).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

// A column operation on A is the same row operation on Aᵀ, transposed back.
export function columnMatrix(workspace, steps) {
  const columns = transpose(workspace.matrix).map(col => col.map(number));
  return transpose(steps.reduce(operated, columns));
}
export function reachedColumnGoal(workspace, steps) {
  const matrix = columnMatrix(workspace, steps);
  return workspace.goal.every((row, i) => row.every((v, j) => matrix[i][j] === number(v)));
}
function formula({ kind, target, source, factor }) {
  const targetName = target == null ? '□' : column(target);
  const sourceName = source == null ? '□' : column(source);
  const scalar = factor ? '(' + factor + ')' : 'c';
  if (kind === 'swap') return targetName + ' ↔ ' + sourceName;
  if (kind === 'scale') return targetName + ' → ' + scalar + '·' + targetName;
  return targetName + ' → ' + targetName + ' + ' + scalar + '·' + sourceName;
}
const fresh = kind => ({ kind, target: null, source: null, factor: '' });

export function columnHistory(steps, worked = false) {
  if (!steps.length) return '';
  const list = '<ol>'+steps.map(s => '<li><bdi dir="ltr">'+esc(formula(s))+'</bdi></li>').join('')+'</ol>';
  if (worked) return '<p>'+t('דרך אפשרית בפעולות עמודה','One sequence of column operations')+'</p>'+list;
  return `<details><summary>${t('הפעולות שבוצעו', 'Operations applied')} (${steps.length})</summary>${list}</details>`;
}

export function bindColumnWorkspace(root, workspace, savedSteps, onChange) {
  let steps = savedSteps;
  let op = fresh('');
  const currentMatrix = () => columnMatrix(workspace, steps);
  const validFactor = () => {
    try { return number(op.factor) !== '0' || op.kind !== 'scale'; }
    catch { return false; }
  };
  function draw(focus) {
    const matrix = currentMatrix();
    const kinds = [
      ['swap', t('החלפת עמודות', 'Swap columns')],
      ['scale', t('כפל עמודה בסקלר', 'Scale a column')],
      ['add', t('הוספת כפולה של עמודה', 'Add a multiple of a column')],
    ];
    const needsFactor = op.target != null && op.kind !== 'swap';
    const hasColumns = op.target != null && (op.kind === 'scale' || op.source != null);
    let prompt = t('בחרו פעולת עמודה.', 'Choose a column operation.');
    if (op.kind && op.target == null) prompt = t('בחרו את עמודת היעד בטבלה.', 'Choose the target column in the table.');
    else if (op.kind === 'swap' && op.source == null) prompt = t('בחרו את העמודה השנייה.', 'Choose the second column.');
    else if (op.kind === 'add' && op.source == null) prompt = t('הזינו את הסקלר ואז בחרו את עמודת המקור.', 'Enter the scalar, then choose the source column.');
    else if (hasColumns) prompt = t('בדקו את הפעולה ובצעו אותה.', 'Check the operation and apply it.');
    root.innerHTML = `<fieldset><legend>${t('פעולות עמודה', 'Column operations')}</legend>
      <div class="chips">${kinds.map(([kind, name]) => `<button type="button" class="chip" data-op="${kind}" aria-pressed="${op.kind === kind}">${name}</button>`).join('')}</div>
      <p>${prompt}</p><table class="elim-matrix plain-matrix" dir="ltr"><thead><tr>
        ${matrix[0].map((_, j) => `<th scope="col"><button class="chip" type="button" data-col="${j}" aria-pressed="${op.target === j || op.source === j}" ${op.kind ? '' : 'disabled'}>${column(j)}</button></th>`).join('')}
      </tr></thead><tbody>${matrix.map((row, i) => `<tr${i === workspace.split ? ' class="column-block-start"' : ''}>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      ${needsFactor ? `<label>${t('סקלר', 'Scalar')} c <input data-scalar dir="ltr" autocomplete="off" maxlength="64" value="${esc(op.factor)}"></label>` : ''}
      ${op.kind ? `<bdi dir="ltr" data-formula>${esc(formula(op))}</bdi>` : ''}
      ${hasColumns ? `<button class="btn-ghost" type="button" data-apply>${t('ביצוע הפעולה', 'Apply operation')}</button>` : ''}
      ${steps.length ? `<button class="btn-ghost" type="button" data-undo>${t('ביטול הפעולה האחרונה', 'Undo last operation')}</button>` : ''}
      ${columnHistory(steps)}
      <p data-error aria-live="polite" class="elim-feedback"></p></fieldset>`;
    if (focus) root.querySelector(focus)?.focus();
  }
  function changed(next) {
    steps = next;
    onChange(next);
    op = fresh('');
    draw('[data-op]');
  }
  function factorError() {
    root.querySelector('[data-error]').textContent = op.kind === 'scale'
      ? t('הזינו מספר שונה מאפס לכפל העמודה.', 'Enter a nonzero number to scale the column.')
      : t('הזינו מספר שלם, שבר או מספר עשרוני.', 'Enter an integer, fraction or decimal.');
    root.querySelector('[data-scalar]').focus();
  }
  root.oninput = ({ target }) => {
    if (!target.hasAttribute('data-scalar')) return;
    op.factor = target.value.trim();
    root.querySelector('[data-formula]').textContent = formula(op);
    root.querySelector('[data-error]').textContent = '';
  };
  root.onkeydown = e => {
    if (e.key !== 'Enter' || !e.target.hasAttribute('data-scalar')) return;
    e.preventDefault();
    if (!validFactor()) return factorError();
    const next = root.querySelector('[data-apply]') || root.querySelector(`[data-col]:not([data-col="${op.target}"])`);
    next?.focus();
  };
  root.onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-undo')) return changed(steps.slice(0, -1));
    if (button.dataset.op) {
      op = fresh(button.dataset.op);
      return draw('[data-col]');
    }
    if (button.hasAttribute('data-col')) {
      const j = Number(button.dataset.col);
      if (op.target == null || op.kind === 'scale' || op.source != null) {
        op.target = j;
        op.source = null;
        return draw(op.kind === 'swap' ? `[data-col]:not([data-col="${j}"])` : '[data-scalar]');
      }
      if (op.kind === 'add' && !validFactor()) return factorError();
      if (j === op.target) {
        root.querySelector('[data-error]').textContent = t('בחרו שתי עמודות שונות.', 'Choose two different columns.');
        return;
      }
      op.source = j;
      return draw('[data-apply]');
    }
    if (button.hasAttribute('data-apply')) {
      if (op.kind !== 'swap' && !validFactor()) return factorError();
      changed([...steps, op]);
    }
  };
  draw();
}
