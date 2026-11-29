import { L, esc, md, mathText, definitionNote } from '../../assets/js/shell.js';
import { checkAnswer, answerShape } from './workbook.js';
import { matrixGivens } from '../matrix-givens.js';
import { bindColumnWorkspace, columnHistory, reachedColumnGoal } from './column-workspace.js';
import { reductionBlock, bindReduction } from './workbook-reduction-view.js';
import { navigateTable, tableKeyHint } from './table-keys.js';

const t = (he,en) => L({he,en});
const key = (q, version = q.progressVersion ?? (q.readingProof ? 2 : 1)) => 'uni.la.workbook.' + (q.progressId || q.id) + '.v' + version;
function read(q) {
  try {
    const s = JSON.parse(localStorage.getItem(key(q)));
    if (s && Number.isInteger(s.step) && s.step >= 0 && s.step <= q.steps.length && s.values && typeof s.values === 'object') return s;
    if (q.migrateProgress) {
      const old = JSON.parse(localStorage.getItem(key(q,q.progressVersion-1)));
      if (old?.values && Number.isInteger(old.step) && old.step >= 0 && old.step <= q.steps.length) return q.migrateProgress(old);
    }
    if (q.id === 'les1-sqrt-proof') {
      const old = JSON.parse(localStorage.getItem(key(q,1)));
      if (old?.values) {
        const values = {};
        for (const [previous, current] of [['0-0-0','1-0-0'],['1-0-0','3-0-0'],['1-1-0','4-0-0'],['2-0-0','5-0-0']])
          if (typeof old.values[previous] === 'string') values[current] = old.values[previous];
        return {step:0, values};
      }
    }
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
  if (q.readingProof) {
    // Keep credit earned in the original three-step exercise. Its cells had different meanings.
    try { if (q.id === 'les1-sqrt-proof' && JSON.parse(localStorage.getItem(key(q, 1)))?.step === 3) return t('הושלם','Completed'); } catch { /* Optional storage. */ }
    if (state.step === q.steps.length && Object.keys(state.revealed || {}).length)
      return t('הפתרון נקרא','Solution read');
  }
  return state.step === q.steps.length ? t('הושלם','Completed') :
    state.step || Object.keys(state.values).length || Object.values(state.columnSteps || {}).some(steps => steps.length)
      ? t('בתהליך','In progress') : '';
}
export function workbookLink(q, href = '#/play/'+q.id) {
  const progress = workbookProgress(q);
  return `<a class="btn-ghost" href="${esc(href)}">${esc(L(q.source))} · ${md(L(q.title))}${progress ? ' · '+progress : ''}</a>`;
}
export function workbookPage(q, sequence) {
  const back = q.sheet ? `#/sheet/${q.sheet}?part=${encodeURIComponent(q.part)}`
    : `#/lesson/${q.tutorial || q.lesson}${q.section ? '?section=' + encodeURIComponent(q.section) : ''}`;
  return `<section class="hero"><div class="wrap"><p class="crumbs"><a href="#/play">${t('תרגול','Practice')}</a> · <a href="${back}">${esc(L(q.source))}</a></p>
    <h1>${sequence?.position ? sequence.position + ' · ' : ''}${md(L(q.title))}</h1>${q.context ? `<p class="lede">${md(L(q.context))}</p>` : ''}${q.formula ? `<p class="proof-equation" dir="ltr">${mathText(q.formula)}</p>` : ''}${definitionNote(q.glossary)}<div class="calc-givens">${matrixGivens(q.matrices)}</div></div></section>
    <section class="section elim"><div class="wrap"><div id="workbook-root"></div></div></section>`;
}
function workedLine(worked) {
  return `<p class="proof-equation" dir="ltr">${mathText(worked.formula)}</p><p>${md(L(worked.reason))}</p>`;
}

// The private lecture links to numeric workbooks, formula grids and multiple-choice exercises.
export function workbookSolution(q) {
  const given = q.readingProof ? `<p>${md(L(q.context))}</p><p class="proof-equation" dir="ltr">${mathText(q.formula)}</p>` : '';
  return given + q.steps.map(item => {
    if (item.worked) return workedLine(item.worked);
    const answers = item.answers.map(a => {
      let result;
      if (a.options) result = md(L(a.options.find(o => o.value === a.correct).label));
      else if ('choice' in a) result = a.choice ? t('כן','Yes') : t('לא','No');
      else result = (a.example || a.entries).map(row => `<bdi dir="ltr">${row.map(mathText).join(', ')}</bdi>`).join('<br>');
      return `<li>${md(L(a.label))} · ${result}</li>`;
    }).join('');
    const operations = item.columnWorkspace?.exampleOperations;
    return `<p>${md(L(item.prompt))}</p>${operations ? columnHistory(operations,true) : ''}<ul>${answers}</ul>`;
  }).join('');
}

export function bindWorkbook(root, q, { fromLecture = false, continueUrl = '', sequence } = {}) {
  root.onkeydown = navigateTable;
  const state = read(q);
  const destination = sequence?.nextUrl || continueUrl;
  const continueLink = destination ? `<a class="btn tutor-next" data-lesson-continue href="${esc(destination)}">${sequence?.nextLabel || t('המשך לשיעור','Continue the lesson')}</a>` : '';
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
    if (answer.equationRow || answer.equationInput || (q.readingProof && answer.entries?.length === 1 && answer.entries[0].length === 1)) {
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
    const fillTable = !readonly && !answer.check && height * width > 1;
    const rowHead = Boolean(answer.rows);
    return `<fieldset class="calc-answer${answer.check ? ' calc-expression' : ''}"><legend dir="auto">${md(label)}</legend><table dir="ltr">
      ${answer.columns ? `<thead><tr>${rowHead ? '<td></td>':''}${answer.columns.map(c => `<th scope="col">${esc(typeof c === 'object' ? L(c) : c)}</th>`).join('')}</tr></thead>` : ''}
      <tbody>${Array.from({length:height},(_,i)=>`<tr>${rowHead ? `<th scope="row">${esc(typeof answer.rows[i] === 'object' ? L(answer.rows[i]) : answer.rows[i])}</th>` : ''}
        ${Array.from({length:width},(_,j)=>{
          const id = cellId(s,a,i*width+j), val = state.values[id] ?? '';
          const col = answer.columns?.[j], row = answer.rows?.[i];
          const cellLabel = [label, row === undefined ? rowLabel(i) : typeof row === 'object' ? L(row) : row, col === undefined ? colLabel(j) : typeof col === 'object' ? L(col) : col].join(' · ');
          return `<td>${readonly ? esc(val) : `<input data-cell="${id}" ${fillTable ? 'data-table-cell enterkeyhint="next"' : ''} aria-label="${esc(cellLabel)}" dir="ltr" maxlength="64" autocomplete="off" spellcheck="false" value="${esc(val)}">`}</td>`;
        }).join('')}</tr>`).join('')}</tbody></table></fieldset>`;
  }
  function stage(s, readonly) {
    const item = q.steps[s];
    return `<p>${md(L(item.prompt))}</p><div class="calc-givens">${matrixGivens(item.matrices)}</div>
      ${item.columnWorkspace && !readonly ? '<div data-column-workspace></div>' : ''}
      ${readonly ? columnHistory(state.columnSteps?.[s] || []) : ''}
      ${item.answers.map((_,a)=> block(s,a,readonly)).join('')}`;
  }
  function draw(focus, firstNewLine) {
    const s = state.step;
    const history = s ? `<details class="outline"><summary>${t('התשובות שנבדקו','Checked answers')} (${s})</summary>${q.steps.slice(0,s).map((_,i)=>stage(i,true)).join('')}</details>` : '';
    if (q.readingProof) {
      const lines = q.steps.slice(0, s).map((item,i) => `<div class="proof-line" data-proof-line="${i}" tabindex="-1">
        ${workedLine(item.worked)}${state.revealed?.[i] ? `<small>${t('השלב הוצג לפי בקשתך','Solution step revealed')}</small>` : ''}</div>`).join('');
      const end = s === q.steps.length;
      root.innerHTML = `<div class="proof-notes">${lines}</div>` + (end
        ? `<p class="proof-end" tabindex="-1">${t('בכך הושלמה ההוכחה.','This completes the proof.')} ∎</p>
           <div class="proof-actions">${continueLink}
           ${Object.keys(state.revealed || {}).length ? `<button type="button" data-proof-retry class="btn-ghost">${t('לנסות את השלבים שדילגתי עליהם','Try the steps I skipped')}</button>` : ''}</div>`
        : `<form novalidate class="proof-current"><p class="proof-position" tabindex="-1">${t('שלב','Step')} ${s+1} / ${q.steps.length}</p>
           ${stage(s,false)}${s === 0 && q.inputHint ? `<p class="proof-input-hint">${md(L(q.inputHint))}</p>` : ''}<div class="proof-actions"><button class="btn">${t('בדיקת התשובה','Check answer')}</button>
           <button type="button" class="btn-ghost" data-proof-skip>${t('דלג והצג את התשובה','Skip and show the answer')}</button></div>
           <p role="status" data-workbook-status class="elim-feedback"></p></form>
           <button type="button" class="proof-skip-all" data-proof-all>${t('דלג על התרגול והצג את כל ההוכחה','Skip practice and read the whole proof')}</button>`);
      if (focus) {
        const target = root.querySelector(`[data-proof-line="${firstNewLine}"]`) || root.querySelector('.proof-position') || root.querySelector('.proof-end');
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'nearest'});
      }
      return;
    }
    root.innerHTML = s === q.steps.length
      ? `<h2 tabindex="-1">✓ ${t('התרגיל הושלם','Exercise completed')}</h2>${history}${continueLink}${sequence ? '' : `<a class="btn-ghost" href="#/play">${t('חזרה לתרגול','Back to practice')}</a>`}`
      : `<form novalidate><h2 tabindex="-1">${t('שלב','Step')} ${s+1}/${q.steps.length}</h2>${stage(s,false)}
        <button class="btn">${t('בדיקת התשובה','Check answer')}</button><p role="status" data-workbook-status class="elim-feedback"></p></form>${history}`;
    const grid = root.querySelector('form [data-table-cell]');
    if (grid) grid.closest('fieldset').insertAdjacentHTML('beforebegin',`<p class="count">${esc(tableKeyHint())}</p>`);
    if (fromLecture) root.insertAdjacentHTML('beforeend', `<details class="outline"><summary>${t('דלג על התרגול והצג פתרון','Skip practice and show the solution')}</summary>${workbookSolution(q)}${continueLink}</details>`);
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
  if (q.readingProof) root.onclick = ({target}) => {
    const button = target.closest('button');
    if (!button) return;
    const firstNewLine = state.step;
    if (button.hasAttribute('data-proof-retry')) {
      state.step = Math.min(...Object.keys(state.revealed).map(Number));
    } else if (button.hasAttribute('data-proof-skip') || button.hasAttribute('data-proof-all')) {
      state.revealed ??= {};
      const end = button.hasAttribute('data-proof-all') ? q.steps.length : state.step + 1;
      for (let i = state.step; i < end; i++) if (!state.checked?.[i]) state.revealed[i] = true;
      state.step = end;
    } else return;
    save(); draw(true, firstNewLine);
  };
  root.onsubmit = e => {
    e.preventDefault();
    const s = state.step;
    const workspace = q.steps[s].columnWorkspace;
    if (workspace && !reachedColumnGoal(workspace, state.columnSteps?.[s] || [])) {
      root.querySelector('[role="status"]').textContent = workspace.goalHint ? L(workspace.goalHint) : workspace.split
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
    if (q.readingProof) {
      state.checked ??= {};
      state.checked[s] = true;
      if (state.revealed) delete state.revealed[s];
    }
    state.step++;
    while (q.readingProof && state.checked?.[state.step]) state.step++;
    save(); draw(true,s);
  };
  draw(false);
}
