// Linear Algebra 1: the course home, the lessons, the question sheets and the reason catalog.
// Data comes from data/*.json, built by tools/build-data.mjs from the Lean project.
import { L, esc, md, topbar, footer, lang } from '../assets/js/shell.js';
import { installReturnNavigation, showReturnLink, restoreClickedLink } from '../assets/js/return-navigation.js?v=reader-focus-1';
import { viewContinueProofs, viewPlay, bindPlay, gameForPart, sheetProofLink } from './game/play.js';
import { MATRIX_PROOFS, matrixProofsInLesson } from './game/matrix-proofs.js';
import { matrixProofPage, matrixProofCard, bindMatrixProof, tableLabel } from './game/matrix-proof-view.js';
import { practiceIndex, practiceGroups, questionPager } from './game/practice-index.js';
import { QUESTIONS, practiceForItem } from './game/questions.js';
import { groupLesson3 } from './lesson-3-sections.js';
import { earlyContent, earlyLinks } from './early-lessons.js';
import { earlyFigure } from './early-figures.js';
import { tutorials } from './tutorials.js';
import { groupLesson4, lesson4Key, lesson4Wording, lesson4Matrices } from './lesson-4.js';
import { groupLesson5, lesson5Key, lesson5Wording, lesson5Matrices } from './lesson-5.js';
import { groupLesson6, lesson6Key, lesson6Wording, lesson6Matrices } from './lesson-6.js';
import { lessonItemLabel } from './lesson-sections.js';
import { productConcepts } from './lesson-5-practice.js';
import { lesson4SheetConcepts } from './lesson-4-practice.js';
import { matrixGivens } from './matrix-givens.js';
import { worksheetField, systemConvention, lessonSystemText, solutionCountWording } from './system-fields.js';
import { eliminations, eliminationLink, viewElimination, bindElimination } from './game/elimination-view.js';
import { workbook } from './game/workbook.js';
import { workbookLink, workbookPage, bindWorkbook } from './game/workbook-view.js';
import { privateLessonLink, privateLessonReturn, nextLessonUrl, exerciseSequence, bindPrivateLesson } from './private-lesson.js?v=reader-focus-1';

const T = {
  course: { he: 'אלגברה לינארית 1', en: 'Linear Algebra 1' },
  home: { he: 'הקורס', en: 'Course' },
  lessons: { he: 'שיעורים', en: 'Lessons' },
  sheets: { he: 'תרגילים ובחנים', en: 'Exercises and quizzes' },
  reasons: { he: 'נימוקים', en: 'Reasons' },
  play: { he: 'תרגול', en: 'Practice' },
  playTitle: { he: 'תרגול באלגברה לינארית', en: 'Linear algebra practice' },
  playText: {
    he: 'בחרו שאלה לפי השיעור ותרגלו בניית הוכחות, פעולות שורה וחישובים.',
    en: 'Choose a question by lesson to practise proofs, row operations and calculations.',
  },
  playStart: { he: 'לתרגול', en: 'Start practising' },
  solveInGame: { he: 'לתרגול הסעיף', en: 'Practise this part' },
  uni: { he: 'אוניברסיטה', en: 'University' },
  lede: {
    he: 'כל הגדרה, משפט, טענה ומסקנה בשיעורים מנוסחים ב-Lean, וכל סעיף בתרגילים ובבחנים מוכח ב-Lean. שני המשפטים הגדולים, קיום הצורה המדורגת הקנונית ויחידותה, הוכחו במלואם.',
    en: 'Every definition, theorem, claim and corollary of the lessons is written in Lean, and every part of the exercises and quizzes is proved in Lean. The two big theorems, existence and uniqueness of the reduced echelon form, are fully proved.',
  },
  statLessons: { he: 'שיעורים', en: 'lessons' },
  statProofs: { he: 'הוכחות לתרגול', en: 'practice proofs' },
  statItems: { he: 'פריטים בשיעורים', en: 'lesson items' },
  statParts: { he: 'סעיפי שאלות', en: 'question parts' },
  statReasons: { he: 'נימוקים', en: 'reasons' },
  lesson: { he: 'שיעור', en: 'Lesson' },
  items: { he: 'פריטים', en: 'items' },
  parts: { he: 'סעיפים', en: 'parts' },
  soonNote: {
    he: 'לצד כל סעיף מופיע מתווה פתרון. בסעיפים שיש להם תרגול או ניסוח ב־Lean מופיע גם קישור מתאים.',
    en: 'Each part has a solution outline. Practice links and Lean statements appear beside the corresponding parts.',
  },
  filterAll: { he: 'הכול', en: 'All' },
  lessonSections: { he: 'נושאי השיעור', en: 'Lesson sections' },
  fullList: { he: 'הרשימה המלאה', en: 'Full list' },
  itemType: { he: 'סוג הפריט', en: 'Item type' },
  noLessonItems: { he: 'אין פריטים מהסוג שנבחר.', en: 'No items match this filter.' },
  filterDefs: { he: 'הגדרות ואקסיומות', en: 'Definitions and axioms' },
  filterThms: { he: 'משפטים וטענות', en: 'Theorems and claims' },
  filterEx: { he: 'דוגמאות ותרגילים', en: 'Examples and exercises' },
  filterNotes: { he: 'הוכחות והערות', en: 'Proofs and remarks' },
  wordingNote: { he: '', en: 'The course wording is in Hebrew.' },
  unlocks: { he: 'נימוקים שנפתחים בשיעור הזה', en: 'Reasons that unlock in this lesson' },
  practice: { he: 'שאלות על השיעור הזה', en: 'Questions on this lesson' },
  conceptPractice: { he: 'תרגול', en: 'Practice' },
  claim: { he: 'הטענה ב-Lean', en: 'The statement in Lean' },
  mainReasons: { he: 'נימוקים עיקריים', en: 'Main reasons' },
  outline: { he: 'מתווה פתרון', en: 'Solution outline' },
  outlineHe: { he: '', en: ' (in Hebrew)' },
  grading: { he: 'דירוג', en: 'Grading' },
  points: { he: 'נקודות', en: 'points' },
  search: { he: 'חיפוש נימוק: שם, משפט או מזהה', en: 'Search a reason: name, statement or id' },
  shown: { he: 'מוצגים', en: 'shown' },
  none: { he: 'לא נמצאו נימוקים.', en: 'No reasons found.' },
  reasonsLede: {
    he: 'הנימוקים שאפשר לצטט בטבלת טענה ונימוק. כל נימוק מפנה למשפט Lean, ונפתח בשיעור שבו לומדים אותו.',
    en: 'The reasons a student can cite in the claim | reason table. Each one points to a Lean theorem and unlocks in the lesson where it is taught.',
  },
  later: { he: 'בהמשך הקורס', en: 'Later in the course' },
  prev: { he: '→ הקודם', en: '← Previous' },
  next: { he: 'הבא ←', en: 'Next →' },
  notFound: { he: 'הדף לא נמצא.', en: 'Page not found.' },
};

