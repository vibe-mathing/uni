import { esc, L, md, mathText, definitionNote } from '../assets/js/shell.js';
import { words } from './game/workbook-items.js';
import { sections as firstSections } from './private-lecture.js';
import { sections as secondSections } from './private-lecture-2.js';
import { sections as thirdSections } from './private-lecture-3.js';
import { sections as fourthSections } from './private-lecture-4.js';
import { mathML as fourthFormulas } from './data/private-4-math.js';
import { sections as fifthSections } from './private-lecture-5.js';
import { mathML as fifthFormulas } from './data/private-5-math.js';
import { sections as sixthSections } from './private-lecture-6.js';
import { mathML as sixthFormulas } from './data/private-6-math.js';
import { lectureBlocks } from './private-3-blocks.js';
import { lectureFigure, lectureTable } from './private-lecture-figures.js';
import { operationsDraft, operationsPractice } from './private-operations.js';

import { bindWorkbook, workbookSolution } from './game/workbook-view.js';
import { proofModel } from './game/play.js';
import { navigateTable } from './game/table-keys.js';

const text = {
  name: words('שיעור פרטי', 'Private lesson'),
  practice: words('תרגל', 'Practice'),
  next: words('המשך', 'Continue'),
  finish: words('סיום השיעור', 'Finish lesson'),
  right: words('נכון.', 'Correct.'),
  retry: words('אפשר לנסות שוב.', 'Try again.'),
};

const finished = 'finished';
const lessons = new Map([
  [1, firstSections, words('ממערכות מספרים לשדות','From number systems to fields')],
  [2, secondSections, words('חילוק עם שארית, מערכות השאריות ומציין של שדה','Division with remainder, residue systems and field characteristic')],
  [3, thirdSections, words('מערכות משוואות לינאריות ואלגוריתם הדירוג של גאוס','Linear systems and Gaussian elimination')],
  [4, fourthSections, words('קיום ויחידות של הצורה המדורגת הקנונית','Existence and uniqueness of reduced row echelon form'), fourthFormulas],
  [5, fifthSections, words('כפל מטריצות, מטריצות אלמנטריות ומטריצות הפיכות','Matrix multiplication, elementary matrices and inverses'), fifthFormulas],
  [6, sixthSections, words('שחלוף, פעולות עמודה אלמנטריות ועקבה','Transpose, elementary column operations and trace'), sixthFormulas],
].map(([number,sections,title,formulas]) => [number, {
  number, sections, title, formulas, paragraphs:sections.flatMap(s => s.pages), storageKey:'uni.la.private-lesson.' + number,
  chapterExercises:new Map(sections.map(s => [s.pages.at(-1).id,[...new Set(s.pages.flatMap(p => p.activities || []))]])),
}]));

function readProgress({storageKey,paragraphs,number}) {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Storage is optional. */ }
  const answers = {};
  const oldQuestions = { 'mul-assoc':'multiply-laws', 'unique-proof':'unique-zero', 'zero-cancel':'multiply-zero', 'clock-counterexample':'zero-divisors' };
  for (const p of paragraphs) {
    if (!p.quiz) continue;
    const key = p.quizKey || p.id;
    const oldId = number === 1 && saved?.edition !== 2 ? oldQuestions[p.id] || key : key;
    const answer = saved?.answers?.[oldId];
    if (Number.isInteger(answer) && answer >= 0 && answer < p.quiz.choices.length) answers[key] = answer;
  }
  const known = (saved?.step === finished && saved?.edition === 2) || paragraphs.some(p => p.id === saved?.step);
  const step = known ? saved.step : paragraphs[0].id;
  const index = step === finished ? paragraphs.length : paragraphs.findIndex(p => p.id === step);
  const through = Math.min(paragraphs.length, Math.max(index, Number.isInteger(saved?.through) ? saved.through : 0));
  return { edition: 2, step, through, answers, opened: saved?.opened || (saved?.open && known ? {[step]:true} : {}), revealed: saved?.revealed || {}, operations:operationsDraft(saved?.operations) };
}

