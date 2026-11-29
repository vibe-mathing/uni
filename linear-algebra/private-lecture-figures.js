import { L, esc, md, mathText } from '../assets/js/shell.js';
import { earlyFigure } from './early-figures.js';
import { earlyContent } from './early-lessons.js';
import { words as w } from './game/workbook-items.js';

export const operationRows = [
  ['ℕ', 'V', 'V', 'X', 'X'],
  ['ℤ', 'V', 'V', 'V', 'X'],
  ['ℚ', 'V', 'V', 'V', 'V'],
  ['ℝ', 'V', 'V', 'V', 'V'],
];
const comparisons = {
  divisionExamples: {
    caption:w('דוגמאות לחילוק עם שארית','Examples of division with remainder'), ltr:true,
    headings:['m','n',w('חילוק עם שארית','Division with remainder'),w('מנה q','Quotient q'),w('שארית r','Remainder r')],
    rows:[[7,3,'7 = 2·3+1',2,1],[7,5,'7 = 1·5+2',1,2],[7,8,'7 = 0·8+7',0,7],[13,3,'13 = 4·3+1',4,1]],
  },
  operations: {
    caption: w('פעולות שנשארות במערכת', 'Operations that stay in the system'),
    headings: [w('מערכת', 'System'), w('חיבור', 'Addition'), w('כפל', 'Product'), w('חיסור', 'Subtraction'), w('חילוק במחלק שונה מאפס', 'Division by a nonzero element')],
    rows: operationRows,
  },
  axioms: {
    caption: w('אקסיומות החיבור והכפל', 'Additive and multiplicative axioms'),
    headings: [w('תכונה ומספר האקסיומה', 'Property and axiom number'), w('חיבור', 'Addition'), w('כפל', 'Multiplication')],
    rows: [
      [w('סגירות (0)', 'Closure (0)'), 'a + b ∈ F', 'a · b ∈ F'],
      [w('חילוף (1, 5)', 'Commutativity (1, 5)'), 'a + b = b + a', 'ab = ba'],
      [w('קיבוץ (2, 6)', 'Associativity (2, 6)'), '(a + b) + c = a + (b + c)', '(ab)c = a(bc)'],
      [w('ניטרלי (3, 7)', 'Identity (3, 7)'), 'a + 0 = a', '1 · a = a'],
      [w('נגדי והפכי (4, 8)', 'Inverses (4, 8)'), 'a + (−a) = 0', 'a ≠ 0 ⇒ a · a⁻¹ = 1'],
    ],
  },
};
const switchTables = earlyContent[1].matrices['ℤ₂/zmod2_one_add_one'];
const fiveTables = earlyContent[2].matrices['tables of ℤ₅/zn5_inverses'];
for (const [id, table, caption, sign] of [
  ['switchAdd', switchTables['a + b'], w('חיבור במערכת המתג', 'Addition in the switch system')],
  ['switchMul', switchTables['a·b'], w('כפל במערכת המתג', 'Multiplication in the switch system')],
  ['fiveAdd', fiveTables['a + b'], w('חיבור ב־ℤ₅','Addition in ℤ₅'),'⊕'],
  ['fiveMul', fiveTables['a·b'], w('כפל ב־ℤ₅','Multiplication in ℤ₅'),'⊙'],
]) {
  const [headings, ...rows] = table;
  comparisons[id] = { caption, headings:[sign ?? headings[0],...headings.slice(1)], rows, ltr: true };
}

function cell(value) {
  return typeof value === 'object' ? esc(L(value)) : `<bdi dir="ltr">${esc(value)}</bdi>`;
}