const KIND = {
  def: { he: 'הגדרה', en: 'Definition' }, axiom: { he: 'אקסיומה', en: 'Axiom' },
  thm: { he: 'משפט', en: 'Theorem' }, claim: { he: 'טענה', en: 'Claim' },
  cor: { he: 'מסקנה', en: 'Corollary' }, fact: { he: 'עובדה', en: 'Fact' },
  example: { he: 'דוגמה', en: 'Example' }, exercise: { he: 'תרגיל', en: 'Exercise' },
  proof: { he: 'הוכחה', en: 'Proof' }, note: { he: 'הערה', en: 'Remark' },
};
const RKIND = {
  given: { he: 'נתון', en: 'Given' }, definition: { he: 'הגדרה', en: 'Definition' },
  axiom: { he: 'אקסיומה', en: 'Axiom' }, proved: { he: 'משפט', en: 'Theorem' },
  algebra: { he: 'חשבון', en: 'Computation' },
};
const RKIND_CLASS = { given: 'k-note', definition: 'k-def', axiom: 'k-axiom', proved: 'k-thm', algebra: 'k-note' };
const FILTERS = [
  { id: 'all', label: T.filterAll, kinds: null },
  { id: 'defs', label: T.filterDefs, kinds: ['def', 'axiom'] },
  { id: 'thms', label: T.filterThms, kinds: ['thm', 'claim', 'cor', 'fact'] },
  { id: 'ex', label: T.filterEx, kinds: ['example', 'exercise'] },
  { id: 'notes', label: T.filterNotes, kinds: ['proof', 'note'] },
];
const STAGES = ['les1', 'les2', 'les3', 'les4', 'les5', 'les6', 'later'];
const stageName = (s) => (s === 'later' ? L(T.later) : `${L(T.lesson)} ${s.replace('les', '')}`);

let data = null;
let calculations = [];
let practiceByLesson = [];
let reasonIds = new Set();
const ui = { lessonFilter: 'all' };

