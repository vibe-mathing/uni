import { esc, L, lang, md } from '../assets/js/shell.js';
import { words } from './game/workbook-items.js';
import { paragraphs, sections } from './private-lecture.js';
import { lectureFigure, lectureTable } from './private-lecture-figures.js';

const text = {
  name: words('שיעור פרטי', 'Private lesson'),
  lesson: words('שיעור 1', 'Lesson 1'),
  source: words('לשיעור 1 המלא', 'Full lecture notes'),
  practice: words('תרגל', 'Practice'),
  next: words('המשך', 'Continue'),
  previous: words('הפסקה הקודמת', 'Previous paragraph'),
  finish: words('סיום השיעור', 'Finish lesson'),
  finished: words('סיימת את שיעור 1', 'You finished Lesson 1'),
  right: words('נכון.', 'Correct.'),
  retry: words('אפשר לנסות שוב.', 'Try again.'),
  review: words('קריאה חוזרת מההתחלה', 'Read again from the beginning'),
};

const storageKey = 'uni.la.private-lesson.1';
const finished = 'finished';
let state;

function readProgress() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Storage is optional. */ }
  const answers = {};
  const oldQuestions = { 'mul-assoc':'multiply-laws', 'unique-proof':'unique-zero', 'zero-cancel':'multiply-zero', 'clock-counterexample':'zero-divisors' };
  for (const p of paragraphs) {
    if (!p.quiz) continue;
    const oldId = saved?.edition === 2 ? p.id : oldQuestions[p.id] || p.id;
    const answer = saved?.answers?.[oldId];
    if (Number.isInteger(answer) && answer >= 0 && answer < p.quiz.choices.length) answers[p.id] = answer;
  }
  const known = (saved?.step === finished && saved?.edition === 2) || paragraphs.some(p => p.id === saved?.step);
  return { edition: 2, step: known ? saved.step : paragraphs[0].id, open: known && saved.open === true, answers };
}

function saveProgress() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Keep the lesson usable in memory. */ }
}

export function privateLessonLink() {
  return `<a class="tutor-entry" href="#/private-lesson/1">${esc(L(text.name))} · ${esc(L(text.lesson))}</a>`;
}

const lessonUrl = id => '#/private-lesson/1?step=' + encodeURIComponent(id);

export function privateLessonReturn(step, activity) {
  const page = paragraphs.find(p => p.id === step && p.activities?.includes(activity));
  return page ? `<div class="wrap tutor-return"><a href="${lessonUrl(page.id)}">${esc(L(words('חזרה לשיעור הפרטי', 'Return to the private lesson')))} · ${esc(L(page.title))}</a></div>` : '';
}