export function lectureTable(id, renderValue = cell) {
  const { caption, headings, rows, ltr } = comparisons[id];
  const highlight = (r,c,value) => (id === 'fiveAdd' && r === 3 && c === 4) || (id === 'fiveMul' && value === 1);
  return `<div class="tutor-table-scroll"><table${ltr ? ' dir="ltr"' : ''}><caption>${esc(L(caption))}</caption>
    <thead><tr>${headings.map(h => `<th scope="col">${cell(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, ...values], r) => `<tr><th scope="row">${cell(label)}</th>${values.map((v,c) => `<td>${highlight(r,c,v) ? '<strong>'+cell(v)+'</strong>' : renderValue(v, r, c, label, headings[c+1])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const diagonal = {
  caption: w('מסובבים את היתר סביב 0. הנקודה שאליה הוא מגיע על הישר היא √2.', 'Swing the hypotenuse about 0. Its endpoint on the line is √2.'),
  drawing: `<path class="shade" d="M30 103h81V22z"/><path d="M13 103H248m-7 -4 7 4-7 4M111 95h-8v8"/>
    <path class="accent" d="M30 103 111 22"/><path class="guide" d="M111 22A114.55 114.55 0 0 1 144.55 103"/>
    <path d="M30 99v8m81-8v8m81-8v8"/><circle cx="144.55" cy="103" r="3"/>
    <text x="30" y="123">0</text><text x="111" y="123">1</text><text x="192" y="123">2</text>
    ${[[134,107],[55,39]].map(([x,y]) => `<foreignObject x="${x}" y="${y}" width="30" height="25"><div class="figure-root" dir="ltr">${mathText('√2')}</div></foreignObject>`).join('')}<text x="122" y="69">1</text><text x="75" y="96">1</text>`,
  box: '0 0 260 135',
};

const clock = {
  caption: w('המחוג יוצא מ־6 ומתקדם שבע שעות דרך 11 ו־0, עד 1.', 'Starting at 6, move seven hours clockwise through 11 and 0 to reach 1.'),
  box: '0 0 180 170',
  drawing: `<circle class="rim" cx="90" cy="85" r="77"/>${Array.from({length:12}, (_, n) => {
    const angle = n * Math.PI / 6, x = 90 + 61 * Math.sin(angle), y = 85 - 61 * Math.cos(angle);
    return `${n === 1 || n === 6 ? `<circle class="shade" cx="${x}" cy="${y}" r="11"/>` : ''}<text x="${x}" y="${y + 4}">${n}</text>`;
  }).join('')}<path class="accent" d="M90 124A39 39 0 1 1 109.5 51.22m-6 -1 6 1-1 6"/><text x="90" y="89">+7</text>`,
};

const plane = {
  caption: w('במשולש עם הניצבים a ו־b אורך היתר הוא |z|. השיקוף בציר הממשי מוריד את הנקודה לגובה −b ומשאיר את a קבוע.',
    'The triangle with legs a and b has hypotenuse |z|. Reflecting across the real axis sends the height to −b and keeps a fixed.'),
  box: '0 0 325 188',
  drawing: `<path class="shade" d="M56 94H175V29Z"/>
    <path d="M12 94H291m-6-4 6 4-6 4M56 178V9m-4 6 4-6 4 6"/>
    <path class="accent" d="M56 94 175 29"/><path class="guide" d="M175 29V159L56 94"/>
    <path d="M167 94v-8h8"/><circle cx="175" cy="29" r="3"/><circle cx="175" cy="159" r="3"/>
    <text x="44" y="108">0</text><text x="303" y="96">Re</text><text x="37" y="20">Im</text>
    <text x="111" y="111">a</text><text x="185" y="67">b</text><text x="100" y="57">|z|</text>
    <text x="214" y="28">z = a + bi</text><text x="214" y="165">z̄ = a − bi</text>`,
};

export function lectureFigure(id) {
  if (id === 'sets') return earlyFigure('figure/natSet_subset_intSet');
  if (id === 'primes') return earlyFigure('figure/primes_le_twelve');
  const { drawing, caption, box } = { diagonal, clock, plane, divisionLine, clockFive }[id];
  return `<figure class="tutor-figure"><svg dir="ltr" viewBox="${box}" aria-hidden="true" focusable="false">${drawing}</svg>
    <figcaption>${md(L(caption))}</figcaption></figure>`;
}

const divisionLine = {
  box:'0 0 310 102', caption:w('שתי קפיצות של 3 מגיעות ל־6. נשארת יחידה אחת עד 7. קפיצה שלישית תגיע ל־9 ותעבור את 7.','Two jumps of 3 reach 6. One unit remains to reach 7. A third jump would reach 9 and overshoot.'),
  drawing:`<path d="M15 52H300l-6 -4m6 4-6 4"/><path class="accent" d="M23 47Q63 8 104 47m-7 -2 7 2-2 -7M106 47Q146 8 187 47m-7 -2 7 2-2 -7M188 52h28"/>
    ${Array.from({length:11},(_,i) => `<path d="M${20+28*i} 48v8"/>`).join('')}
    ${[0,1,2,3].map(i => `<text x="${20+84*i}" y="76">${i}·3</text>`).join('')}
    <circle cx="216" cy="52" r="3"/><text x="64" y="22">+3</text><text x="148" y="22">+3</text><text x="224" y="36">m = 7</text><text x="205" y="95">r = 1</text>`,
};
const clockFive = {
  box:'0 0 200 185',caption:w('ב־ℤ₅ מתחילים ב־3 ומוסיפים ארבע פעמים 1. עוברים דרך 4, 0 ו־1 ומגיעים ל־2.','In ℤ₅ start at 3 and add one four times. Pass through 4, 0 and 1 to reach 2.'),
  drawing:`<circle class="rim" cx="100" cy="85" r="59"/><path class="guide" d="M100 85L76 119"/><path class="accent" d="M100 85L124 119M58 142A71 71 0 1 1 142 142m2 -9-2 9 9 -1"/>
    ${[0,1,2,3,4].map(i => { const a = 2*Math.PI*i/5; return `<text x="${100+46*Math.sin(a)}" y="${90-46*Math.cos(a)}">${i}</text>`; }).join('')}
    <circle cx="100" cy="85" r="2.5"/><text x="100" y="170">+4</text>`,
};