export function privateLessonLink(number = 1) {
  return lessons.has(number) ? `<a class="tutor-entry" href="#/private-lesson/${number}">${esc(L(text.name))} · ${label('שיעור '+number,'Lesson '+number)}</a>` : '';
}

const lessonUrl = (number,id) => '#/private-lesson/' + number + '?step=' + encodeURIComponent(id);
const exerciseAnchor = (step,id) => 'practice-' + step + '-' + id;
const exerciseUrl = (id,step,number) => '#/play/' + encodeURIComponent(id) + '?tutor=' + encodeURIComponent(step) + (number === 1 ? '' : '&lecture=' + number);

export function exerciseSequence(activity, sourceStep, number = 1) {
  if (!sourceStep || !lessons.has(number)) return null;
  if (number === 1 && activity === 'unique-additive-neutral' && ['unique-zero','unique-proof'].includes(sourceStep)) {
    return {nextUrl:lessonUrl(1,'unique-proof'), nextLabel:label('המשך להוכחה בשיעור','Continue to the proof in the lesson'), backUrl:lessonUrl(1,'unique-zero')+'&exercise='+activity};
  }
  const {paragraphs,chapterExercises,sections} = lessons.get(number);
  const last = paragraphs.at(-1).id;
  // Older links to a closing exercise pointed to its paragraph before the list was grouped.
  const closing = sourceStep === last || (number === 1 && sections.at(-1).pages.some(p => p.id === sourceStep && p.activities?.includes(activity)));
  const end = closing ? last : sourceStep;
  const ids = chapterExercises.get(end);
  const index = ids?.indexOf(activity) ?? -1;
  if (index < 0) return null;
  const next = ids[index+1];
  const nextLecture = closing && lessons.has(number+1);
  const nextUrl = next ? exerciseUrl(next,end,number) : nextLecture ? '#/private-lesson/'+(number+1)
    : lessonUrl(number,paragraphs[paragraphs.findIndex(p => p.id === end)+1]?.id ?? finished);
  const nextLabel = next ? label('המשך לתרגיל '+(index+2),'Continue to exercise '+(index+2))
    : nextLecture ? label('המשך לשיעור פרטי '+(number+1),'Continue to private lesson '+(number+1)) : label('המשך בשיעור','Continue the lesson');
  const backUrl = lessonUrl(number,end) + '&exercise=' + encodeURIComponent(activity);
  return {
    position: label((closing ? 'תרגיל סיכום ' : 'תרגיל ')+(index+1)+' מתוך '+ids.length, (closing ? 'Review exercise ' : 'Exercise ')+(index+1)+' of '+ids.length),
    nextUrl, nextLabel, backUrl, prevUrl:index > 0 ? exerciseUrl(ids[index-1],end,number) : '',
  };
}

export function nextLessonUrl(activity, sourceStep, number = 1) {
  // A guided proof may also be launched from the theorem just before it.
  if (!activity || !lessons.has(number)) return '';
  const sequence = exerciseSequence(activity,sourceStep,number);
  if (sequence) return sequence.nextUrl;
  const {paragraphs,chapterExercises} = lessons.get(number);
  const guided = paragraphs.findIndex(p => p.guided === activity);
  const chapterEnd = chapterExercises.get(sourceStep)?.includes(activity);
  const index = chapterEnd ? paragraphs.findIndex(p => p.id === sourceStep)
    : guided >= 0 ? guided : paragraphs.findIndex(p => p.id === sourceStep && p.activities?.includes(activity));
  return index < 0 ? '' : lessonUrl(number,paragraphs[index + 1]?.id ?? finished);
}

