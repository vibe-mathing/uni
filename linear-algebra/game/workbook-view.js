import { L, esc, md } from '../../assets/js/shell.js';
import { checkAnswer, answerShape } from './workbook.js';

const t = (he,en) => L({he,en});
const key = q => 'uni.la.workbook.' + q.id + '.v1';
function read(q) {
  try {
    const s = JSON.parse(localStorage.getItem(key(q)));
    if (s && Number.isInteger(s.step) && s.step >= 0 && s.step <= q.steps.length && s.values && typeof s.values === 'object') return s;
  } catch { /* Storage can be disabled. */ }
  return {step:0, values:{}};
}
const rowLabel = i => t('שורה ','Row ') + (i+1);
const colLabel = j => t('עמודה ','Column ') + (j+1);
export function workbookLink(q) {
  const state = read(q);
  const progress = state.step === q.steps.length ? t('הושלם','Completed') :
    state.step || Object.keys(state.values).length ? t('בתהליך','In progress') : '';
  return `<a class="btn-ghost" href="#/play/${esc(q.id)}">${esc(L(q.source))} · ${esc(L(q.title))}${progress ? ' · '+progress : ''}</a>`;
}
function givens(matrices) {
  return Object.entries(matrices || {}).map(([name, rows]) => `<div class="calc-given" dir="ltr"><b>${esc(name)} =</b>
    <table aria-label="${esc(name)}"><tbody>${rows.map(row => `<tr>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
}
export function workbookPage(q) {
  const back = q.sheet ? `#/sheet/${q.sheet}?part=${encodeURIComponent(q.part)}` : `#/lesson/${q.lesson}`;
  return `<section class="hero"><div class="wrap"><p class="crumbs"><a href="#/play">${t('משחק','Game')}</a> · <a href="${back}">${esc(L(q.source))}</a></p>
    <h1>${esc(L(q.title))}</h1>${q.context ? `<p class="lede">${md(L(q.context))}</p>` : ''}<div class="calc-givens">${givens(q.matrices)}</div></div></section>
    <section class="section elim"><div class="wrap" id="workbook-root"></div></section>`;
}
export function bindWorkbook(root, q) {
  const state = read(q);
  const save = () => { try { localStorage.setItem(key(q),JSON.stringify(state)); } catch { /* Still playable. */ } };
  const cellId = (s, a, k) => `${s}-${a}-${k}`;
  function block(s, a, readonly) {
    const answer = q.steps[s].answers[a];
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
    return `<fieldset class="calc-answer"><legend dir="auto">${esc(answer.label)}</legend><table dir="ltr">
      ${answer.columns ? `<thead><tr>${rowHead ? '<td></td>':''}${answer.columns.map(c => `<th scope="col">${esc(typeof c === 'object' ? L(c) : c)}</th>`).join('')}</tr></thead>` : ''}
      <tbody>${Array.from({length:height},(_,i)=>`<tr>${rowHead ? `<th scope="row">${esc(answer.rows[i])}</th>` : ''}
        ${Array.from({length:width},(_,j)=>{
          const id = cellId(s,a,i*width+j), val = state.values[id] ?? '';
          const col = answer.columns?.[j], label = [answer.label, rowHead ? String(answer.rows[i]) : rowLabel(i), col === undefined ? colLabel(j) : typeof col === 'object' ? L(col) : col].join(' · ');
          return `<td>${readonly ? esc(val) : `<input data-cell="${id}" aria-label="${esc(label)}" dir="ltr" maxlength="64" autocomplete="off" spellcheck="false" value="${esc(val)}">`}</td>`;
        }).join('')}</tr>`).join('')}</tbody></table></fieldset>`;
  }
  function stage(s, readonly) {
    const item = q.steps[s];
    return `<p>${md(L(item.prompt))}</p><div class="calc-givens">${givens(item.matrices)}</div>
      ${item.answers.map((_,a)=> block(s,a,readonly)).join('')}`;
  }
  function draw(focus) {
    const s = state.step;
    const history = s ? `<details class="outline"><summary>${t('התשובות שנבדקו','Checked answers')} (${s})</summary>${q.steps.slice(0,s).map((_,i)=>stage(i,true)).join('')}</details>` : '';
    root.innerHTML = s === q.steps.length
      ? `<h2 tabindex="-1">✓ ${t('התרגיל הושלם','Exercise completed')}</h2>${history}<a class="btn-ghost" href="#/play">${t('חזרה למשחק','Back to the game')}</a>`
      : `<form novalidate><h2 tabindex="-1">${t('שלב','Step')} ${s+1}/${q.steps.length}</h2>${stage(s,false)}
        <button class="btn">${t('בדיקת התשובה','Check answer')}</button><p role="status" class="elim-feedback"></p></form>${history}`;
    if (focus) root.querySelector('h2').focus();
  }
  function record({target}) {
    if (!target.hasAttribute('data-cell')) return;
    state.values[target.dataset.cell] = target.value;
    target.removeAttribute('aria-invalid');
    root.querySelector('[role="status"]').textContent = '';
    save();
  }
  root.oninput = record;
  root.onchange = record;
  root.onsubmit = e => {
    e.preventDefault();
    const s = state.step;
    for (const [a,answer] of q.steps[s].answers.entries()) {
      const inputs = [...root.querySelectorAll(`[data-cell^="${s}-${a}-"]`)];
      const error = checkAnswer(answer,inputs.map(input => input.value));
      if (error) {
        const msg = {
          number:t('הזינו מספר שלם, שבר או מספר עשרוני.', 'Enter an integer, a fraction or a decimal.'),
          value:t('בדקו שוב את הערך המסומן.', 'Check the highlighted entry.'),
          choice:t('בדקו שוב את הבחירה המסומנת.', 'Check the highlighted choice.'),
          witness:t('הציבו את הווקטור בשתי המערכות. הוא צריך לקיים בדיוק אחת מהן.', 'Substitute the vector in both systems. It must satisfy exactly one of them.'),
        };
        root.querySelector('[role="status"]').textContent = msg[error.code];
        inputs[error.index].setAttribute('aria-invalid','true');
        inputs[error.index].focus(); return;
      }
    }
    state.step++; save(); draw(true);
  };
  draw(false);
}