function contents(current) {
  return `<details class="tutor-contents"><summary>${esc(L(words('תוכן השיעור', 'Lecture contents')))}</summary>
    <ol>${sections.map(s => `<li><a href="${lessonUrl(s.pages[0].id)}">${esc(L(s.title))}</a>
    ${s.pages.some(p => p.id === current) ? `<ul>${s.pages.map(p => `<li><a href="${lessonUrl(p.id)}"${p.id === current ? ' aria-current="step"' : ''}>${esc(L(p.title))}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ol></details>`;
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
  return esc(s).replace(/([01])([ℂℝꜰ])/gu, (_, n, field) => n + '<sub>' + (field === 'ꜰ' ? 'F' : field) + '</sub>');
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

function paragraphPage(p, index, activities) {
  const q = p.quiz;
  const answer = state.answers[p.id];
  const counter = lang() === 'he' ? `פסקה ${index + 1} מתוך ${paragraphs.length}` : `Paragraph ${index + 1} of ${paragraphs.length}`;
  return `<div class="tutor-sheet">
    <div class="tutor-progress"><span>${counter}</span><progress value="${index + 1}" max="${paragraphs.length}" aria-label="${counter}"></progress></div>
    <p class="tutor-section-name">${esc(L(sections.find(s => s.pages.includes(p)).title))}${p.ref ? ` · <bdi dir="ltr">${esc(p.ref)}</bdi>` : ''}</p>
    <h1 id="tutor-title" tabindex="-1">${md(L(p.title))}</h1>
    <p class="tutor-body">${md(L(p.body))}</p>
    ${p.derivation ? proofLines(p.derivation) : ''}
    ${board(p)}
    ${p.tables ? `<div class="tutor-tables">${p.tables.map(lectureTable).join('')}</div>` : ''}
    ${p.figure ? lectureFigure(p.figure) : ''}
    ${p.note ? `<p class="tutor-note">${md(L(p.note))}</p>` : ''}
    ${p.activities ? `<div class="tutor-assignment"><strong>${esc(L(words('תרגול עצמאי', 'Independent practice')))}</strong>
      ${p.activities.map(id => `<a class="tutor-practice" href="#/play/${esc(id)}?tutor=${encodeURIComponent(p.id)}">${md(L(activities.get(id).title))}</a>`).join('')}</div>` : ''}
    ${p.solution ? `<details class="tutor-solution"><summary>${esc(L(words('הצגת פתרון מלא', 'Show worked solution')))}</summary>${proofLines(p.solution)}</details>` : ''}
    ${q ? `
    <section class="tutor-question" aria-labelledby="tutor-prompt">
      <h2 id="tutor-prompt">${md(L(q.prompt))}</h2>
      <div class="tutor-options" role="group" aria-labelledby="tutor-prompt" ${state.open ? '' : 'hidden'}>
        ${q.choices.map((option, i) => `<button type="button" data-answer="${i}" aria-pressed="${answer === i}">${typeof option === 'string' ? `<bdi dir="ltr">${esc(option)}</bdi>` : md(L(option))}</button>`).join('')}
      </div>
      <div class="tutor-feedback" role="status" ${state.open && answer !== undefined ? `data-correct="${answer === q.correct}"` : ''}>${state.open ? feedback(q, answer) : ''}</div>
    </section>` : ''}
    <div class="tutor-actions">
      ${q && !state.open ? `<button type="button" class="tutor-practice" data-action="practice">${esc(L(text.practice))}</button>` : ''}
      <button type="button" class="tutor-next" data-action="next">${esc(L(index === paragraphs.length - 1 ? text.finish : text.next))}</button>
    </div>
  </div>
  <div class="tutor-links">
    ${index > 0 ? `<button type="button" data-action="back">${esc(L(text.previous))}</button>` : ''}
    <a href="#/lesson/1">${esc(L(text.source))}</a>
  </div>`;
}

function completionPage() {
  const attempts = Object.keys(state.answers).length;
  const score = paragraphs.filter(p => p.quiz && p.quiz.correct === state.answers[p.id]).length;
  const count = lang() === 'he' ? `ענית נכון על ${score} מתוך ${attempts} השאלות שניסית.`
    : `You answered ${score} of the ${attempts} questions you tried correctly.`;
  return `<div class="tutor-sheet">
    <h1 id="tutor-title" tabindex="-1">${esc(L(text.finished))}</h1>
    ${attempts ? `<p class="tutor-body">${esc(count)}</p>` : ''}
    <h2>${esc(L(words('תרגול מתוך הקורס', 'Practice from the course')))}</h2>
    <ul class="tutor-exercises">
      <li><a href="#/play/zero-mul">${esc(L(words('הוכחה מהשיעור · כפל באפס', 'Lecture proof · Multiplying by zero')))}</a></li>
      <li><a href="#/play/ex1-4a">${esc(L(words('תרגיל 1, שאלה 4א · חשבון במרוכבים', 'Sheet 1, question 4a · Complex arithmetic')))}</a></li>
    </ul>
    <button type="button" class="tutor-next" data-action="review">${esc(L(text.review))}</button>
  </div>
  <div class="tutor-links"><button type="button" data-action="back">${esc(L(text.previous))}</button><a href="#/lesson/1">${esc(L(text.source))}</a></div>`;
}

export function bindPrivateLesson(root, stepId, activities) {
  state ??= readProgress();
  if (stepId !== state.step && (stepId === finished || paragraphs.some(p => p.id === stepId))) {
    state.step = stepId;
    state.open = false;
    saveProgress();
  }
  function draw() {
    const index = paragraphs.findIndex(p => p.id === state.step);
    root.innerHTML = `<div class="tutor-heading">
      <span><a href="#/lesson/1">${esc(L(text.lesson))}</a> / ${esc(L(text.name))}</span>
      ${contents(state.step)}</div>${state.step === finished ? completionPage() : paragraphPage(paragraphs[index], index, activities)}`;
  }
  draw();
  root.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const index = state.step === finished ? paragraphs.length : paragraphs.findIndex(p => p.id === state.step);
    if (button.hasAttribute('data-answer')) {
      const chosen = Number(button.dataset.answer);
      const p = paragraphs[index];
      state.answers[p.id] = chosen;
      saveProgress();
      root.querySelectorAll('[data-answer]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      const status = root.querySelector('.tutor-feedback');
      status.dataset.correct = String(chosen === p.quiz.correct);
      status.innerHTML = feedback(p.quiz, chosen);
      return;
    }
    if (button.dataset.action === 'practice') {
      state.open = true;
      saveProgress();
      draw();
      const selected = root.querySelector('[data-answer][aria-pressed="true"]');
      (selected || root.querySelector('[data-answer]')).focus();
      return;
    }
    switch (button.dataset.action) {
      case 'next': state.step = paragraphs[index + 1]?.id ?? finished; break;
      case 'back': state.step = paragraphs[index - 1].id; break;
      case 'review': state.step = paragraphs[0].id; break;
      default: return;
    }
    state.open = false;
    saveProgress();
    history.replaceState(null, '', lessonUrl(state.step));
    draw();
    root.querySelector('#tutor-title').focus();
  };
}
