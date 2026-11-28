import { L, esc } from '../../assets/js/shell.js';
import { rowScalar, replayReduction, reductionDone } from './workbook-reduction.js';
import { rowName, notation, freshOperation, rowOperationForm } from './row-operation-form.js';

const t = (he,en) => L({he,en});
const messages = {
  number:['הזינו סקלר כמספר שלם, שבר או מספר עשרוני.','Enter a scalar as an integer, fraction or decimal.'],
  distinct:['בחרו שתי שורות שונות.','Choose two distinct rows.'],
  zero:['כדי לכפול שורה, בחרו סקלר שונה מאפס בשדה הנתון.','To scale a row, choose a scalar that is nonzero in this field.'],
  denominator:['למכנה הזה אין הופכי בשדה הנתון.','This denominator has no inverse in the given field.'],
  algorithm:['בדקו את עמודת הציר הנוכחית. בחרו ציר, נרמלו אותו ל־1 ואז אפסו בעזרתו את שאר העמודה.',
    'Check the current pivot column. Choose a pivot, normalize it to 1, then use it to clear the other entries.'],
};
function table(matrix, op) {
  return `<table class="elim-matrix plain-matrix" dir="ltr"><tbody>${matrix.map((row,i) => {
    const pick = Boolean(op?.kind);
    const role = i === op?.target ? 'target' : i === op?.source ? 'source' : '';
    const header = pick ? `<button class="chip" type="button" data-row="${i}" aria-pressed="${Boolean(role)}">${rowName(i)}</button>` : rowName(i);
    return `<tr${pick ? ` data-pick="${i}" data-role="${role}"` : ''}><th scope="row">${header}</th>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table>`;
}

function content(config, state, readonly) {
  const history = [];
  const steps = state.steps || [], op = state.op || freshOperation();
  const matrix = replayReduction(config,steps,(_,before) => {
    const col = config.columnOf?.(before);
    const label = col ? t('עמודה ','Column ') + col + ' · ' : '';
    history.push(`<li>${label}<bdi dir="ltr">${esc(notation(steps[history.length]))}</bdi></li>`);
  });
  const log = history.length ? `<details class="outline"><summary>${t('פעולות שביצעתם','Your row operations')} (${history.length})</summary><ol>${history.join('')}</ol></details>` : '';
  if (readonly) return table(matrix) + log;
  const field = config.modulus ? 'ℤ' + String(config.modulus).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]) : 'ℝ';
  const col = config.columnOf?.(matrix);
  return `<p>${t('שדה','Field')} <bdi>${field}</bdi>${col ? ' · '+t('עמודת ציר נוכחית ','Current pivot column ')+col : ''}</p>
    ${config.target ? `<p>${t('מטריצת היעד','Target matrix')}</p>${table(config.target)}` : ''}
    ${rowOperationForm(op,table(matrix,op),'',false)}
    ${steps.length ? `<button class="btn-ghost" type="button" data-undo>${t('ביטול הפעולה האחרונה','Undo last operation')}</button>` : ''}
    <p role="status" class="elim-feedback">${reductionDone(config,steps) ? t('הגעתם למטריצה המבוקשת. אפשר לבדוק את התשובה.','You have reached the requested matrix. You can now check your answer.') : ''}</p>${log}`;
}

export function reductionBlock(id, label, config, saved, readonly) {
  return `<fieldset class="wb-reduction" tabindex="-1" data-reduction="${id}"><legend>${esc(label)}</legend><div data-row-editor>${content(config,saved || {},readonly)}</div></fieldset>`;
}

export function bindReduction(fieldset, config, saved, persist) {
  const state = saved || {steps:[],op:freshOperation()};
  const root = fieldset.querySelector('[data-row-editor]');
  const error = (code, field) => {
    root.querySelector('[role=status]').textContent = t(...(messages[code] || messages.number));
    field?.focus();
  };
  const render = selector => {
    persist(state);
    root.innerHTML = content(config,state,false);
    if (selector) root.querySelector(selector)?.focus({preventScroll:true});
  };
  const factor = () => root.querySelector('[data-control="factor"]');
  root.oninput = ({target}) => {
    if (target !== factor()) return;
    state.op.factor = target.value;
    root.querySelector('[data-formula]').textContent = notation(state.op);
    root.querySelector('[role=status]').textContent = '';
    persist(state);
  };
  root.onkeydown = e => {
    if (e.key !== 'Enter' || e.target !== factor()) return;
    e.preventDefault();
    if (state.op.kind === 'scale' || state.op.source != null) root.querySelector('[data-apply-row]')?.click();
    else {
      try { rowScalar(state.op.factor,config.modulus); }
      catch (err) { return error(err.message,factor()); }
      root.querySelector(`[data-row]:not([data-row="${state.op.target}"])`)?.focus();
    }
  };
  root.onclick = ({target}) => {
    const kind = target.closest('[data-kind]')?.dataset.kind;
    const pick = target.closest('[data-pick]')?.dataset.pick;
    const op = state.op;
    if (kind) {
      state.op = {...freshOperation(),kind};
      render('[data-row]');
    } else if (pick !== undefined) {
      const r = Number(pick);
      if (op.target == null || op.kind === 'scale' || op.source != null) {
        op.target = r; op.source = null;
        render(op.kind === 'swap' ? `[data-row]:not([data-row="${r}"])` : '[data-control="factor"]');
      } else {
        if (r === op.target) return error('distinct');
        if (op.kind === 'add') {
          try { rowScalar(op.factor,config.modulus); } catch (err) { return error(err.message,factor()); }
        }
        op.source = r;
        render('[data-apply-row]');
      }
    } else if (target.closest('[data-apply-row]')) {
      const steps = [...state.steps,{...op}];
      try { replayReduction(config,steps); } catch (err) { return error(err.message,factor()); }
      state.steps = steps;
      state.op = freshOperation();
      render('[data-kind]');
    } else if (target.closest('[data-undo]')) {
      state.op = state.steps.pop();
      render(`[data-kind="${state.op.kind}"]`);
    }
  };
}
