import { L, esc } from '../../assets/js/shell.js';
import { QUESTIONS } from './questions.js';
import { proofCard, viewPlayList } from './play.js';
import { eliminations, eliminationProgress } from './elimination-view.js';
import { workbookProgress } from './workbook-view.js';

// Source parts supply the order and lesson for worksheets and quizzes.
// Standalone lecture exercises follow the worksheet activities of their lesson.
export function practiceGroups(lessons, sheets, calculations) {
  const parts = new Map();
  for (const sheet of sheets) for (const part of sheet.parts) {
    parts.set(sheet.id + '/' + part.id, {order:parts.size, lesson:Number(part.stage.replace('les',''))});
  }
  const groups = new Map(lessons.map(lesson => [lesson.n, {...lesson, activities:[]}]));
  for (const [type, questions] of [['proof', QUESTIONS], ['workbook', calculations], ['elimination', eliminations]]) {
    for (const question of questions) {
      const part = parts.get(question.sheet + '/' + question.part);
      const group = groups.get(question.lesson ?? part?.lesson);
      if (group) group.activities.push({question, type, order:part?.order ?? parts.size});
    }
  }
  for (const group of groups.values()) group.activities.sort((a,b) => a.order - b.order);
  return [...groups.values()];
}

function activityCard({question, type}) {
  if (type === 'proof') return proofCard(question);
  const status = type === 'elimination' ? eliminationProgress(question) : workbookProgress(question);
  return `<a class="card" href="#/play/${esc(question.id)}">
    <span class="num">${esc(L(question.source))}</span><h3>${esc(L(question.title))}</h3>
    ${status ? `<div class="meta"><span class="badge">${esc(status)}</span></div>` : ''}
  </a>`;
}

export function practiceIndex(lessons, sheets, calculations, filter) {
  const groups = practiceGroups(lessons, sheets, calculations);
  const selected = groups.find(group => String(group.n) === filter);
  const byLesson = L({he:'תרגול לפי שיעור', en:'Practice by lesson'});
  const all = L({he:'כל השיעורים', en:'All lessons'});
  const label = g => L({he:'שיעור', en:'Lesson'}) + ' ' + g.n + ' · ' + L(g.title);
  const nav = `<nav class="lesson-topics" aria-labelledby="practice-topics">
    <div class="section-head"><h2 id="practice-topics">${esc(byLesson)}</h2>
      <a href="#/play"${!selected ? ' aria-current="page"' : ''}>${esc(all)} (${groups.reduce((n,g) => n + g.activities.length, 0)})</a></div>
    <ul>${groups.map(g => `<li><a href="#/play?lesson=${g.n}"${g === selected ? ' aria-current="page"' : ''}>${esc(label(g))} (${g.activities.length})</a></li>`).join('')}</ul>
  </nav>`;
  const sections = (selected ? [selected] : groups).map(g =>
    `<section class="section" aria-labelledby="practice-lesson-${g.n}"><div class="wrap">
      <div class="section-head"><h2 id="practice-lesson-${g.n}">${esc(label(g))}</h2></div>
      <div class="grid">${g.activities.map(activityCard).join('')}</div>
    </div></section>`).join('');
  return viewPlayList(nav, sections);
}