export function privateLessonReturn(step, activity, number = 1) {
  if (!lessons.has(number)) return '';
  const {paragraphs,chapterExercises} = lessons.get(number);
  if (activity === 'unique-additive-neutral' && number === 1 && step === 'unique-proof') step = 'unique-zero';
  const atEnd = chapterExercises.get(step)?.includes(activity);
  const page = paragraphs.find(p => p.id === step && (atEnd || p.inlineProof === activity || p.activities?.includes(activity)));
  if (!page) return '';
  const href = lessonUrl(number,step) + (atEnd || page.inlineProof === activity ? '&exercise=' + encodeURIComponent(activity) : '');
  return `<a data-return-link href="${esc(href)}">${label('חזרה לשיעור הפרטי','Return to the private lesson')} · ${md(L(page.title))}</a>`;
}

function contents(current, {sections,number}) {
  return `<details class="tutor-contents"><summary>${esc(L(words('תוכן השיעור', 'Lecture contents')))}</summary>
    <ol>${sections.map(s => `<li><a href="${lessonUrl(number,s.pages[0].id)}">${esc(L(s.title))}</a>
    ${s.pages.some(p => p.id === current) ? `<ul>${s.pages.map(p => `<li><a href="${lessonUrl(number,p.id)}"${p.id === current ? ' aria-current="step"' : ''}>${md(L(p.title))}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ol></details>`;
}

function numberLine(step) {
  if (step !== 'naturals' && step !== 'integers') return '';
  const values = step === 'naturals' ? [0, 1, 2, 3, 4, 5] : [-2, -1, 0, 1, 2, 3];
  return `<div class="tutor-axis" dir="ltr" aria-hidden="true">${values.map(n =>
    `<span class="${step === 'naturals' && n === 0 ? 'outside' : ''}">${n}</span>`).join('')}</div>`;
}

function board(p) {
  if (!p.formula) return '';
  const lines = Array.isArray(p.formula) ? p.formula : [p.formula];
  return `<div class="tutor-board" dir="ltr">${lines.map(f => `<div>${notation(f)}</div>`).join('')}${numberLine(p.id)}</div>`;
}

function notation(s) {
  return mathText(s).replace(/([01])([ℂℝꜰ])/gu, (_, n, field) => n + '<sub>' + (field === 'ꜰ' ? 'F' : field) + '</sub>');
}

function proofLines(lines) {
  return `<ol class="tutor-proof">${lines.map(([formula, reason]) => `<li>
    <div dir="ltr">${notation(formula)}</div><p>${md(L(reason))}</p></li>`).join('')}</ol>`;
}

function feedback(quiz, index) {
  if (index === undefined) return '';
  const correct = index === quiz.correct;
  return `<strong>${esc(L(correct ? text.right : text.retry))}</strong> ${md(L(correct ? quiz.explanation : quiz.hint))}`;
}

const choiceText = value => typeof value === 'string' ? `<bdi dir="ltr">${mathText(value)}</bdi>` : md(L(value));
const label = (he, en) => esc(L(words(he,en)));
function question(p,state) {
  const q = p.quiz, key = p.quizKey || p.id, chosen = state.answers[key], visible = state.opened[key];
  return `<h3 id="prompt-${p.id}">${md(L(q.prompt))}</h3>
    <div class="tutor-options" role="group" aria-labelledby="prompt-${p.id}" ${visible ? '' : 'hidden'}>
      ${q.choices.map((opt,i) => `<button type="button" data-answer="${i}" aria-pressed="${chosen === i}">${choiceText(opt)}</button>`).join('')}
    </div>
    <div class="tutor-feedback" role="status">${visible ? feedback(q,chosen) : ''}</div>
    ${!visible ? `<button type="button" class="tutor-practice" data-action="practice">${esc(L(text.practice))}</button>` : ''}
    ${state.revealed[key] ? `<div class="tutor-answer"><strong>${label('התשובה','Answer')} · ${choiceText(q.choices[q.correct])}</strong><p>${md(L(q.explanation))}</p></div>`
      : `<button type="button" class="tutor-skip" data-action="reveal">${label('דלג והצג את התשובה','Skip and show the answer')}</button>`}`;
}

function assignment(id, paragraph, activities, number, lessonNumber) {
  const q = activities.get(id);
  return `<li><a id="${exerciseAnchor(paragraph,id)}" href="${esc(exerciseUrl(id,paragraph,lessonNumber))}">${label('לתרגיל '+number+' לחץ כאן','Open exercise '+number)} · ${md(L(q.title))}</a>
    <details class="tutor-solution"><summary>${label('דלג על התרגול והצג פתרון','Skip practice and show the solution')}</summary>
    ${q.model ? proofModel(q) : workbookSolution(q)}</details></li>`;
}

function paragraphSection(p, activities, lesson, state) {
  const section = lesson.sections.find(s => s.pages.includes(p));
  const exercises = lesson.chapterExercises.get(p.id);
  return `<section class="tutor-paragraph" data-paragraph="${p.id}" aria-labelledby="title-${p.id}">
    ${p === section.pages[0] ? `<h2 class="tutor-chapter" tabindex="-1">${md(L(section.title))}</h2>` : ''}
    <h3 class="tutor-topic" id="title-${p.id}" tabindex="-1">${p.ref ? `<bdi dir="ltr">${esc(p.ref)}</bdi> · ` : ''}${md(L(p.title))}</h3>
    ${p.goal ? '<p class="tutor-body">'+md(L(p.goal))+'</p>' : ''}
    ${p.blocks ? lectureBlocks(p.blocks,lesson.formulas,L(p.title)) : '<p class="tutor-body">'+md(L(p.body))+'</p>'}
    ${p.proofContext ? '<p class="tutor-body">'+md(L(p.proofContext))+'</p>' : ''}${board(p)}${definitionNote(p.glossary)}
    ${p.derivation ? proofLines(p.derivation) : ''}
    ${p.inlineProof ? `<a class="tutor-entry" id="${exerciseAnchor(p.id,p.inlineProof)}" href="${esc(exerciseUrl(p.inlineProof,p.id,lesson.number))}">${label('הוכיחו בעצמכם בטבלת טענה ונימוק','Try the proof in a claim–reason table')}</a>` : ''}
    ${p.guided ? `<div data-reading-proof="${p.guided}"></div>` : ''}
    ${p.tables ? `<div class="tutor-tables">${p.tables.map(id => id === 'operations' ? `<div class="operations-practice">${operationsPractice(state.operations)}</div>` : lectureTable(id)).join('')}</div>` : ''}
    ${p.figure ? lectureFigure(p.figure) : ''}
    ${p.note ? `<p class="tutor-note">${md(L(p.note))}</p>` : ''}
    ${p.solution ? `<details class="tutor-solution"><summary>${label('הצגת פתרון מלא','Show worked solution')}</summary>${proofLines(p.solution)}</details>` : ''}
    ${p.quiz ? `<div class="tutor-question">${question(p,state)}</div>` : ''}
    ${exercises?.length ? `<div class="tutor-assignment"><h3>${p === lesson.paragraphs.at(-1) ? label('תרגילי סיכום לשיעור '+lesson.number,'Lesson '+lesson.number+' review exercises') : label('תרגילים לסיום הנושא','End-of-topic exercises')+' · '+md(L(section.title))}</h3>
      <ol role="list">${exercises.map((id,i) => assignment(id,p.id,activities,i+1,lesson.number)).join('')}</ol></div>` : ''}
  </section>`;
}

function nextButton({paragraphs,number,chapterExercises},state) {
  if (state.through >= paragraphs.length - 1 && (lessons.has(number+1) || state.through < paragraphs.length)) {
    const end = paragraphs.at(-1).id;
    const first = chapterExercises.get(end)[0];
    return `<p id="tutor-end" tabindex="-1">${label('סוף סיכום שיעור '+number,'End of the Lesson '+number+' notes')} ∎</p>
      <a class="tutor-next" data-start-review href="${esc(exerciseUrl(first,end,number))}">${label('התחילו בתרגיל סיכום 1','Start review exercise 1')}</a>
      ${lessons.has(number+1) ? '<a href="#/private-lesson/'+(number+1)+'">'+label('דלג על התרגילים והמשך לשיעור פרטי '+(number+1),'Skip the exercises and continue to private lesson '+(number+1))+'</a>' : '<a href="'+lessonUrl(number,finished)+'">'+label('סיום ללא תרגול','Finish without practice')+'</a>'}
      <a href="${lessonUrl(number,paragraphs[0].id)}">${label('לתחילת הסיכום','Back to the start')}</a>`;
  }
  return state.through === paragraphs.length
    ? `<p id="tutor-end" tabindex="-1">${label('סוף סיכום שיעור '+number,'End of the Lesson '+number+' notes')} ∎</p>
      ${lessons.has(number+1) ? `<a class="tutor-next" href="#/private-lesson/${number+1}">${label('המשך לשיעור פרטי '+(number+1),'Continue to private lesson '+(number+1))}</a>` : ''}
      <a href="${lessonUrl(number,paragraphs[0].id)}">${label('לתחילת הסיכום','Back to the start')}</a>`
    : `<button type="button" class="tutor-next" data-action="next">${esc(L(state.through === paragraphs.length - 1 ? text.finish : text.next))}</button>`;
}

export function bindPrivateLesson(root, stepId, activities, exerciseId, number = 1) {
  const lesson = lessons.get(number);
  const {paragraphs,chapterExercises} = lesson;
  const state = lesson.state ??= readProgress(lesson);
  function saveProgress() {
    try { localStorage.setItem(lesson.storageKey, JSON.stringify(state)); } catch { /* Storage is optional. */ }
  }
  const requested = stepId === finished ? paragraphs.length : paragraphs.findIndex(p => p.id === stepId);
  if (requested >= 0) {
    state.step = stepId;
    state.through = Math.max(state.through, requested);
    saveProgress();
  }
  root.innerHTML = `<header class="tutor-heading"><a href="#/lesson/${number}">${label('שיעור '+number,'Lesson '+number)}</a>
    <h1 id="tutor-title">${label('סיכום שיעור '+number,'Lesson '+number+' notes')} · ${esc(L(lesson.title))}</h1>
    ${contents(state.step,lesson)}</header><article class="tutor-sheet">
      <div data-paragraphs>${paragraphs.slice(0,state.through+1).map(p => paragraphSection(p,activities,lesson,state)).join('')}</div></article>
    <nav class="tutor-links" aria-label="${label('ניווט בשיעור','Lesson navigation')}">
      <div class="tutor-actions">${nextButton(lesson,state)}</div>
      <a href="#/lesson/${number}">${label('לשיעור '+number+' המלא','Full lecture notes')}</a></nav>`;
  function bindProof(container) {
    for (const proof of container.querySelectorAll('[data-reading-proof]')) {
      const id = proof.dataset.readingProof;
      bindWorkbook(proof, activities.get(id), {continueUrl:nextLessonUrl(id,undefined,number)});
    }
  }
  bindProof(root);
  root.onkeydown = navigateTable;
  root.onchange = ({target}) => {
    if (!target.matches('[data-op-cell]')) return;
    const draft = state.operations;
    draft.marks[Number(target.dataset.opCell)] = target.value;
    if (draft.checked) {
      draft.checked = false;
      const box = target.closest('.operations-practice');
      box.innerHTML = operationsPractice(draft);
      box.querySelector(`[data-op-cell="${target.dataset.opCell}"]`).focus({preventScroll:true});
    }
    saveProgress();
  };
  function focusStep() {
    const target = state.step === stepId && (chapterExercises.get(stepId)?.includes(exerciseId) || (exerciseId && paragraphs.find(p => p.id === stepId)?.inlineProof === exerciseId))
      ? root.querySelector('#' + exerciseAnchor(stepId,exerciseId))
      : root.querySelector(state.step === finished ? '#tutor-end' : '#title-' + state.step);
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'start'});
  }
  function scrollAfterContinue() {
    const section = root.querySelector(`[data-paragraph="${state.step}"]`);
    const heading = section?.querySelector('.tutor-chapter, .tutor-topic') || root.querySelector('#tutor-end');
    heading?.focus({preventScroll:true});
    const previous = section?.previousElementSibling;
    if (!previous) {
      heading?.scrollIntoView({block:'nearest'});
      return;
    }
    const bar = document.getElementById('topbar');
    const headerHeight = bar && getComputedStyle(bar).position === 'sticky' ? bar.offsetHeight : 0;
    const returnHeight = document.querySelector('.link-return:not([hidden])')?.offsetHeight || 0;
    const lineHeight = parseFloat(getComputedStyle(previous.lastElementChild).lineHeight);
    const readingTop = previous.getBoundingClientRect().bottom - 2 * lineHeight - headerHeight - returnHeight;
    const scrollTop = window.scrollY + readingTop;
    // Leave enough room below short passages to align them at the same reading position.
    root.style.minBlockSize = `calc(100dvh + ${Math.ceil(readingTop - root.getBoundingClientRect().top)}px)`;
    window.scrollTo({top:scrollTop, behavior:'instant'});
  }
  root.onclick = event => {
    if (event.target.closest('a[data-start-review]')) {
      state.step = finished;
      state.through = paragraphs.length;
      saveProgress();
    }
    const link = event.target.closest('a[data-lesson-continue]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      if (link.hash === location.hash) {
        event.preventDefault();
        scrollAfterContinue();
      } else {
        lesson.continueTo = link.hash;
      }
      return;
    }
    const button = event.target.closest('button');
    if (!button || button.closest('[data-reading-proof]')) return;
    if (button.dataset.opAction) {
      const action = button.dataset.opAction, draft = state.operations;
      draft.checked = action === 'check';
      draft.revealed = action === 'reveal';
      saveProgress();
      const box = button.closest('.operations-practice');
      box.innerHTML = operationsPractice(draft);
      const focus = box.querySelector('[aria-invalid="true"]') || (action === 'retry' && box.querySelector('select')) || box.querySelector('[role="status"]');
      focus.focus();
      return;
    }
    const action = button.dataset.action;
    if (action === 'next') {
      if (state.through >= paragraphs.length) return;
      state.through++;
      const next = paragraphs[state.through];
      state.step = next?.id ?? finished;
      saveProgress();
      history.replaceState(history.state, '', lessonUrl(number,state.step));
      if (next) {
        const body = root.querySelector('[data-paragraphs]');
        body.insertAdjacentHTML('beforeend', paragraphSection(next,activities,lesson,state));
        if (next.guided) bindProof(body.lastElementChild);
      }
      root.querySelector('.tutor-actions').innerHTML = nextButton(lesson,state);
      // Keep the contents current without closing it while the student reads.
      const toc = root.querySelector('.tutor-contents');
      const open = toc.open;
      toc.outerHTML = contents(state.step,lesson);
      root.querySelector('.tutor-contents').open = open;
      scrollAfterContinue();
      return;
    }
    const block = button.closest('[data-paragraph]');
    const p = paragraphs.find(p => p.id === block?.dataset.paragraph);
    if (!p?.quiz) return;
    const key = p.quizKey || p.id;
    if (action === 'reveal') state.revealed[key] = true;
    else if (action === 'practice') state.opened[key] = true;
    else if (button.hasAttribute('data-answer')) state.answers[key] = Number(button.dataset.answer);
    else return;
    saveProgress();
    const box = block.querySelector('.tutor-question');
    box.innerHTML = question(p,state);
    const focus = action === 'reveal' ? box.querySelector('.tutor-answer') :
      box.querySelector('[aria-pressed="true"]') || box.querySelector('[data-answer]');
    if (focus) { if (action === 'reveal') focus.tabIndex = -1; focus.focus({preventScroll:true}); }
  };
  // The router controls scrolling after it has mounted the full page.
  const continued = lesson.continueTo === lessonUrl(number,state.step);
  delete lesson.continueTo;
  if (continued) return scrollAfterContinue;
  return state.step === paragraphs[0].id ? null : focusStep;
}
