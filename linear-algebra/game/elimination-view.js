import { L, esc } from '../../assets/js/shell.js';
import { systems, uniqueSystem, basicSystem, planeSystem, contradictionSystem, isContradictionRow, number, operated, echelon, reduced, checkSet } from './gaussian.js';
import { basicAnswer, basicResult, checkBasicAnswer, columnVector } from './basic-answer.js';
import { freeColumns, coordinatePicker, correctFreeColumns, guidedElementForm, guidedElementSource } from './free-coordinates.js';
import { checkGeneralElement } from './general-element.js';
import { generalElementInput, generalElementMessage, generalElementResult } from './general-element-view.js';
import { parameterSystem, parameterMatrix, readyForCases } from './parameter.js';
import { sheetThree, matchesSystemRow } from './sheet-three.js';
import { parameterAnswer, checkParameterAnswer, parameterResult, insertParameterSymbol } from './parameter-answer.js';
import { solutionForm, solutionResult as parameterSolutionResult, checkSolutionAnswer, focusSolutionInput, advanceSolutionInput } from './parameter-solution-form.js';

export const eliminations = [
  ...sheetThree,
  { id: 'ex3-5c', sheet: 'ex3', part: '5ג', systems,
    title: { he: 'פתרון מערכת בדירוג', en: 'Solving a system by row reduction' },
    source: { he: 'תרגיל 3 · שאלה 5ג', en: 'Sheet 3 · Question 5c' } },
  { id: 'ex4-4a', sheet: 'ex4', part: '4א', systems: [uniqueSystem],
    title: { he: 'דירוג מערכת בשלושה נעלמים', en: 'Row reduction with three unknowns' },
    source: { he: 'תרגיל 4 · שאלה 4א', en: 'Sheet 4 · Question 4a' } },
  { id: 'ex4-4b', sheet: 'ex4', part: '4ב', systems: [basicSystem],
    title: { he: 'פתרון פרטי ושני פתרונות יסודיים', en: 'A particular solution and two basic solutions' },
    source: { he: 'תרגיל 4 · שאלה 4ב', en: 'Sheet 4 · Question 4b' } },
  { id: 'ex4-4c', sheet: 'ex4', part: '4ג', systems: [contradictionSystem],
    title: { he: 'זיהוי שורת סתירה בדירוג', en: 'Finding a contradictory row' },
    source: { he: 'תרגיל 4 · שאלה 4ג', en: 'Sheet 4 · Question 4c' } },
  { id: 'quiz2-1a', sheet: 'quiz2', part: '1א', systems: [planeSystem],
    title: { he: 'דירוג מערכת בחמישה נעלמים', en: 'Row reduction with five unknowns' },
    source: { he: 'בוחן 2 · שאלה 1א', en: 'Quiz 2 · Question 1a' } },
  { id: 'ex4-4d', sheet: 'ex4', part: '4ד', systems: [parameterSystem],
    title: { he: 'דירוג עם פרמטר ומספר הפתרונות', en: 'Row reduction with a parameter and the number of solutions' },
    source: { he: 'תרגיל 4 · שאלה 4ד', en: 'Sheet 4 · Question 4d' } },
];
const t = (he, en) => L({ he, en });
const storageKey = exercise => `uni.la.elimination.${exercise.id}.v1`;
function read(exercise) {
  try {
    const state = JSON.parse(localStorage.getItem(storageKey(exercise)));
    const part = state?.parts?.[0];
    if (exercise.systems[0].parameter && part?.solved && part.classified === undefined) {
      // In the original 4d exercise, submitting the classification finished the exercise.
      part.classified = !checkParameterAnswer(part.values);
      part.solved = false;
    }
    return state;
  } catch { return null; }
}
export function eliminationLink(exercise) {
  const saved = read(exercise);
  const status = saved?.parts?.every(p => p.solved) ? t('הושלם', 'Completed') : saved ? t('בתהליך', 'In progress') : '';
  return `<a class="btn-ghost" href="#/play/${exercise.id}">${esc(L(exercise.title))} · ${esc(L(exercise.source))}${status ? ' · ' + status : ''}</a>`;
}
export function viewElimination(exercise) {
  return `<section class="hero"><div class="wrap"><p class="crumbs"><a href="#/lesson/3?section=gaussian-elimination">${t('שיעור 3 · אלגוריתם גאוס','Lesson 3 · Gaussian elimination')}</a> · ${esc(L(exercise.source))}</p>
    <h1>${esc(L(exercise.title))}</h1></div></section><section class="section elim"><div class="wrap" id="elim-root"></div></section>`;
}

