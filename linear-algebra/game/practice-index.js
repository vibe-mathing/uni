import { L, esc, md } from '../../assets/js/shell.js';
import { QUESTIONS } from './questions.js';
import { proofCard, viewPlayList } from './play.js';
import { eliminations, eliminationProgress } from './elimination-view.js';
import { workbookProgress } from './workbook-view.js';
import { MATRIX_PROOFS, matrixProofsInLesson } from './matrix-proofs.js';
import { matrixProofCard } from './matrix-proof-view.js';
import { characteristicExercises } from '../early-lessons.js';

// Source parts supply the order and lesson for worksheets and quizzes.
// Standalone lecture exercises follow the worksheet activities of their lesson.
export function practiceGroups(lessons, sheets, calculations) {
  const parts = new Map();
  for (const sheet of sheets) for (const part of sheet.parts) {
    parts.set(sheet.id + '/' + part.id, {order:parts.size, lesson:Number(part.stage.replace('les',''))});
  }
  const groups = new Map(lessons.map(lesson => [lesson.n, {...lesson, activities:[]}]));
  for (const [type, questions] of [['proof', QUESTIONS], ['matrix-proof', MATRIX_PROOFS], ['workbook', calculations], ['elimination', eliminations]]) {
    for (const question of questions) {
      const part = parts.get(question.sheet + '/' + question.part);
      const group = groups.get(question.lesson ?? part?.lesson);
      if (group) group.activities.push({question, type, order:part?.order ?? parts.size});
    }
  }
  for (const group of groups.values()) group.activities.sort((a,b) =>
    Number(characteristicExercises.includes(a.question.id)) - Number(characteristicExercises.includes(b.question.id)) || a.order - b.order);
  return [...groups.values()];
}

export function questionPager(question,groups,sequence) {
  const group = groups.find(g => g.activities.some(({question:q}) => q.id === question.id));
  if (!group) return '';
  // Keep the established proof order within each lesson. A topic sequence takes precedence.
  const order = QUESTIONS.includes(question) ? QUESTIONS.filter(q => q.lesson === group.n)
    .sort((a,b) => Number(characteristicExercises.includes(a.id)) - Number(characteristicExercises.includes(b.id)))
    : group.activities.filter(a => a.type !== 'proof').map(a => a.question);
  const index = order.findIndex(q => q.id === question.id);
  const lesson2 = '#/private-lesson/2', definition = lesson2 + '?step=characteristic';
  const destination = q => q ? characteristicExercises.includes(q.id) && !characteristicExercises.includes(question.id)
    ? definition : '#/play/'+encodeURIComponent(q.id) : '';
  const prev = sequence ? sequence.prevUrl : destination(order[index-1]);
  const next = sequence ? sequence.nextUrl : destination(order[index+1]);
  const lab = (he,en) => esc(L({he,en}));
  return `<nav class="pager question-pager" aria-label="${lab('ניווט בין שאלות','Question navigation')}">
    ${prev ? `<a data-page-prev href="${esc(prev)}">${lab('השאלה הקודמת','Previous question')}</a>` : ''}
    ${next ? `<a data-page-next ${sequence ? 'data-lesson-continue' : ''} href="${esc(next)}">${sequence?.nextLabel || (next === definition ? lab('להגדרת המציין בשיעור 2','Field characteristic in Lesson 2') : lab('השאלה הבאה','Next question'))}</a>` : ''}
    ${next === lesson2 ? '' : `<a data-page-lesson href="${lesson2}">${lab('שיעור 2','Lesson 2')}</a>`}
    ${characteristicExercises.includes(question.id) ? `<a href="${definition}">${lab('להגדרת המציין','Definition of characteristic')}</a>` : ''}
    ${sequence ? `<a href="${esc(sequence.backUrl)}">${lab('חזרה למקום בשיעור','Return to the lesson')}</a>` : `<a href="#/play">${lab('כל השאלות','All questions')}</a>`}
  </nav>`;
}

function activityCard({question, type}, sheets) {
  if (type === 'proof') return proofCard(question);
  if (type === 'matrix-proof') return matrixProofCard(question, sheets.find(s => s.id === question.sheet));
  const status = type === 'elimination' ? eliminationProgress(question) : workbookProgress(question);
  return `<a class="card" href="#/play/${esc(question.id)}">
    <span class="num">${esc(L(question.source))}</span><h3>${md(L(question.title))}</h3>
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
  const sections = (selected ? [selected] : groups).map(g => {
    const tables = matrixProofsInLesson(g);
    const others = g.activities.filter(a => a.type !== 'matrix-proof');
    return `<section class="section" aria-labelledby="practice-lesson-${g.n}"><div class="wrap">
      <div class="section-head"><h2 id="practice-lesson-${g.n}">${esc(label(g))}</h2></div>
      ${tables.length ? `<h3>${L({he:'הוכחות בטבלת טענה ונימוק', en:'Claim–reason proofs'})}</h3>
        <div class="grid">${tables.map(q => activityCard({question:q, type:'matrix-proof'}, sheets)).join('')}</div>
        <h3>${L({he:'תרגילים נוספים', en:'More exercises'})}</h3>` : ''}
      <div class="grid">${others.map(activity => activityCard(activity, sheets)).join('')}</div>
    </div></section>`;
  }).join('');
  return viewPlayList(nav, sections, !selected || selected.activities.some(a => a.type === 'proof'));
}
