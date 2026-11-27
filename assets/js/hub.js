// The university hub: the list of courses.
import { L, esc, topbar, footer, lang, LEANGAME_URL } from './shell.js';

const T = {
  eyebrow: { he: 'vibe-mathing · אוניברסיטה', en: 'vibe-mathing · university' },
  title: { he: 'מתמטיקה של תואר ראשון, טענה אחרי טענה', en: 'University mathematics, one claim at a time' },
  lede: {
    he: 'כל הגדרה, משפט ושאלה בקורסים כאן מנוסחים ב-Lean, שפת הוכחות שהמחשב בודק. בונים הוכחה בטבלת טענה ונימוק, ו-Lean מוודא שכל שורה נכונה.',
    en: 'Every definition, theorem and question in these courses is written in Lean, a proof language that a computer checks. You build a proof in a claim | reason table, and Lean makes sure every line is right.',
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
      <p class="note">${esc(L(T.hs))} <a href="${LEANGAME_URL}">${esc(L(T.hsText))}</a></p>
    </div></section>`;
  footer(document.getElementById('footer'));
}

render();