async function load() {
  const get = (f) => fetch(`data/${f}.json`).then((r) => { if (!r.ok) throw new Error(f); return r.json(); });
  const [lessons, sheets, reasons] = await Promise.all([get('lessons'), get('sheets'), get('reasons')]);
  data = { lessons, sheets, reasons };
  const sheetOrder = new Map(sheets.flatMap(s => s.parts.map(p => s.id + '/' + p.id)).map((key,i) => [key,i]));
  const order = q => sheetOrder.get(q.sheet + '/' + q.part) ?? Infinity;
  calculations = workbook.map(q => {
    const sheet = sheets.find(s => s.id === q.sheet);
    const part = sheet?.parts.find(p => p.id === q.part);
    const source = sheet ? {he: sheet.name.he + ' · ' + q.part, en: sheet.name.en + ' · ' + q.id.split('-')[1]}
      : {he:'שיעור ' + q.lesson, en:'Lesson ' + q.lesson};
    return {...q, title:q.title || part.title, source:q.source || source, concept: q.concept || lesson4SheetConcepts[q.id] || productConcepts[q.id]};
  }).sort((a,b) => a.lesson - b.lesson || order(a) - order(b));
  practiceByLesson = practiceGroups(lessons,sheets,calculations);
  reasonIds = new Set(reasons.map((r) => r.id));
}

const reasonLink = (c) => (reasonIds.has(c) ? `#/reasons?id=${encodeURIComponent(c)}` : null);
const m = (s) => md(s, reasonLink);

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = h.split('?');
  const seg = path.split('/').filter(Boolean);
  const params = new URLSearchParams(query);
  return { seg, params };
}

function nav(active) {
  topbar(document.getElementById('topbar'), { root: '../', nav: [
    { href: '#/', label: T.home, active: active === 'home' },
    { href: '#/lesson/1', label: T.lessons, active: active === 'lesson' },
    { href: '#/sheet/ex1', label: T.sheets, active: active === 'sheet' },
    { href: '#/reasons', label: T.reasons, active: active === 'reasons' },
    { href: '#/play', label: T.play, active: active === 'play' },
  ], onChange: render });
}

// ---------- home ----------

