import { esc, L, lang, md } from '../assets/js/shell.js';
import { paragraphs, words } from './private-lesson-1.js';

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
  for (const p of paragraphs) {
    const answer = saved?.answers?.[p.id];
    if (Number.isInteger(answer) && answer >= 0 && answer < p.quiz.choices.length) answers[p.id] = answer;
  }
  const known = saved?.step === finished || paragraphs.some(p => p.id === saved?.step);
  return { step: known ? saved.step : paragraphs[0].id, open: known && saved.open === true, answers };
}

function saveProgress() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Keep the lesson usable in memory. */ }
}

export function privateLessonLink() {
  return `<a class="tutor-entry" href="#/private-lesson/1">${esc(L(text.name))} · ${esc(L(text.lesson))}</a>`;
}

function numberLine(step) {
  if (step !== 'naturals' && step !== 'integers') return '';
  const values = step === 'naturals' ? [0, 1, 2, 3, 4, 5] : [-2, -1, 0, 1, 2, 3];
  return `<div class="tutor-axis" dir="ltr" aria-hidden="true">${values.map(n =>
    `<span class="${step === 'naturals' && n === 0 ? 'outside' : ''}">${n}</span>`).join('')}</div>`;
}

function board(p) {
  const lines = Array.isArray(p.formula) ? p.formula : [p.formula];
  return `<div class="tutor-board" dir="ltr">${lines.map(f => `<div>${esc(f)}</div>`).join('')}${numberLine(p.id)}</div>`;
}

function feedback(quiz, index) {
  if (index === undefined) return '';
  const correct = index === quiz.correct;
  return `<strong>${esc(L(correct ? text.right : text.retry))}</strong> ${md(L(correct ? quiz.explanation : quiz.hint))}`;
}

function paragraphPage(p, index) {
  const q = p.quiz;
  const answer = state.answers[p.id];
  const counter = lang() === 'he' ? `פסקה ${index + 1} מתוך ${paragraphs.length}` : `Paragraph ${index + 1} of ${paragraphs.length}`;
  return `<div class="tutor-sheet">
    <div class="tutor-progress"><span>${counter}</span><progress value="${index + 1}" max="${paragraphs.length}" aria-label="${counter}"></progress></div>
    <h1 id="tutor-title" tabindex="-1">${esc(L(p.title))}</h1>
    <p class="tutor-body">${md(L(p.body))}</p>
    ${board(p)}
    <section class="tutor-question" aria-labelledby="tutor-prompt">
      <h2 id="tutor-prompt">${md(L(q.prompt))}</h2>
      <div class="tutor-options" role="group" aria-labelledby="tutor-prompt" ${state.open ? '' : 'hidden'}>
        ${q.choices.map((option, i) => `<button type="button" data-answer="${i}" aria-pressed="${answer === i}">${typeof option === 'string' ? `<bdi dir="ltr">${esc(option)}</bdi>` : md(L(option))}</button>`).join('')}
      </div>
      <div class="tutor-feedback" role="status" ${state.open && answer !== undefined ? `data-correct="${answer === q.correct}"` : ''}>${state.open ? feedback(q, answer) : ''}</div>
      <div class="tutor-actions">
        ${state.open ? '' : `<button type="button" class="tutor-practice" data-action="practice">${esc(L(text.practice))}</button>`}
        <button type="button" class="tutor-next" data-action="next">${esc(L(index === paragraphs.length - 1 ? text.finish : text.next))}</button>
      </div>
    </section>
  </div>
  <div class="tutor-links">
    ${index > 0 ? `<button type="button" data-action="back">${esc(L(text.previous))}</button>` : ''}
    <a href="#/lesson/1">${esc(L(text.source))}</a>
  </div>`;
}

function completionPage() {
  const attempts = Object.keys(state.answers).length;
  const score = paragraphs.filter(p => p.quiz.correct === state.answers[p.id]).length;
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

export function bindPrivateLesson(root) {
  state ??= readProgress();
  function draw() {
    const index = paragraphs.findIndex(p => p.id === state.step);
    root.innerHTML = `<div class="tutor-heading">
      <a href="#/lesson/1">${esc(L(text.lesson))}</a><span aria-hidden="true"> / </span>${esc(L(text.name))}
    </div>${state.step === finished ? completionPage() : paragraphPage(paragraphs[index], index)}`;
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
    draw();
    root.querySelector('#tutor-title').focus();
  };
}