const subscript = n => String(n).replace(/\d/g, digit => '₀₁₂₃₄₅₆₇₈₉'[digit]);
const rowName = i => Number.isInteger(i) ? 'R' + subscript(i + 1) : '□';
const pos = (r, c) => t(`שורה ${r + 1}, עמודה ${c + 1}`, `Row ${r + 1}, column ${c + 1}`);
const freshOperation = () => ({ kind: '', target: null, source: null, factor: '' });
const freshPart = () => ({ ready: false, steps: [], op: freshOperation(), values: {}, solved: false });
const errors = {
  number: ['הזינו מספר שלם, שבר או מספר עשרוני.', 'Enter an integer, a fraction or a decimal.'],
  zero: ['בכפל שורה הסקלר חייב להיות שונה מאפס.', 'Scaling a row requires a nonzero factor.'],
  distinct: ['בחרו שתי שורות שונות.', 'Choose two different rows.'],
  setKind: ['בדקו את עמודות הציר ואת האגף הימני.', 'Check the pivot columns and the right-hand side.'],
  point: ['הנקודה שבחרתם צריכה לקיים את שלוש המשוואות.', 'Your point must satisfy all three equations.'],
  direction: ['בחרו וקטור כיוון שונה מאפס שמקיים את המערכת ההומוגנית.', 'Use a nonzero direction vector that satisfies the homogeneous system.'],
  secondDirection: ['וקטור הכיוון w צריך להיות שונה מאפס ולקיים את המערכת ההומוגנית.', 'Direction w must be nonzero and satisfy the homogeneous system.'],
  dependentDirections: ['שני הכיוונים נמצאים על אותו ישר. בחרו שני וקטורי כיוון בלתי תלויים.', 'These directions lie on the same line. Choose two linearly independent direction vectors.'],
};
function notation(op) {
  const d = rowName(op.target), s = rowName(op.source);
  if (op.kind === 'swap') return `${d} ↔ ${s}`;
  const c = op.factor.trim() || 'c';
  const coefficient = c === 'c' || /^\d+$/.test(c) ? c : `(${c})`;
  return op.kind === 'scale' ? `${d} → ${coefficient}${d}` : `${d} → ${d} + ${coefficient}${s}`;
}
const button = (action, label) => `<button class="btn-ghost" type="button" data-action="${action}">${label}</button>`;