function viewHome() {
  const nItems = data.lessons.reduce((a, l) => a + l.items.length, 0);
  const nParts = data.sheets.reduce((a, s) => a + s.parts.length, 0);
  const stats = [
    [data.lessons.length, T.statLessons], [QUESTIONS.length + MATRIX_PROOFS.length, T.statProofs], [data.reasons.length, T.statReasons],
    [nItems, T.statItems], [nParts, T.statParts],
  ];
  return `
  <section class="hero"><div class="wrap">
    <p class="eyebrow"><a href="../">${esc(L(T.uni))}</a> · vibe-mathing</p>
    <h1>${esc(L(T.course))}</h1>
    <p class="lede">${esc(L(T.lede))}</p>
    ${privateLessonLink(1)} ${privateLessonLink(2)} ${privateLessonLink(3)} ${privateLessonLink(4)} ${privateLessonLink(5)} ${privateLessonLink(6)}
    <div class="stats">${stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${esc(L(l))}</span></div>`).join('')}</div>
    <a class="card play-card" href="#/play">
      <span class="badge stage">${esc(L(T.play))}</span>
      <h3>${esc(L(T.playTitle))}</h3>
      <p>${esc(L(T.playText))}</p>
      <span class="play-go">${esc(L(T.playStart))}</span>
    </a>
  </div></section>
  ${viewContinueProofs()}
  <section class="section"><div class="wrap">
    <div class="section-head"><h2>${esc(L(T.lessons))}</h2></div>
    <div class="grid">${data.lessons.map((l) => `
      <a class="card" href="#/lesson/${l.n}">
        <span class="num">${esc(L(T.lesson))} ${l.n}</span>
        <h3>${esc(L(l.title))}</h3>
        <div class="meta"><span class="badge">${l.items.length} ${esc(L(T.items))}</span>
          <span class="badge stage">${data.reasons.filter((r) => r.stage === `les${l.n}`).length} ${esc(L(T.reasons))}</span></div>
      </a>`).join('')}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><h2>${esc(L(T.sheets))}</h2></div>
    <div class="grid">${data.sheets.map((s) => `
      <a class="card" href="#/sheet/${s.id}">
        <h3>${esc(L(s.name))}</h3>
        <p>${md(L(s.topic))}</p>
        <div class="meta"><span class="badge">${s.parts.length} ${esc(L(T.parts))}</span></div>
      </a>`).join('')}</div>
    <p class="note">${esc(L(T.soonNote))}</p>
  </div></section>`;
}

// ---------- lesson ----------

function reasonCard(r, hit) {
  return `<div class="reason${hit ? ' hit' : ''}" id="r-${esc(r.id)}">
    <div class="top"><span class="name">${md(lang() === 'he' ? r.he : r.en)}</span>
      <span class="badge ${RKIND_CLASS[r.kind] || 'k-note'}">${esc(L(RKIND[r.kind]))}</span>
      <a class="badge stage" href="${r.stage === 'later' ? '#/reasons?stage=later' : `#/lesson/${r.stage.replace('les', '')}`}">${esc(stageName(r.stage))}</a></div>
    <p class="st">${md(L(solutionCountWording(r.id)) || (lang() === 'he' ? r.heStatement : r.enStatement))}</p>
    <div class="ln">${r.lean.length ? r.lean.map((n) => `<code>${esc(n.replace(/^LinAlg\./, ''))}</code>`).join(' ') : '<code>—</code>'}
      · <code>${esc(r.id)}</code></div>
  </div>`;
}

const lessonContent = {
  ...earlyContent,
  4: { key: lesson4Key, wording: lesson4Wording, matrices: lesson4Matrices },
  5: { key: lesson5Key, wording: lesson5Wording, matrices: lesson5Matrices },
  6: { key: lesson6Key, wording: lesson6Wording, matrices: lesson6Matrices },
};

function conceptPractice(n, item, key) {
  const linked = n <= 3 ? earlyLinks(key) : [];
  const proofs = [...practiceForItem(n, item), ...QUESTIONS.filter(q => linked.includes(q.id))];
  const drills = calculations.filter(q => q.lesson === n && (linked.includes(q.id) || q.relatedConcepts?.includes(key) ||
    (q.concept && (q.concept === key || (n <= 3 && item.lean.includes('`' + q.concept + '`'))))));
  const tables = MATRIX_PROOFS.filter(q => q.lesson === n && (q.concept === key || item.lean.includes('`' + q.concept + '`')));
  if (!proofs.length && !drills.length && !tables.length) return '';
  return `<div class="concept-practice"><span>${esc(L(T.conceptPractice))}</span>
    ${proofs.map((q) => `<a href="#/play/${esc(q.id)}">${esc(L(q.title))}</a>`).join(' ')}
    ${drills.map(q => workbookLink(q)).join(' ')}
    ${tables.map(q => sheetProofLink(q, tableLabel())).join(' ')}
  </div>`;
}

function lessonNavigation(n, sections, selected, total) {
  return `<nav class="lesson-topics" aria-labelledby="lesson-sections">
    <div class="section-head"><h2 id="lesson-sections">${esc(L(T.lessonSections))}</h2>
      <a href="#/lesson/${n}?section=full"${!selected ? ' aria-current="page"' : ''}>${esc(L(T.fullList))} (${total})</a></div>
    <ul>${sections.map((s) => `<li><a href="#/lesson/${n}?section=${s.id}"${s === selected ? ' aria-current="page"' : ''}>${esc(L(s.title))}</a></li>`).join('')}</ul>
  </nav>`;
}

function eliminationForPart(sheet, part) {
  return eliminations.find((exercise) => exercise.sheet === sheet && exercise.part === part);
}

function relatedWorksheetPractice(current) {
  if (!current?.sheet) return '';
  const samePart = q => q.sheet === current.sheet && q.part === current.part;
  const proofs = MATRIX_PROOFS.filter(samePart);
  if (!proofs.length) return '';
  const links = proofs.filter(q => q !== current).map(q => sheetProofLink(q, L(KIND.proof)));
  if (proofs.includes(current)) {
    const calculation = calculations.find(samePart);
    const elimination = eliminationForPart(current.sheet, current.part);
    if (calculation) links.push(workbookLink(calculation));
    if (elimination) links.push(eliminationLink(elimination));
  }
  if (!links.length) return '';
  return `<nav class="section" aria-labelledby="related-practice"><div class="wrap">
    <h2 id="related-practice">${esc(L({he:'עוד מאותו סעיף', en:'More from this worksheet part'}))}</h2>
    <div class="chips">${links.join(' ')}</div></div></nav>`;
}

function viewLesson(n, sectionId) {
  const l = data.lessons.find((x) => x.n === n);
  if (!l) return viewNotFound();
  const f = FILTERS.find((x) => x.id === ui.lessonFilter) || FILTERS[0];
  const content = lessonContent[n];
  const sections = ({ 3: groupLesson3, 4: groupLesson4, 5: groupLesson5, 6: groupLesson6 })[n]?.(l.items) || [];
  const tutorial = tutorials[n];
  const tutorialTitle = {he:`תרגול ${n} · ${tutorial?.title.he}`,en:`Tutorial ${n} · ${tutorial?.title.en}`};
  if (tutorial) sections.push({id:'tutorial',title:tutorialTitle,items:[]});
  const selected = sectionId === 'full' ? null : sections.find((s) => s.id === sectionId) || sections.find(s => s.id !== 'tutorial');
  const sourceItems = selected ? selected.items : l.items;
  const items = sourceItems.filter((it) => !f.kinds || f.kinds.includes(it.kind));
  const unlocks = data.reasons.filter((r) => r.stage === `les${n}`);
  const practice = data.sheets.flatMap((s) => s.parts.map((p) => ({ s, p, exercise: eliminationForPart(s.id, p.id),
    calculation: gameForPart(s.id,p.id) || calculations.find(q => q.sheet === s.id && q.part === p.id) }))
    .filter(({ p, exercise }) => p.stage === `les${n}` || (n === 3 && exercise)));
  const prev = data.lessons.find((x) => x.n === n - 1);
  const tables = matrixProofsInLesson(l);
  const next = data.lessons.find((x) => x.n === n + 1);
  const drills = calculations.filter(q => q.lesson === n && !q.concept && !q.tutorial && (n > 3 || (!q.sheet && !l.items.some(it => earlyLinks(content.key(it)).includes(q.id)))));
  return `
  <section class="hero" style="padding-bottom:10px"><div class="wrap">
    <p class="crumbs"><a href="#/">${esc(L(T.course))}</a> · ${esc(L(T.lesson))} ${n}</p>
    <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(L(T.lesson))} ${n}: ${esc(L(l.title))}</h1>
    ${privateLessonLink(n)}
    ${n === 3 || n === 4 ? `<p class="lede">${md(L(systemConvention))}</p>` : ''}
  </div></section>
  <section class="section" style="padding-top:6px"><div class="wrap">
    ${sections.length ? `${lessonNavigation(n, sections, selected, l.items.length)}
      <h2 id="lesson-topic" tabindex="-1">${esc(L(selected ? selected.title : T.fullList))}</h2>` : ''}
    ${n === 3 && (!selected || ['row-operations', 'gaussian-elimination', 'solution-set'].includes(selected.id)) ? eliminations.map(eliminationLink).join(' ') : ''}
    ${drills.length ? `<div class="chips"><span>${esc(L(T.conceptPractice))}</span>${drills.map(q => workbookLink(q)).join(' ')}</div>` : ''}
    ${selected?.id === 'tutorial' ? '' : `<div class="chips" role="group" aria-label="${esc(L(T.itemType))}">${FILTERS.map((x) => `<button type="button" class="chip" data-filter="${x.id}" aria-pressed="${x.id === f.id}">${esc(L(x.label))}</button>`).join('')}</div>`}
    ${lang() === 'en' && !content ? `<p class="count">${esc(T.wordingNote.en)}</p>` : ''}
    ${items.length || selected?.id === 'tutorial' ? '' : `<p class="count">${esc(L(T.noLessonItems))}</p>`}
    <div class="items">${items.map((it) => {
      const systemText = lessonSystemText(it);
      const key = content?.key(it) || it.lean?.match(/`([^`]+)`/)?.[1];
      const wording = content?.wording(it) || systemText.wording;
      const field = systemText.field;
      const matrices = content?.matrices[key];
      const label = content ? L(lessonItemLabel(it)) : it.label;
      return `
      <div class="item">
        <div class="lbl"><span class="badge k-${it.kind}">${esc(L(KIND[it.kind]))}</span>
          ${label ? `<span class="raw" dir="auto">${esc(label)}</span>` : ''}</div>
        ${field ? `<p class="source">${md(L(field))}</p>` : ''}
        ${wording ? `<div class="words">${m(L(wording))}${n <= 3 ? earlyFigure(key) : ''}${matrices ? `<div class="calc-givens">${matrixGivens(matrices)}</div>` : ''}</div>`
          : `<div class="words" lang="he" dir="rtl">${m(it.wording)}</div>`}
        <div class="lean">${m(it.lean)}</div>
        ${conceptPractice(n, it, key)}
      </div>`; }).join('')}</div>
    ${tutorial && (!selected || selected.id === 'tutorial') ? `<section class="tutorial-practice">
      ${!selected ? `<h2>${esc(L(tutorialTitle))}</h2>` : ''}
      ${tutorial.notes.map(note => `<p>${m(L(note))}</p>`).join('')}
      <ol>${calculations.filter(q => q.tutorial === n).sort((a,b) => a.part-b.part).map(q => `<li>${q.lesson > n ? workbookLink(q,'#/private-lesson/2?step=characteristic')+' · '+L({he:'לאחר הגדרת המציין בשיעור 2',en:'After field characteristic in Lesson 2'}) : workbookLink(q)}</li>`).join('')}</ol>
    </section>` : ''}
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><h2>${esc(L(T.unlocks))}</h2><p>${unlocks.length}</p></div>
    <div class="reasons">${unlocks.map((r) => reasonCard(r)).join('')}</div>
  </div></section>
  ${practice.length ? `<section class="section"><div class="wrap">
    <div class="section-head"><h2>${esc(L(T.practice))}</h2><p>${practice.length + tables.length}</p></div>
    <div class="grid">${tables.map(q => matrixProofCard(q, data.sheets.find(s => s.id === q.sheet))).join('')}${practice.map(({ s, p, exercise, calculation }) => `
      <a class="card" href="${exercise || calculation ? `#/play/${esc((exercise || calculation).id)}` : `#/sheet/${s.id}?part=${encodeURIComponent(p.id)}`}">
        <span class="num">${esc(L(s.name))} · ${esc(p.id)}</span>
        <h3 style="font-size:1.05rem">${esc(L(exercise ? exercise.title : p.title))}</h3></a>`).join('')}</div>
  </div></section>` : ''}
  <div class="wrap pager">
    ${prev ? `<a href="#/lesson/${prev.n}">${esc(L(T.prev))} · ${esc(L(T.lesson))} ${prev.n}</a>` : '<span></span>'}
    ${next ? `<a href="#/lesson/${next.n}">${esc(L(T.lesson))} ${next.n} · ${esc(L(T.next))}</a>` : '<span></span>'}
  </div>`;
}

// ---------- question sheets ----------

function reasonChips(text) {
  const ids = [...String(text).matchAll(/`([^`]+)`/g)].map((x) => x[1]).filter((c) => reasonIds.has(c));
  if (!ids.length || lang() === 'he') return m(text);
  const byId = new Map(data.reasons.map((r) => [r.id, r]));
  return [...new Set(ids)].map((id) => `<a class="badge" href="#/reasons?id=${encodeURIComponent(id)}">${esc(byId.get(id).en)}</a>`).join(' ');
}

function viewSheet(id) {
  const s = data.sheets.find((x) => x.id === id);
  if (!s) return viewNotFound();
  const i = data.sheets.indexOf(s);
  const prev = data.sheets[i - 1];
  const next = data.sheets[i + 1];
  const pts = (p) => {
    if (!p.points) return '';
    const simple = /^(\d+) נקודות$/.exec(p.points);
    const english = p.pointsEn || (simple ? `${simple[1]} ${T.points.en}` : p.points);
    return `<span class="badge pts">${esc(L({he:p.points,en:english}))}</span>`;
  };
  return `
  <section class="hero" style="padding-bottom:10px"><div class="wrap">
    <p class="crumbs"><a href="#/">${esc(L(T.course))}</a> · ${esc(L(T.sheets))}</p>
    <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(L(s.name))}</h1>
    <p class="lede">${md(L(s.topic))}</p>
    ${s.instructions ? `<p>${esc(L(s.instructions))}</p>` : ''}
    <div class="chips" style="margin-top:16px">${data.sheets.map((x) => `<a class="chip" href="#/sheet/${x.id}"${x.id === s.id ? ' aria-current="page"' : ''}>${esc(L(x.name))}</a>`).join('')}</div>
  </div></section>
  <section class="section" style="padding-top:6px"><div class="wrap"><div class="parts">
    ${s.parts.map((p) => {
      const exercise = eliminationForPart(s.id, p.id);
      const calculation = calculations.find(q => q.sheet === s.id && q.part === p.id);
      const field = worksheetField(s.id, p.id);
      const fieldProofs = QUESTIONS.filter(q => q.sheet === s.id && q.part === p.id);
      const tables = MATRIX_PROOFS.filter(q => q.sheet === s.id && q.part === p.id);
      return `
    <article class="part" id="p-${esc(p.id)}">
      <div class="part-head"><span class="part-id">${esc(p.id)}</span>
        <h3>${esc(L(p.title))}</h3>
        <a class="badge stage" href="#/lesson/${esc(p.stage.replace('les', ''))}">${esc(stageName(p.stage))}</a>${pts(p)}</div>
      ${p.source ? `<p class="source" lang="he" dir="rtl">${esc(p.source)}</p>` : ''}
      ${field ? `<p class="q">${md(L(field))}</p>` : ''}
      ${(lang() === 'he' ? p.text.he : p.text.en).map((t) => `<p class="q"${lang() === 'he' ? '' : ' dir="ltr"'}>${m(t)}</p>`).join('')}
      ${p.bullets.claim && (exercise || calculation || fieldProofs.length) ? `<details class="outline"><summary>${esc(L(T.claim))}</summary><div class="v">${m(p.bullets.claim)}</div></details>`
        : p.bullets.claim ? `<div class="field claim"><b>${esc(L(T.claim))}</b><div class="v">${m(p.bullets.claim)}</div></div>` : ''}
      ${p.bullets.reasons ? `<div class="field"><b>${esc(L(T.mainReasons))}</b><div class="v">${reasonChips(p.bullets.reasons)}</div></div>` : ''}
      ${p.bullets.grading ? `<div class="field"><b>${esc(L(T.grading))}</b><div class="v" lang="he" dir="rtl">${m(p.bullets.grading)}</div></div>` : ''}
      ${exercise ? eliminationLink(exercise) : ''}
      ${calculation ? workbookLink(calculation) : ''}
      ${tables.map(q => sheetProofLink(q, tableLabel())).join(' ')}
      ${fieldProofs.map(q => sheetProofLink(q, L(T.solveInGame))).join(' ')}
      ${p.bullets.outline ? `<details class="outline"><summary>${esc(L(T.outline))}${lang() === 'en' ? esc(T.outlineHe.en) : ''}</summary>
        <div lang="he" dir="rtl">${m(p.bullets.outline)}</div></details>` : ''}
    </article>`; }).join('')}
  </div></div></section>
  <div class="wrap pager">
    ${prev ? `<a href="#/sheet/${prev.id}">${esc(L(T.prev))} · ${esc(L(prev.name))}</a>` : '<span></span>'}
    ${next ? `<a href="#/sheet/${next.id}">${esc(L(next.name))} · ${esc(L(T.next))}</a>` : '<span></span>'}
  </div>`;
}

// ---------- reasons ----------

function viewReasons(params) {
  const id = params.get('id');
  const stage = id ? 'all' : params.get('stage') || 'all';
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = data.reasons.filter((r) => (stage === 'all' || r.stage === stage) && (!q ||
    [r.id, r.he, r.en, r.heStatement, r.enStatement, ...r.lean].some((x) => String(x).toLowerCase().includes(q))));
  const groups = STAGES.map((st) => [st, list.filter((r) => r.stage === st)]).filter(([, rs]) => rs.length);
  return `
  <section class="hero" style="padding-bottom:10px"><div class="wrap">
    <p class="crumbs"><a href="#/">${esc(L(T.course))}</a> · ${esc(L(T.reasons))}</p>
    <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(L(T.reasons))}</h1>
    <p class="lede">${esc(L(T.reasonsLede))}</p>
  </div></section>
  <section class="section" style="padding-top:6px"><div class="wrap">
    <div class="toolbar">
      <input class="search" type="search" id="rq" value="${esc(params.get('q') || '')}" placeholder="${esc(L(T.search))}" aria-label="${esc(L(T.search))}">
      <span class="count">${list.length} ${esc(L(T.shown))}</span>
    </div>
    <div class="chips" role="group">${['all', ...STAGES].map((st) => `<button type="button" class="chip" data-stage="${st}" aria-pressed="${st === stage}">${esc(st === 'all' ? L(T.filterAll) : stageName(st))}</button>`).join('')}</div>
    ${groups.length ? groups.map(([st, rs]) => `<h3 class="group-title">${esc(stageName(st))} <span class="count">(${rs.length})</span></h3>
      <div class="reasons">${rs.map((r) => reasonCard(r, r.id === id)).join('')}</div>`).join('') : `<p class="empty">${esc(L(T.none))}</p>`}
  </div></section>`;
}

function viewNotFound() {
  return `<section class="hero"><div class="wrap"><h1>${esc(L(T.notFound))}</h1>
    <p class="lede"><a href="#/">${esc(L(T.course))}</a></p></div></section>`;
}

// ---------- render ----------

function setHash(path, params) {
  const qs = params.toString();
  history.replaceState(history.state, '', `#/${path}${qs ? `?${qs}` : ''}`);
  render({ keepScroll: true });
}

function render({ keepScroll = false, focusTopic = false, restoreSource = false } = {}) {
  const { seg, params } = route();
  const lectureNumber = Number(params.get('lecture') ?? 1);
  if (restoreSource) ui.lessonFilter = history.state?.lessonFilter || 'all';
  const app = document.getElementById('app');
  let active = 'home';
  let html;
  let elimination, calculation, table, sequence;
  let tutorReturn = '';
  if (!seg.length) html = viewHome();
  else if (seg[0] === 'private-lesson' && seg.length === 2 && ['1','2','3','4','5','6'].includes(seg[1])) {
    active = 'lesson';
    html = '<section id="private-lesson" class="tutor wrap"></section>';
  }
  else if (seg[0] === 'lesson') { active = 'lesson'; html = viewLesson(Number(seg[1]) || 1, params.get('section')); }
  else if (seg[0] === 'sheet') { active = 'sheet'; html = viewSheet(seg[1] || 'ex1'); }
  else if (seg[0] === 'reasons') { active = 'reasons'; html = viewReasons(params); }
  else if (seg[0] === 'play') {
    active = 'play';
    sequence = exerciseSequence(seg[1],params.get('tutor'),lectureNumber);
    elimination = eliminations.find((exercise) => exercise.id === seg[1]);
    calculation = calculations.find(q => q.id === seg[1]);
    if (seg[1] && !calculation) {
      const moved = calculations.find(q => q.progressId === seg[1]);
      if (moved) return setHash('play/' + moved.id, params);
    }
    table = MATRIX_PROOFS.find(q => q.id === seg[1]);
    if (elimination) html = viewElimination(elimination);
    else if (calculation) html = workbookPage(calculation,sequence);
    else if (table) html = matrixProofPage(table, data.sheets.find(s => s.id === table.sheet));
    else if (seg[1]) html = viewPlay(seg[1],sequence) || viewNotFound();
    else html = practiceIndex(data.lessons, data.sheets, calculations, params.get('lesson'));
    html += relatedWorksheetPractice(table || calculation || elimination);
    const question = calculation || elimination || table || QUESTIONS.find(q => q.id === seg[1]);
    if (question) {
      const nav = questionPager(question,practiceByLesson,sequence);
      html = '<div class="wrap">'+nav+'</div>' + html + '<div class="wrap">'+nav+'</div>';
    }
    if (params.has('tutor')) tutorReturn = privateLessonReturn(params.get('tutor'), seg[1], lectureNumber);
  }
  else html = viewNotFound();
  nav(active);
  const returnLink = showReturnLink(tutorReturn);
  document.title = `${L(T.course)} · vibe-mathing`;
  app.innerHTML = html;
  const tutor = document.getElementById('private-lesson');
  const focusReading = tutor && bindPrivateLesson(tutor, params.get('step'), new Map([...QUESTIONS, ...calculations].map(q => [q.id, q])), params.get('exercise'), Number(seg[1]), returnLink);
  footer(document.getElementById('footer'));
  const playRoot = document.getElementById('play-root');
  if (playRoot) bindPlay(playRoot, seg[1], data.reasons);
  const eliminationRoot = document.getElementById('elim-root');
  if (eliminationRoot) bindElimination(eliminationRoot, elimination);
  const workbookRoot = document.getElementById('workbook-root');
  if (workbookRoot) bindWorkbook(workbookRoot, calculation, {
    fromLecture: Boolean(tutorReturn),
    sequence,
    continueUrl: sequence ? '' : nextLessonUrl(calculation.id, params.get('tutor'), params.has('tutor') ? lectureNumber : calculation.lesson),
  });
  if (table) bindMatrixProof(document.getElementById('matrix-proof'), table, params.get('resume') === '1');

  app.querySelectorAll('[data-filter]').forEach((b) => {
    b.onclick = () => {
      ui.lessonFilter = b.dataset.filter;
      history.replaceState({...history.state, lessonFilter:ui.lessonFilter}, '');
      render({ keepScroll: true });
    };
  });
  app.querySelectorAll('[data-stage]').forEach((b) => {
    b.onclick = () => {
      const p = new URLSearchParams(params);
      p.delete('id');
      if (b.dataset.stage === 'all') p.delete('stage'); else p.set('stage', b.dataset.stage);
      setHash('reasons', p);
    };
  });
  const rq = app.querySelector('#rq');
  if (rq) {
    rq.oninput = () => {
      const p = new URLSearchParams(params);
      p.delete('id');
      if (rq.value) p.set('q', rq.value); else p.delete('q');
      const pos = rq.selectionStart;
      setHash('reasons', p);
      const again = document.getElementById('rq');
      again.focus();
      again.setSelectionRange(pos, pos);
    };
  }
  const target = params.get('id') ? document.getElementById(`r-${params.get('id')}`)
    : params.get('part') ? document.getElementById(`p-${params.get('part')}`) : null;
  if (restoreSource && restoreClickedLink()) return;
  if (playRoot && params.get('resume') === '1') {
    const row = playRoot.querySelector('.g-row:not([data-state="ok"])') || playRoot.querySelector('.g-row:last-child');
    row?.querySelector('[data-f="claim"]').focus();
  } else if (focusTopic && document.getElementById('lesson-topic')) document.getElementById('lesson-topic').focus();
  else if (target) target.scrollIntoView({ block: 'center' });
  else if (!keepScroll && focusReading) focusReading();
  else if (!keepScroll && !(table && params.get('resume') === '1')) window.scrollTo(0, 0);
}

installReturnNavigation();
window.addEventListener('hashchange', () => {
  render({ restoreSource:true, focusTopic: Boolean(document.activeElement?.closest('.lesson-topics')) });
});

load().then(() => render({restoreSource:true})).catch((e) => {
  document.getElementById('app').innerHTML = `<section class="hero"><div class="wrap"><p>Could not load the course data (${esc(e.message)}).</p></div></section>`;
});
