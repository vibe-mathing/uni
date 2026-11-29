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
for (const [id, name, caption] of [
  ['switchAdd', 'a + b', w('חיבור במערכת המתג', 'Addition in the switch system')],
  ['switchMul', 'a·b', w('כפל במערכת המתג', 'Multiplication in the switch system')],
]) {
  const [headings, ...rows] = switchTables[name];
  comparisons[id] = { caption, headings, rows, ltr: true };
}

function cell(value) {
  return typeof value === 'object' ? esc(L(value)) : `<bdi dir="ltr">${esc(value)}</bdi>`;
}

export function lectureTable(id, renderValue = cell) {
  const { caption, headings, rows, ltr } = comparisons[id];
  return `<div class="tutor-table-scroll"><table${ltr ? ' dir="ltr"' : ''}><caption>${esc(L(caption))}</caption>
    <thead><tr>${headings.map(h => `<th scope="col">${cell(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, ...values], r) => `<tr><th scope="row">${cell(label)}</th>${values.map((v,c) => `<td>${renderValue(v, r, c, label, headings[c+1])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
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
  const { drawing, caption, box } = { diagonal, clock, plane }[id];
  return `<figure class="tutor-figure"><svg dir="ltr" viewBox="${box}" aria-hidden="true" focusable="false">${drawing}</svg>
    <figcaption>${md(L(caption))}</figcaption></figure>`;
}