export function bindElimination(root, exercise) {
  const state = read(exercise) || { current: 0, parts: exercise.systems.map(freshPart) };
  const part = () => state.parts[state.current];
  const system = () => exercise.systems[state.current];
  const save = () => { try { localStorage.setItem(storageKey(exercise), JSON.stringify(state)); } catch { /* session still works */ } };
  const matrix = () => system().parameter ? parameterMatrix(part().steps) : part().steps.reduce(operated, system().matrix);
  function readyForAnswer(m) {
    if (system().matrixOnly) return reduced(m);
    if (system().selectContradiction) return m.some(isContradictionRow);
    return system().parameter ? readyForCases(m) : echelon(m);
  }
  const value = key => part().values[key] || '';
  const coordinates = () => system().matrix[0].slice(0, -1).map((_, i) => 'x' + subscript(i + 1));
  const vectorValues = key => coordinates().map((_, i) => value(key + i));
  function field(key, label) {
    return `<input dir="ltr" autocomplete="off" spellcheck="false" aria-label="${esc(label)}" data-key="${key}" value="${esc(value(key))}">`;
  }
  function table(m, editable = [], mode = 'read') {
    const op = part().op;
    const role = r => r === op.target ? 'target' : r === op.source && op.kind !== 'scale' ? 'source' : '';
    const selected = part().values.contradictionRow;
    function renderRow(row, r) {
      let attributes = '', header = rowName(r);
      if (mode === 'operation') {
        attributes = ` data-pick="${r}" data-role="${role(r)}"`;
        header = `<button type="button" class="chip" data-row="${r}" aria-pressed="${Boolean(role(r))}">${rowName(r)}</button>`;
      } else if (mode === 'answer') {
        attributes = ` data-answer-row="${r}" data-selected="${selected === r}"`;
        const label = t(`בחירת שורה ${r + 1}`, `Select row ${r + 1}`);
        const cellIds = row.map((_, c) => `answer-cell-${r}-${c}`).join(' ');
        header = `<button type="button" class="chip" data-row-answer="${r}" aria-label="${label}" aria-describedby="${cellIds}" aria-pressed="${selected === r}">${rowName(r)}</button>`;
      } else if (mode === 'solved-row' && selected === r) {
        attributes = ' data-selected="true"';
      }
      const cells = row.map((v, c) => `<td${mode === 'answer' ? ` id="answer-cell-${r}-${c}"` : ''}>${editable.includes(r) ? field(`m${r}${c}`, pos(r,c)) : esc(v)}</td>`);
      return `<tr${attributes}><th scope="row">${header}</th>${cells.join('')}</tr>`;
    }
    const headings = system().matrixOnly ? m[0].map((_, col) => col + 1) : [...coordinates(), 'b'];
    return `<table class="elim-matrix${system().matrixOnly ? ' plain-matrix' : ''}" dir="ltr"><thead><tr><td></td>${headings.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${m.map(renderRow).join('')}</tbody></table>`;
  }
  function select(key, label, options, selected) {
    return `<label>${label} <select data-control="${key}">${options.map(([v, name]) =>
      `<option value="${v}"${String(v) === String(selected) ? ' selected' : ''}>${name}</option>`).join('')}</select></label>`;
  }
  const affected = op => op.kind === 'swap' ? [op.target, op.source] : [op.target];
  function operationForm(m) {
    const op = part().op;
    const kinds = [['add',t('הוספת כפולה של שורה','Add a multiple')], ['scale',t('כפל שורה בסקלר','Scale a row')], ['swap',t('החלפת שורות','Swap rows')]];
    const selected = op.target != null && (op.kind === 'scale' || op.source != null);
    const prompt = op.target == null
      ? t('בחרו במטריצה את השורה שתרצו לשנות.', 'Select the row you want to change.')
      : op.kind === 'swap' ? t('בחרו את השורה שתרצו להחליף איתה.', 'Select the row to swap with it.')
      : t('הזינו את הסקלר c ואז בחרו את השורה שאת כפולתה תוסיפו.', 'Enter the scalar c, then select the row whose multiple you want to add.');
    return `<h3>${t('פעולת השורה הבאה','Next row operation')}</h3>
      <div class="elim-controls" role="group" aria-label="${t('סוג הפעולה','Operation type')}">${kinds.map(([id,label]) =>
        `<button type="button" class="chip" data-kind="${id}" aria-pressed="${id === op.kind}">${label}</button>`).join('')}</div>
      ${op.kind && !selected ? `<p aria-live="polite">${prompt}</p>` : ''}
      ${op.target != null && op.kind !== 'swap' ? `<label>${t('סקלר c','Scalar c')} <input dir="ltr" data-control="factor" autocomplete="off" value="${esc(op.factor)}"${op.kind === 'add' && op.source == null ? ' enterkeyhint="next"' : ''}></label>` : ''}
      ${table(m, [], op.kind ? 'operation' : 'read')}
      ${op.kind ? `<p class="elim-formula"><bdi dir="ltr" data-formula>${esc(notation(op))}</bdi></p>` : ''}
      ${selected && system().manualEntries ? `<p>${t('הזינו את הערכים החדשים בשורות שבחרתם.', 'Enter the new values in the rows you selected.')}</p>${table(m, affected(op))}` : ''}
      ${selected ? `<button class="btn">${system().manualEntries ? t('בדיקת הפעולה','Check operation') : t('ביצוע הפעולה','Apply operation')}</button>` : ''}`;
  }
  const answerMode = () => value('answerMode') || (Object.hasOwn(part().values, 'p0') ? 'columns' : 'guided');
  const kindForCount = n => ['one','line','plane'][n] || `free-${n}`;
  function answerForm(m) {
    const kind = value('solutionKind');
    const vector = (key, label) => `<fieldset class="elim-vector-group"><legend>${label}</legend><div class="elim-vector" dir="ltr">${coordinates().map((x,c) =>
      `<label>${x} ${field(key+c, label+' '+x)}</label>`).join('')}</div></fieldset>`;
    const dimension = coordinates().length;
    const counts = coordinates().map((_, i) => i + 1);
    const options = [['', t('בחרו…','Choose…')], ...[0, ...counts].map(n => [kindForCount(n), n])];
    const correctCount = kind === kindForCount(freeColumns(m).length) && !m.some(isContradictionRow);
    const picked = correctCount && correctFreeColumns(m, part().values);
    const mode = answerMode();
    return `<h3>${t('קבוצת הפתרונות','Solution set')} <bdi dir="ltr">S ⊆ ℝ<sup>${dimension}</sup></bdi></h3>
      <label><input type="checkbox" data-control="inconsistent"${kind === 'empty' ? ' checked' : ''}> ${t('למערכת אין פתרון','The system has no solution')}</label>
      ${kind === 'empty' ? '' : select('solutionKind', t('מספר המשתנים החופשיים:', 'Number of free variables:'), options, kind)}
      ${kind && kind !== 'empty' && !correctCount ? `<p role="note">${t('בדקו את עמודות הציר ואת עקביות המערכת.', 'Check the pivot columns and whether the system is consistent.')}</p>` : ''}
      ${correctCount && kind !== 'one' ? coordinatePicker(m, part().values) : ''}
      ${picked ? select('answerMode', t('דרך כתיבת הפתרון','Answer format'), [
        ['guided', t('השלמת הרכיבים','Complete the coordinates')], ['expression', t('כתיבת איבר כללי בביטוי אחד','Write one general expression')],
        ['columns', t('הזנת וקטורים כעמודות','Enter column vectors')]], mode) : ''}
      ${picked && mode === 'guided' ? guidedElementForm(m, part().values) : ''}
      ${picked && mode === 'expression' ? generalElementInput('generalElement', value('generalElement'), dimension) : ''}
      ${picked && mode === 'columns' && kind === 'one' ? vector('p',t('נקודת הפתרון','Solution point')) : ''}
      ${picked && mode === 'columns' && (kind === 'line' || kind === 'plane') ? `<p class="elim-set" dir="ltr">${kind === 'line' ? 'S = { p + t·v | t ∈ ℝ }' : 'S = { p + s·v + t·w | s, t ∈ ℝ }'}</p>
        ${vector('p',t('נקודה p','Point p'))}${vector('v',t('וקטור כיוון v','Direction v'))}` : ''}
      ${picked && mode === 'columns' && kind === 'plane' ? vector('w',t('וקטור כיוון w','Direction w')) : ''}
      ${picked || kind === 'empty' ? `<button class="btn">${t('בדיקת קבוצת הפתרונות','Check solution set')}</button>` : ''}`;
  }
  function draw(focus = false) {
    const i = state.current, p = part(), s = system(), m = matrix();
    const reading = s.readSystem && !p.equationsEntered;
    const ready = (!s.manualEntries || p.ready) && !reading;
    const complete = p.solved, canAnswer = ready && readyForAnswer(m);
    const doneReducing = complete || (canAnswer && !p.continueReduction);
    const paired = exercise.systems.length === 2;
    const systemTitle = paired ? `${i + 1}/2 · ${i === 0 ? t('המערכת המקורית','Original system') : t('המערכת עם המשוואה השלישית החדשה','System with the new third equation')}` : s.matrixOnly ? t('המטריצה','Matrix') : t('מערכת המשוואות','System of equations');
    const next = paired ? button('switch', i === 0 ? t('המשך למערכת השנייה','Continue to the second system') : t('בחזרה למערכת המקורית','Review original system'))
      : `<a class="btn-ghost" href="#/lesson/3?section=gaussian-elimination">${t('בחזרה לשיעור 3','Back to Lesson 3')}</a>`;
    const instructions = s.readSystem ? t('קראו את [A | b], כתבו את המשוואות וקבעו את קבוצת הפתרונות.', 'Read [A | b], write the equations and determine the solution set.')
      : s.matrixOnly ? t('הביאו את המטריצה לצורה מדורגת קנונית בעזרת פעולות שורה לבחירתכם.', 'Use row operations of your choice to bring the matrix to reduced row echelon form.')
      : s.basicSolutions ? t('דרגו את המטריצה המורחבת והזינו פתרון פרטי ושני פתרונות יסודיים של המערכת ההומוגנית. אפשר להמשיך עד לצורה מדורגת קנונית.',
      'Put the augmented matrix in echelon form and enter a particular solution and two basic solutions of the homogeneous system. You may continue to reduced row echelon form.')
      : s.selectContradiction ? t('בחרו פעולות שורה כדי לחשוף סתירה במערכת. המחשב יבצע כל פעולה שתבחרו.', 'Choose row operations to expose a contradiction in the system. The computer calculates each operation.')
      : s.parameter
      ? t('הפרמטר a ממשי. דרגו את המטריצה לצורה משולשת בעזרת פעולות שורה עם סקלרים מספריים. סווגו את מספר הפתרונות לפי a, ואז כתבו את הפתרון היחיד ואת קבוצת הפתרונות במקרה האינסופי.',
          'The parameter a is real. Use row operations with numeric scalars to reach upper triangular form. Classify the number of solutions by a, then give the unique solution and the full solution set for the infinite case.')
      : t('דרגו את המטריצה המורחבת ומצאו את קבוצת הפתרונות. אפשר להמשיך עד לצורה מדורגת קנונית.', 'Put the augmented matrix in echelon form and find the solution set. You may continue to reduced row echelon form.');
    let controls;
    const pickingRow = s.selectContradiction && doneReducing && !complete;
    const tableMode = pickingRow ? 'answer' : s.selectContradiction && complete ? 'solved-row' : 'read';
    if (complete && s.matrixOnly) {
      controls = `<p class="elim-success">✓ ${t('המטריצה מדורגת קנונית.', 'The matrix is in reduced row echelon form.')}</p>${next}`;
    } else if (complete && s.selectContradiction) {
      const r = p.values.contradictionRow;
      const label = `<bdi dir="ltr">${rowName(r)}</bdi>`;
      const equation = `<bdi dir="ltr">0 = ${esc(m[r].at(-1).replace('-', '−'))}</bdi>`;
      controls = `<p class="elim-success">✓ ${t(`בשורה ${label} מתקבל ${equation}, ולכן למערכת אין פתרון.`, `Row ${label} gives ${equation}, so the system has no solution.`)}</p>${next}`;
    } else if (complete && s.basicSolutions) {
      controls = `<p class="elim-success">✓ ${t('הפתרון הפרטי ושני הפתרונות היסודיים נכונים.', 'Your particular solution and both basic solutions are correct.')}</p>${basicResult(p.values)}${next}`;
    } else if (complete) {
      const success = s.parameter ? t('הסיווג ושני הפתרונות נכונים.', 'Your classification and both solution descriptions are correct.')
        : i === 0 ? t('קבוצת הפתרונות נכונה.', 'Correct solution set.') : t('שתי המערכות נפתרו.', 'Both systems solved.');
      controls = `<p class="elim-success">✓ ${success}</p>${s.parameter ? parameterResult(p.values) + parameterSolutionResult(p.values) : solutionResult()}${next}`;
    } else if (reading) {
      controls = `<fieldset class="read-equations"><legend>${t('כתבו משוואה לכל שורה','Write an equation for each row')}</legend>
        <p>${t('אפשר לכתוב x1 עבור x₁.', 'You can type x1 for x₁.')}</p>
        ${m.map((_, r) => { const label = t('משוואה ' + (r+1),'Equation ' + (r+1)); return `<label>${label} ${field('eq'+r, label)}</label>`; }).join('')}
        </fieldset><button class="btn">${t('בדיקת המשוואות','Check equations')}</button>`;
    } else if (!ready) {
      controls = `<button class="btn">${t('בדיקת המטריצה','Check matrix')}</button>`;
    } else if (doneReducing && s.parameter && p.classified) {
      controls = `<p class="elim-success">✓ ${t('שלושת המקרים נכונים.', 'All three cases are correct.')}</p>${parameterResult(p.values)}${solutionForm(p.values)}`;
    } else if (pickingRow) {
      controls = `<button class="btn">${t('בדיקת השורה','Check selected row')}</button><p role="status" class="elim-feedback"></p>`;
    } else if (doneReducing && s.basicSolutions) {
      controls = basicAnswer(p.values);
    } else if (doneReducing) {
      controls = s.parameter ? parameterAnswer(p.values) : answerForm(m);
    } else {
      controls = operationForm(m);
    }
    const reductionChoice = canAnswer && !complete ? p.continueReduction
      ? button('answer', t('חזרה להזנת התשובה','Return to the answer'))
      : button('continue', t('המשך דירוג','Continue row reduction')) : '';
    const matrixStatus = canAnswer && !s.parameter && !s.selectContradiction && !complete
      ? (reduced(m) ? t('המטריצה מדורגת קנונית.', 'The matrix is in reduced row echelon form.') : t('המטריצה מדורגת. אפשר להזין תשובה או להמשיך לדירוג קנוני.', 'The matrix is in echelon form. You can enter an answer or continue to reduced row echelon form.')) : '';
    root.innerHTML = `<h2 tabindex="-1">${systemTitle} · ${t('מעל ℝ','over ℝ')}</h2>
      ${s.equations ? `<div class="elim-equations" dir="ltr">${s.equations.map(eq => `<div>${esc(eq)}</div>`).join('')}</div>` : ''}
      <p>${instructions}</p>
      <form novalidate>${pickingRow ? `<h3 data-answer-prompt tabindex="-1">${t('סמנו את השורה שמראה שאין פתרון', 'Select the row that shows there is no solution')}</h3>`
        : `<h3${ready && !doneReducing ? ' hidden' : ''}>${reading ? t('המטריצה המורחבת','Augmented matrix') : ready ? t('המטריצה הנוכחית','Current matrix') : t('הזינו את המטריצה המורחבת','Enter the augmented matrix')}</h3>`}
      ${ready && !doneReducing ? '' : table(m, ready || reading ? [] : [0,1,2], tableMode)}
      ${matrixStatus ? `<p>${matrixStatus}</p>` : ''}${reductionChoice}
      ${pickingRow ? controls : ''}
      ${p.steps.length ? `<details><summary>${t('פעולות שבוצעו','Operation history')} (${p.steps.length})</summary><ol>${p.steps.map(op => `<li><bdi dir="ltr">${esc(notation(op))}</bdi></li>`).join('')}</ol></details>` : ''}
      ${p.steps.length && !complete && !p.classified ? button('undo', t('ביטול הפעולה האחרונה','Undo last operation')) : ''}
      ${pickingRow ? '' : controls}
      ${pickingRow ? '' : '<p role="status" class="elim-feedback"></p>'}</form>`;
    if (focus) (root.querySelector('[data-answer-prompt], form [data-kind], form [data-key], form select, form .btn, .elim-success ~ button, .elim-success ~ a') || root.querySelector('h2')).focus();
  }
  function feedback(message, input) {
    const messageBox = input?.closest('[data-expression-field], fieldset')?.querySelector('[data-param-error]') || root.querySelector('[role="status"]');
    messageBox.textContent = message;
    if (input) { input.setAttribute('aria-invalid','true'); input.focus(); }
  }
  function validRowFactor() {
    try { number(part().op.factor); return true; }
    catch { feedback(t(...errors.number), root.querySelector('[data-control="factor"]')); return false; }
  }
  function clearEntryDraft() {
    for (const key of Object.keys(part().values)) {
      if (/^m\d+$/.test(key)) delete part().values[key];
    }
  }
  function solutionResult() {
    if (value('solutionKind') !== 'empty' && answerMode() !== 'columns') {
      return generalElementResult(answerMode() === 'guided' ? guidedElementSource(matrix(), part().values) : value('generalElement'));
    }
    const column = key => columnVector(vectorValues(key));
    let answer = 'S = ∅';
    if (value('solutionKind') === 'one') answer = `S = { ${column('p')} }`;
    if (value('solutionKind') === 'line') answer = `S = { ${column('p')} + t·${column('v')} | t ∈ ℝ }`;
    if (value('solutionKind') === 'plane') answer = `S = { ${column('p')} + s·${column('v')} + t·${column('w')} | s, t ∈ ℝ }`;
    return `<p class="elim-set" dir="ltr">${answer}</p>`;
  }
  function checkEntries(expected, rows) {
    for (const r of rows) for (let c = 0; c < expected[r].length; c++) {
      const key = `m${r}${c}`;
      let actual;
      try { actual = number(value(key)); } catch { /* blank or malformed */ }
      if (actual !== expected[r][c]) {
        feedback(`${pos(r,c)} · ${actual === undefined ? t(...errors.number) : t('בדקו את הערך במשבצת הזאת.', 'Check the value in this cell.')}`, root.querySelector(`[data-key="${key}"]`));
        return false;
      }
    }
    return true;
  }
  root.oninput = ({target}) => {
    if (target.dataset.key) part().values[target.dataset.key] = target.value;
    else if (target.dataset.control === 'factor') {
      part().op.factor = target.value;
      root.querySelector('[data-formula]').textContent = notation(part().op);
    } else return;
    target.removeAttribute('aria-invalid');
    target.closest('[data-basic-part]')?.removeAttribute('aria-invalid');
    const inlineError = target.closest('[data-expression-field], fieldset')?.querySelector('[data-param-error]');
    if (inlineError) inlineError.textContent = '';
    root.querySelector('[role="status"]').textContent = '';
    save();
  };
  root.onchange = ({target}) => {
    const key = target.dataset.control;
    if (key === 'inconsistent') {
      part().values.solutionKind = target.checked ? 'empty' : '';
      save(); draw(); root.querySelector('[data-control="inconsistent"]').focus(); return;
    }
    if (target.tagName !== 'SELECT' || !key) return;
    if (!system().parameter && !['solutionKind', 'answerMode'].includes(key)) return;
    part().values[key] = target.value;
    save(); draw();
    root.querySelector(`[data-control="${key}"]`)?.focus();
  };
  if (exercise.systems[0].parameter || exercise.systems[0].basicSolutions) {
    root.addEventListener('focusin', ({target}) => focusSolutionInput(target));
  }
  root.onkeydown = e => {
    const op = part().op;
    if (e.key === 'Enter' && e.target.dataset.control === 'factor' && op.kind === 'add' && op.source == null) {
      e.preventDefault();
      if (validRowFactor()) root.querySelector(`[data-row]:not([data-row="${op.target}"])`)?.focus();
    } else if (exercise.systems[0].parameter || exercise.systems[0].basicSolutions) advanceSolutionInput(e);
  };
  root.onclick = e => {
    const free = e.target.closest('[data-free-col]');
    if (free) {
      const col = Number(free.dataset.freeCol);
      const selected = new Set(part().values.freeColumns || []);
      if (selected.has(col)) selected.delete(col); else selected.add(col);
      part().values.freeColumns = [...selected];
      save(); draw();
      root.querySelector(`[data-free-col="${col}"]`)?.focus({ preventScroll: true });
      return;
    }
    const answerRow = e.target.closest('[data-answer-row]');
    if (answerRow) {
      const r = Number(answerRow.dataset.answerRow);
      part().values.contradictionRow = r;
      save(); draw();
      root.querySelector(`[data-row-answer="${r}"]`).focus({ preventScroll: true });
      return;
    }
    const symbol = e.target.closest('[data-parameter-symbol]');
    if (symbol) { insertParameterSymbol(symbol); return; }
    const kind = e.target.closest('[data-kind]')?.dataset.kind;
    const pick = e.target.closest('[data-pick]')?.dataset.pick;
    if (kind || pick !== undefined) {
      const p = part();
      if (kind) p.op = {...freshOperation(), kind};
      else {
        const r = Number(pick), op = p.op;
        if (op.target == null || op.kind === 'scale' || op.source != null) {
          op.target = r; op.source = null;
        } else if (op.kind === 'add' && !validRowFactor()) return;
        else if (r === op.target) return feedback(t(...errors.distinct));
        else op.source = r;
      }
      clearEntryDraft();
      save(); draw();
      const next = (p.op.source != null ? root.querySelector('.elim-matrix input, form .btn') : root.querySelector('[data-control="factor"]'))
        || root.querySelector(`[data-row="${pick ?? 0}"]`);
      next?.focus();
      return;
    }
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'undo') { part().op = part().steps.pop(); clearEntryDraft(); delete part().values.contradictionRow; }
    if (action === 'continue') part().continueReduction = true;
    if (action === 'answer') part().continueReduction = false;
    if (action === 'switch') state.current = 1 - state.current;
    save(); draw(true);
  };
  root.onsubmit = e => {
    e.preventDefault();
    const p = part(), m = matrix();
    if (p.solved) return;
    try {
      if (system().readSystem && !p.equationsEntered) {
        for (const [r, row] of m.entries()) {
          if (!matchesSystemRow(value('eq'+r), row)) return feedback(t('בדקו את המקדמים ואת אגף ימין בשורה הזאת.', 'Check the coefficients and the right-hand side in this row.'), root.querySelector(`[data-key="eq${r}"]`));
        }
        p.equationsEntered = true;
      } else if (system().manualEntries && !p.ready) {
        if (!checkEntries(m, [0,1,2])) return;
        p.ready = true;
      } else if (readyForAnswer(m) && !p.continueReduction) {
        if (system().selectContradiction) {
          const r = p.values.contradictionRow;
          if (r == null) return feedback(t('בחרו שורה במטריצה.', 'Choose a row in the matrix.'));
          if (!isContradictionRow(m[r])) return feedback(t('בדקו אם כל מקדמי הנעלמים בשורה הם אפס ואגף ימין שונה מאפס.', 'Check whether all variable coefficients in the row are zero and the right-hand side is nonzero.'));
        } else if (system().basicSolutions) {
          const error = checkBasicAnswer(m, p.values);
          if (error) return feedback(error.message, root.querySelector(error.target));
        } else if (system().parameter) {
          const error = p.classified ? checkSolutionAnswer(p.values) : checkParameterAnswer(p.values);
          if (error) return feedback(error.message, root.querySelector(`[data-key="${error.key}"], [data-control="${error.key}"]`));
          if (!p.classified) {
            p.classified = true;
            save(); draw(true);
            return;
          }
        } else {
          const kind = value('solutionKind');
          if (kind !== 'empty' && (kind !== kindForCount(freeColumns(m).length) || !correctFreeColumns(m, p.values))) return;
          if (kind !== 'empty' && answerMode() !== 'columns') {
            const source = answerMode() === 'guided' ? guidedElementSource(m, p.values) : value('generalElement');
            const error = checkGeneralElement(m, source);
            if (error) return feedback(generalElementMessage(error), root.querySelector('[data-key="generalElement"]'));
          } else {
            const error = checkSet(m, kind, vectorValues('p'), vectorValues('v'), vectorValues('w'));
            if (error) return feedback(t(...errors[error]));
          }
        }
        p.solved = true;
      } else {
        if (!p.op.kind || p.op.target == null || (p.op.kind !== 'scale' && p.op.source == null)) return;
        const next = system().parameter ? parameterMatrix([...p.steps, p.op]) : operated(m, p.op);
        if (system().manualEntries && !checkEntries(next, affected(p.op))) return;
        p.steps.push({...p.op});
        if (system().matrixOnly && reduced(next)) p.solved = true;
        p.op = freshOperation();
        delete p.values.contradictionRow;
      }
    } catch (err) {
      if (!errors[err.message]) throw err;
      return feedback(t(...errors[err.message]));
    }
    if (!p.solved) clearEntryDraft();
    save(); draw(true);
  };
  draw();
}
