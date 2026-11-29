// The university hub: the list of courses.
import { L, esc, topbar, footer, lang, LEANGAME_URL } from './shell.js';
import { installReturnNavigation, showReturnLink, restoreClickedLink } from './return-navigation.js';
import { trigPractice } from '../../linear-algebra/game/trig-practice.js';

const T = {
  eyebrow: { he: 'vibe-mathing · אוניברסיטה', en: 'vibe-mathing · university' },
  title: { he: 'מתמטיקה של תואר ראשון, טענה אחרי טענה', en: 'University mathematics, one claim at a time' },
  lede: {
    he: 'באלגברה לינארית 1 בונים הוכחות בטבלת טענה ונימוק ופותרים מערכות משוואות באמצעות פעולות שורה. הדפדפן נותן משוב תוך כדי העבודה.',
    en: 'In Linear Algebra 1, you build proofs in a claim and reason table and solve systems of equations using row operations. Your browser gives feedback as you work.',
  },
  courses: { he: 'הקורסים', en: 'Courses' },
  la: { he: 'אלגברה לינארית 1', en: 'Linear Algebra 1' },
  laText: {
    he: 'שדות והמספרים המרוכבים, ℤₙ, מערכות משוואות ואלגוריתם גאוס, יחידות הצורה הקנונית, כפל מטריצות, מטריצות הפיכות, שחלוף ועקבה.',
    en: 'Fields and the complex numbers, ℤₙ, systems of equations and Gauss\'s algorithm, uniqueness of the reduced form, matrix products, invertible matrices, transpose and trace.',
  },
  laMeta: { he: ['6 שיעורים', '106 סעיפי שאלות', '464 נימוקים'], en: ['6 lessons', '106 question parts', '464 reasons'] },
  later: [
    { name: { he: 'חדו״א', en: 'Calculus' },
      text: { he: 'גבולות, רציפות, נגזרות ואינטגרלים, בהוכחות מלאות.', en: 'Limits, continuity, derivatives and integrals, fully proved.' } },
    { name: { he: 'מבנים אלגבריים', en: 'Abstract algebra' },
      text: { he: 'חבורות, חוגים ושדות.', en: 'Groups, rings and fields.' } },
    { name: { he: 'מתמטיקה בדידה', en: 'Discrete math' },
      text: { he: 'לוגיקה, קבוצות, קומבינטוריקה וגרפים.', en: 'Logic, sets, combinatorics and graphs.' } },
  ],
  soon: { he: 'בקרוב', en: 'Soon' },
  open: { he: 'פתוח', en: 'Open' },
  trig: { he: 'טריגונומטריה באלגברה לינארית', en: 'Trigonometry in linear algebra' },
  hs: { he: 'מחפשים את התיכון?', en: 'Looking for high school?' },
  hsText: { he: 'משחק ההוכחות בגאומטריה לתיכון נמצא ב-LEANgame.', en: 'The high-school geometry proof game is at LEANgame.' },
};

function render() {
  topbar(document.getElementById('topbar'), { root: './', nav: [
    { href: './', label: { he: 'בית', en: 'Home' }, active: true },
    { href: 'linear-algebra/', label: T.la },
  ], onChange: render });
  document.title = lang() === 'he' ? 'vibe-mathing · אוניברסיטה' : 'vibe-mathing · university';
  document.getElementById('app').innerHTML = `
    <section class="hero"><div class="wrap">
      <p class="eyebrow">${esc(L(T.eyebrow))}</p>
      <h1>${esc(L(T.title))}</h1>
      <p class="lede">${esc(L(T.lede))}</p>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>${esc(L(T.courses))}</h2></div>
      <div class="grid">
        <a class="card big" href="linear-algebra/">
          <span class="badge stage">${esc(L(T.open))}</span>
          <h3 style="font-size:1.5rem;margin-top:10px">${esc(L(T.la))}</h3>
          <p>${esc(L(T.laText))}</p>
          <div class="meta">${L(T.laMeta).map((m) => `<span class="badge">${esc(m)}</span>`).join('')}</div>
        </a>
        ${T.later.map((c) => `<div class="card big soon">
          <span class="badge k-note">${esc(L(T.soon))}</span>
          <h3 style="font-size:1.5rem;margin-top:10px">${esc(L(c.name))}</h3>
          <p>${esc(L(c.text))}</p>
        </div>`).join('')}
      </div>
      <div class="section-head"><h2 class="group-title">${esc(L(T.trig))}</h2>
        <a href="trigonometry/Practice.lean">${esc(L({he:'הוכחות Lean לתרגילים המקוריים', en:'Lean proofs for the original exercises'}))}</a></div>
      <div class="grid">${trigPractice.map(q => `<a class="card" href="linear-algebra/#/play/${q.id}"><h3>${esc(L(q.title))}</h3><p>${esc(L({he:'תרגול מתוך נושאי שיעור ', en:'Practice from Lesson '}))}${q.lesson}</p></a>`).join('')}
        <a class="card" href="linear-algebra/#/play/ex2-3a"><h3>${esc(L({he:'הצגה קוטבית של מספרים מרוכבים', en:'Polar form of complex numbers'}))}</h3><p>${esc(L({he:'גיליון 2 · שאלה 3א', en:'Sheet 2 · Question 3a'}))}</p></a>
      </div>
      <p class="note">${esc(L(T.hs))} <a href="${LEANGAME_URL}">${esc(L(T.hsText))}</a> · <a href="${location.pathname.startsWith('/uni/') && !location.hostname.endsWith('github.io') ? '../website/' : LEANGAME_URL}#/hs/trigonometry">${esc(L({he:'תרגול בטריגונומטריה לתיכון',en:'High-school trigonometry practice'}))}</a></p>
    </div></section>`;
  footer(document.getElementById('footer'));
  showReturnLink();
}

installReturnNavigation();
render();
restoreClickedLink();
