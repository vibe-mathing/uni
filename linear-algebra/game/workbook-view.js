import { L, esc, md } from '../../assets/js/shell.js';
import { checkAnswer, answerShape } from './workbook.js';
import { matrixGivens } from '../matrix-givens.js';
import { bindColumnWorkspace, columnHistory, reachedColumnGoal } from './column-workspace.js';
import { reductionBlock, bindReduction } from './workbook-reduction-view.js';

const t = (he,en) => L({he,en});
const key = q => 'uni.la.workbook.' + (q.progressId || q.id) + '.v1';
function read(q) {
  try {
    const s = JSON.parse(localStorage.getItem(key(q)));
    if (s && Number.isInteger(s.step) && s.step >= 0 && s.step <= q.steps.length && s.values && typeof s.values === 'object') return s;
  } catch { /* Storage can be disabled. */ }
  return {step:0, values:{}};
}
const rowLabel = i => t('שורה ','Row ') + (i+1);
const colLabel = j => t('עמודה ','Column ') + (j+1);
function complexPlane(answer, cellId, values, readonly) {
  const points = answer.plane.map(({coordinates}, k) => {
    const id = cellId(k), selected = values[id] === 'true';
    if (readonly && !selected) return '';
    const angle = k * Math.PI / 3;
    const pos = `left:${50 + 35 * Math.cos(angle)}%;top:${50 - 35 * Math.sin(angle)}%`;
    return readonly ? `<span class="plot-point" style="${pos}">●</span>`
      : `<label class="plot-point" style="${pos}" title="${esc(coordinates)}"><input type="checkbox" data-cell="${id}" aria-label="${esc(coordinates)}"${selected ? ' checked' : ''}><span></span></label>`;
  });
  return `<fieldset class="root-plot"><legend>${md(L(answer.label))}</legend>
    <div class="complex-plane" dir="ltr"><span class="plot-circle"></span><span class="axis-real">Re</span><span class="axis-imag">Im</span><span class="plot-origin">0</span>${points.join('')}</div>
    ${readonly ? `<p dir="ltr">${answer.plane.filter((_,i) => values[cellId(i)] === 'true').map(p => esc(p.coordinates)).join(' · ')}</p>` : ''}</fieldset>`;
}
export function workbookProgress(q) {
  const state = read(q);
  return state.step === q.steps.length ? t('הושלם','Completed') :
    state.step || Object.keys(state.values).length || Object.values(state.columnSteps || {}).some(steps => steps.length)
      ? t('בתהליך','In progress') : '';
}
export function workbookLink(q) {
  const progress = workbookProgress(q);
  return `<a class="btn-ghost" href="#/play/${esc(q.id)}">${esc(L(q.source))} · ${esc(L(q.title))}${progress ? ' · '+progress : ''}</a>`;
}
export function workbookPage(q) {
  const back = q.sheet ? `#/sheet/${q.sheet}?part=${encodeURIComponent(q.part)}`
    : `#/lesson/${q.lesson}${q.section ? '?section=' + encodeURIComponent(q.section) : ''}`;
  return `<section class="hero"><div class="wrap"><p class="crumbs"><a href="#/play">${t('תרגול','Practice')}</a> · <a href="${back}">${esc(L(q.source))}</a></p>
    <h1>${esc(L(q.title))}</h1>${q.context ? `<p class="lede">${md(L(q.context))}</p>` : ''}<div class="calc-givens">${matrixGivens(q.matrices)}</div></div></section>
    <section class="section elim"><div class="wrap" id="workbook-root"></div></section>`;
}
export function bindWorkbook(root, q) {
  const state = read(q);
  const save = () => { try { localStorage.setItem(key(q),JSON.stringify(state)); } catch { /* Still playable. */ } };
  const cellId = (s, a, k) => `${s}-${a}-${k}`;
  function block(s, a, readonly) {
    const answer = q.steps[s].answers[a];
    const label = typeof answer.label === 'object' ? L(answer.label) : answer.label;
    const id = cellId(s,a,0), value = state.values[id] ?? '';
    if (answer.reduction) {
      if (readonly && !value) return ''; // Completed before the row workspace was introduced.
      return reductionBlock(id,label,answer.reduction,value,readonly);
    }
    if (answer.longText) return readonly ? `<p>${md(label)} · <bdi dir="ltr">${esc(value)}</bdi></p>` :
      `<label class="general-element">${md(label)}<textarea dir="ltr" rows="2" maxlength="480" autocomplete="off" spellcheck="false" data-cell="${id}">${esc(value)}</textarea></label>`;
    if (answer.options) {
      if (readonly) return `<p>${md(label)} · ${md(L(answer.options.find(o => o.value === value)?.label))}</p>`;
      return `<fieldset class="calc-options"><legend>${md(label)}</legend>${answer.options.map(o =>
        `<label><input type="radio" name="option-${id}" data-cell="${id}" value="${esc(o.value)}"${o.value === value ? ' checked' : ''}><span>${md(L(o.label))}</span></label>`).join('')}</fieldset>`;
    }
    if (answer.equationRow) {
      if (readonly) return `<p>${md(label)} · <bdi dir="ltr">${esc(value)}</bdi></p>`;
      return `<label class="calc-equation">${md(label)} <input data-cell="${id}" dir="ltr" maxlength="120" autocomplete="off" spellcheck="false" value="${esc(value)}"></label>`;
    }
    if (answer.plane) return complexPlane(answer, k => cellId(s,a,k), state.values, readonly);
    if ('choice' in answer) {
      const id = cellId(s,a,0), value = state.values[id];
      const yes = t('כן','Yes'), no = t('לא','No');
      if (readonly) return `<p><bdi>${esc(L(answer.label))}</bdi> · ${value === 'true' ? yes : no}</p>`;
      return `<label class="calc-choice"><bdi>${esc(L(answer.label))}</bdi><select data-cell="${id}">
        <option value="">${t('בחרו…','Choose…')}</option>${[[true,yes],[false,no]].map(([v,label]) =>
        `<option value="${v}"${value === String(v) ? ' selected' : ''}>${label}</option>`).join('')}</select></label>`;
    }
    const [height,width] = answerShape(answer);
    const rowHead = Boolean(answer.rows);
    return `<fieldset class="calc-answer${answer.check ? ' calc-expression' : ''}"><legend dir="auto">${md(label)}</legend><table dir="ltr">
      ${answer.columns ? `<thead><tr>${rowHead ? '<td></td>':''}${answer.columns.map(c => `<th scope="col">${esc(typeof c === 'object' ? L(c) : c)}</th>`).join('')}</tr></thead>` : ''}
      <tbody>${Array.from({length:height},(_,i)=>`<tr>${rowHead ? `<th scope="row">${esc(typeof answer.rows[i] === 'object' ? L(answer.rows[i]) : answer.rows[i])}</th>` : ''}
        ${Array.from({length:width},(_,j)=>{
          const id = cellId(s,a,i*width+j), val = state.values[id] ?? '';
          const col = answer.columns?.[j], row = answer.rows?.[i];
          const cellLabel = [label, row === undefined ? rowLabel(i) : typeof row === 'object' ? L(row) : row, col === undefined ? colLabel(j) : typeof col === 'object' ? L(col) : col].join(' · ');
          return `<td>${readonly ? esc(val) : `<input data-cell="${id}" aria-label="${esc(cellLabel)}" dir="ltr" maxlength="64" autocomplete="off" spellcheck="false" value="${esc(val)}">`}</td>`;
        }).join('')}</tr>`).join('')}</tbody></table></fieldset>`;
  }
  function stage(s, readonly) {
    const item = q.steps[s];
    return `<p>${md(L(item.prompt))}</p><div class="calc-givens">${matrixGivens(item.matrices)}</div>
      ${item.columnWorkspace && !readonly ? '<div data-column-workspace></div>' : ''}
      ${readonly ? columnHistory(state.columnSteps?.[s] || []) : ''}
      ${item.answers.map((_,a)=> block(s,a,readonly)).join('')}`;
  }
  function draw(focus) {
    const s = state.step;
    const history = s ? `<details class="outline"><summary>${t('התשובות שנבדקו','Checked answers')} (${s})</summary>${q.steps.slice(0,s).map((_,i)=>stage(i,true)).join('')}</details>` : '';
    root.innerHTML = s === q.steps.length
      ? `<h2 tabindex="-1">✓ ${t('התרגיל הושלם','Exercise completed')}</h2>${history}<a class="btn-ghost" href="#/play">${t('חזרה לתרגול','Back to practice')}</a>`
      : `<form novalidate><h2 tabindex="-1">${t('שלב','Step')} ${s+1}/${q.steps.length}</h2>${stage(s,false)}
        <button class="btn">${t('בדיקת התשובה','Check answer')}</button><p role="status" data-workbook-status class="elim-feedback"></p></form>${history}`;
    const columnRoot = root.querySelector('[data-column-workspace]');
    if (columnRoot) bindColumnWorkspace(columnRoot, q.steps[s].columnWorkspace, state.columnSteps?.[s] || [], steps => {
      state.columnSteps ??= {};
      state.columnSteps[s] = steps;
      root.querySelector('[data-workbook-status]').textContent = '';
      save();
    });
    q.steps[s]?.answers.forEach((answer,a) => {
      if (!answer.reduction) return;
      const id = cellId(s,a,0);
      const field = root.querySelector(`[data-reduction="${id}"]`);
      bindReduction(field, answer.reduction, state.values[id], draft => {
        state.values[id] = draft; save();
        field.removeAttribute('aria-invalid');
        root.querySelector('[data-workbook-status]').textContent = '';
      });
    });
    if (focus) root.querySelector('h2').focus();
  }
  function record({target}) {
    if (!target.hasAttribute('data-cell')) return;
    state.values[target.dataset.cell] = target.type === 'checkbox' ? String(target.checked) : target.value;
    if (target.type === 'radio') {
      target.closest('fieldset').querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    } else target.removeAttribute('aria-invalid');
    root.querySelector('[data-workbook-status]').textContent = '';
    save();
  }
  root.oninput = record;
  root.onchange = record;
  root.onsubmit = e => {
    e.preventDefault();
    const s = state.step;
    const workspace = q.steps[s].columnWorkspace;
    if (workspace && !reachedColumnGoal(workspace, state.columnSteps?.[s] || [])) {
      root.querySelector('[role="status"]').textContent = workspace.split
        ? t('המשיכו בפעולות העמודה עד שהחלק העליון יהיה מטריצת היחידה.', 'Continue the column operations until the top block is the identity.')
        : t('המשיכו בפעולות עד שבלוק היחידה יופיע משמאל וכל שאר האיברים יהיו אפס.', 'Continue until the identity block is on the left and all other entries are zero.');
      return;
    }
    for (const [a,answer] of q.steps[s].answers.entries()) {
      const inputs = [...root.querySelectorAll(`[data-cell^="${s}-${a}-"]`)];
      const id = cellId(s,a,0);
      const values = answer.reduction ? [state.values[id]?.steps || []] : inputs.filter(input => input.type !== 'radio' || input.checked)
        .map(input => input.type === 'checkbox' ? String(input.checked) : input.value);
      const error = checkAnswer(answer,values);
      if (error) {
        const msg = {
          number:t('הזינו מספר שלם, שבר או מספר עשרוני.', 'Enter an integer, a fraction or a decimal.'),
          value:t('בדקו שוב את הערך המסומן.', 'Check the highlighted entry.'),
          choice:t('בדקו שוב את הבחירה המסומנת.', 'Check the highlighted choice.'),
          reduction:answer.reduction?.goalHint ? L(answer.reduction.goalHint) : answer.reduction?.target ? t('המשיכו בפעולות השורה עד שתתקבל מטריצת היעד.', 'Continue until you reach the target matrix.')
            : t('המשיכו בדירוג עד לצורה המדורגת הקנונית.', 'Continue to reduced row echelon form.'),
          equation:t('בדקו את המקדמים ואת אגף ימין של המשוואה.', 'Check the coefficients and right-hand side of the equation.'),
          formula:t('הזינו ביטוי פולינומי במשתנים הנתונים.', 'Enter a polynomial in the given variables.'),
          roots:t('בדקו שכל שורה מתארת פתרון שונה ושכל הפתרונות מופיעים.', 'Enter each distinct solution exactly once.'),
          plane:t('בדקו את מיקום השורשים לפי הרדיוס והזוויות שמצאתם.', 'Check the points against the radius and angles you found.'),
          witness:t('הציבו את הווקטור בשתי המערכות. הוא צריך לקיים בדיוק אחת מהן.', 'Substitute the vector in both systems. It must satisfy exactly one of them.'),
          nonzeroKernel:t('בדקו שלפחות מקדם אחד שונה מאפס ושצירוף העמודות מתאפס בכל רכיב.', 'Check that at least one coefficient is nonzero and that the column combination vanishes in every coordinate.'),
        };
        root.querySelector('[data-workbook-status]').textContent = error.detail ? L(error.detail) : msg[error.code];
        const field = answer.reduction ? root.querySelector(`[data-reduction="${id}"]`)
          : answer.options ? inputs.find(input => input.checked) || inputs[0] : inputs[error.index];
        field.setAttribute('aria-invalid','true');
        field.focus(); return;
      }
    }
    state.step++; save(); draw(true);
  };
  draw(false);
}
