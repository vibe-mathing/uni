import { number, satisfies } from './gaussian.js';
import { lesson4Practice } from '../lesson-4-practice.js';
import { lesson4Quiz } from '../lesson-4-quiz.js';
import { earlyPractice } from '../early-practice.js';
import { tutorial1 } from './tutorial-1.js';
import { tutorial2 } from './tutorial-2.js';
import { tutorial3 } from './tutorial-3.js';
import { tutorial4 } from './tutorial-4.js';
import { tutorial5 } from './tutorial-5.js';
import { tutorial6 } from './tutorial-6.js';
import { lectureProofWorkbooks } from '../private-lecture-practice.js';
import { lesson5Practice } from '../lesson-5-practice.js';
import { lesson6Practice } from '../lesson-6-practice.js';
import { words, grid, step, choice, ex } from './workbook-items.js';
import { matchesSystemRow } from './sheet-three.js';
import { fieldSheetWorkbook } from './field-sheets.js';
import { complexSheet } from './complex-sheet.js';
import { trigPractice } from './trig-practice.js';
import { residueSheet } from './residue-sheet.js';
import { matrixSheet } from './matrix-sheet.js';
import { sheet4Homogeneous } from './sheet4-homogeneous.js';
import { sheet4Equivalence } from './sheet4-equivalence.js';
import { sheet4Gauss } from './sheet4-gauss.js';
import { sheet5Products } from './sheet5-products.js';
import { sheet5Powers } from './sheet5-powers.js';
import { sheet5Examples } from './sheet5-examples.js';
import { sheet6 } from './sheet6.js';
import { quiz1Constraints } from './quiz1-constraints.js';
import { quiz1Transpose } from './quiz1-transpose.js';
import { quiz2Practice } from './quiz2-practice.js';
import { reductionDone } from './workbook-reduction.js';

const complex = (label, re, im) => grid(label, [[re, im]], ['Re','Im']);
const dimensions = (label, m, n) => grid(label, [[m,n]], [words('שורות','Rows'),words('עמודות','Columns')]);
const product = (a,b) => a.map(row => b[0].map((_, j) => row.reduce((total, v, k) => total + v*b[k][j], 0)));
const zw = words('נתונים המספרים המרוכבים z = 2 − 3i ו־w = 1 + 2i.', 'Let z = 2 − 3i and w = 1 + 2i in ℂ.');
const A = [[1,2],[0,1]], B = [[1,0],[3,1]];
const C = [[1,0,2],[-1,3,1]], D = [[1,2],[0,1],[3,-1]];
const u = [[1],[2],[3]], w = [[4,5,6]];
const P = [[1,0,-1],[2,1,0]], Q = [[0,1,0],[1,0,1],[2,0,1]], x = [[1],[-1],[2]];
const square = [[1,2],[3,4]];
const real = words('המטריצות מעל השדה ℝ.', 'The matrices are over the field ℝ.');
const residues = [0,1,2,3];
const table4 = op => residues.map(r => residues.map(c => op(r,c) % 4));
const kernels = [
  {A:[[1,0,-1],[0,1,2]], B:[[1,0,-1],[0,1,3]]},
  {A:[[1,3,0],[0,0,1]], B:[[1,0,2],[0,1,-1]]},
];

export const workbook = [
  ...sheet6,
  {...ex('ex1-1d-example',1,'1ד',[
    step('תנו דוגמה מעל ℚ שבה ab = ac אבל b ≠ c. הזינו את שלושת הערכים.',
      'Give an example over ℚ with ab = ac and b ≠ c. Enter all three values.',
      {...grid('(a, b, c)',[[0,0,1]],['a','b','c']),check(values) {
        const entries = [];
        for (let i=0; i<3; i++) {
          try { entries.push(number(values[i])); } catch { return {index:i,code:'number'}; }
        }
        const [a,b,c] = entries;
        if (b === c) return {index:2,detail:words('בחרו ערכים שונים ל־b ול־c.','Choose distinct values for b and c.')};
        return a === '0' ? null : {index:0,detail:words('בדקו אם ab ו־ac שווים בדוגמה שלכם.','Check whether ab and ac are equal in your example.')};
      }})]),title:words('דוגמה נגדית לצמצום בכפל','A counterexample to multiplicative cancellation')},
  ...tutorial1, ...tutorial2, ...tutorial3,
  ...tutorial4, ...tutorial5, ...tutorial6,
  ...trigPractice,
  ...earlyPractice,
  ...lectureProofWorkbooks,
  ...fieldSheetWorkbook, ...complexSheet, ...residueSheet, ...matrixSheet,
  ...sheet4Homogeneous, ...sheet4Equivalence, ...sheet4Gauss,
  ...quiz1Constraints, quiz1Transpose, ...quiz2Practice,
  ex('ex1-4a',1,'4א',[
    step('חשבו את הסכום והמכפלה. הזינו את החלק הממשי ואת החלק המדומה של כל תוצאה.',
      'Find the sum and product. Enter the real and imaginary parts of each result.', complex('z + w',3,-1),complex('zw',8,1)),
    step('השלימו את הצמוד ואת הערך המוחלט. בערך המוחלט השלימו את המספר מתחת לשורש.',
      'Find the conjugate and the modulus. For the modulus enter the radicand.', complex('z̄',2,3),grid('|z| = √□',[[13]])),
  ],{},zw),
  ex('ex1-4b',1,'4ב',[
    step('חשבו את ההפכי של w.', 'Find the inverse of w.', complex('w⁻¹','1/5','-2/5')),
    step('חשבו את המנה וכתבו את חלקיה הממשי והמדומה.', 'Find the quotient and enter its real and imaginary parts.', complex('z / w','-4/5','-7/5')),
  ],{},zw),
  ex('ex1-4c',1,'4ג',[
    step('היעזרו במחזור החזקות של i. מה השארית בחלוקת 2026 ב־4?', 'Use the cycle of powers of i. What is the remainder of 2026 divided by 4?', grid('r',[[2]])),
    step('כתבו את החזקה לפי חלקיה הממשי והמדומה.', 'Give the real and imaginary parts of the power.',complex('i²⁰²⁶',-1,0)),
  ],{},words('בשדה ℂ מתקיים i² = −1.', 'In ℂ, i² = −1.')),
  ex('ex2-4a',2,'4א',[
    step('מצאו מנה q ושארית r לכל חלוקה, כך שיתקיים m = nq + r וגם 0 ≤ r < n.',
      'Find the quotient q and remainder r in each division, with m = nq + r and 0 ≤ r < n.',
      ...[[47,6],[6,47],[100,7]].map(([m,n]) => grid(`${m} ÷ ${n}`,[[Math.floor(m/n),m%n]],['q','r']))),
  ]),
  ex('ex2-5a',2,'5א',[
    step('השלימו את טבלת החיבור ב־ℤ₄ בעזרת הנציגים 0 עד 3.', 'Complete the addition table of ℤ₄ using representatives 0 to 3.',grid('⊕',table4((a,b)=>a+b),residues,residues)),
    step('השלימו את טבלת הכפל ב־ℤ₄.', 'Complete the multiplication table of ℤ₄.',grid('⊙',table4((a,b)=>a*b),residues,residues)),
  ]),
  ex('ex2-5b',2,'5ב',[
    step('בדקו בטבלת הכפל אם יש הופכי לכל אחד מהאיברים הבאים ב־ℤ₄.',
      'For each nonzero element of ℤ₄, decide whether it has a multiplicative inverse.',
      choice('1⁻¹ ∈ ℤ₄',true),choice('2⁻¹ ∈ ℤ₄',false),choice('3⁻¹ ∈ ℤ₄',true)),
    step('האם ℤ₄ עם החיבור והכפל מודולו 4 מקיימת את אקסיומות השדה?',
      'Does ℤ₄ with addition and multiplication modulo 4 satisfy the field axioms?',choice(words('ℤ₄ שדה','ℤ₄ is a field'),false)),
  ]),
  ex('ex2-5c',2,'5ג',[
    step('מצאו את ההפכי של כל איבר שונה מאפס בשדה ℤ₇. הזינו נציגים בין 1 ל־6.',
      'Find the inverse of every nonzero element of ℤ₇. Use representatives from 1 to 6.',
      grid('a⁻¹',[1,2,3,4,5,6].map(a => [[1,2,3,4,5,6].find(b => a*b%7 === 1)]),['a⁻¹'],[1,2,3,4,5,6])),
  ]),
  ex('ex2-5e',2,'5ה',[
    step('בדקו את כל ששת הערכים האפשריים של x בחוג ℤ₆. הזינו נציגים בין 0 ל־5.',
      'Check all six possible values of x in the ring ℤ₆. Enter representatives between 0 and 5.',
      grid('2x',[0,1,2,3,4,5].map(a=>[(2*a)%6]),['2x'],[0,1,2,3,4,5])),
    step('לפי הערכים שמצאתם, האם למשוואה יש פתרון ב־ℤ₆?', 'Do the values you found give a solution of this equation in ℤ₆?',choice('2x = 1',false)),
  ]),
  ex('ex4-2b',4,'2ב',kernels.map((pair,i) => ({
    ...step(`זוג ${i+1}. מצאו וקטור עמודה שפותר בדיוק אחת מהמערכות Ax = 0 ו־Bx = 0 מעל ℝ.`,
      `Pair ${i+1}. Find a column vector solving exactly one of Ax = 0 and Bx = 0 over ℝ.`,
      {label:'x', witness:pair, rows:['x₁','x₂','x₃']}), matrices:pair,
  }))),
  ex('ex5-1a',5,'1א',[
    step('חשבו את המכפלות בשני הסדרים.', 'Compute both products.', grid('AB',product(A,B)), grid('BA',product(B,A))),
    step('השוו את המכפלות שקיבלתם.', 'Compare the products you found.',choice('AB = BA',false)),
  ],{A,B},real),
  ex('ex5-1b',5,'1ב',[
    step('קבעו את סדר המכפלות.', 'Give the dimensions of the two products.', dimensions('CD',2,2),dimensions('DC',3,3)),
    step('חשבו כל מכפלה.', 'Compute each product.',grid('CD',product(C,D)),grid('DC',product(D,C))),
  ],{C,D},real),
  ex('ex5-1c',5,'1ג',[
    step('חשבו שורה כפול עמודה ועמודה כפול שורה.', 'Compute the row times the column and the column times the row.',grid('wu',product(w,u)),grid('uw',product(u,w))),
  ],{u,w},real),
  ex('ex5-1d',5,'1ד',[
    step('סמנו אם כל מכפלה מוגדרת לפי סדרי המטריצות.', 'For each product, indicate whether its dimensions allow it to be formed.',
      ...[['PQ',true],['QP',false],['Px',true],['xP',false],['Qx',true],['Q²',true]].map(([label,ok]) => choice(label,ok))),
    step('חשבו את המכפלות המוגדרות.', 'Compute the defined products.',
      grid('PQ',product(P,Q)),grid('Px',product(P,x)),grid('Qx',product(Q,x)),grid('Q²',product(Q,Q))),
    step('בדקו את חוק הקיבוץ על ידי חישוב שני האגפים.', 'Verify associativity by calculating both sides.',
      grid('(PQ)x',product(product(P,Q),x)),grid('P(Qx)',product(P,product(Q,x)))),
  ],{P,Q,x},real),
  ...lesson4Practice, ...lesson4Quiz,
  ...sheet5Products, ...sheet5Powers, ...sheet5Examples, ...lesson5Practice,
  {id:'les6-transpose',lesson:6,section:'transpose',concept:'transpose_apply',title:words('שחלוף מטריצה מלבנית','Transposing a rectangular matrix'),context:real,
    matrices:{A:[[1,-1,2],[0,3,1]]},steps:[
      step('מה סדר המטריצה המשוחלפת?', 'What are the dimensions of the transpose?', dimensions('Aᵀ',3,2)),
      step('כתבו את Aᵀ.', 'Enter Aᵀ.',grid('Aᵀ',[[1,0],[-1,3],[2,1]]))]},
  ...lesson6Practice,
  {id:'les6-trace',lesson:6,section:'trace',concept:'tr',title:words('עקבה במאפיינים שונים','Trace in different characteristics'),
    steps:[{...step('חשבו את העקבה של A מעל ℝ.', 'Find the trace of A over ℝ.',grid('tr(A)',[[5]])),matrices:{A:square}},
      step('חשבו את העקבה של מטריצת היחידה I₃ בשדה ℤ₃. כתבו נציג בין 0 ל־2.',
        'Find the trace of the identity I₃ over ℤ₃. Use a representative between 0 and 2.', grid('tr(I₃)',[[0]]))]},
];

export const answerShape = a => a.witness || a.nonzeroKernel ? [a.rows.length, 1] : [a.entries.length, a.entries[0].length];
export function checkAnswer(answer, values) {
  if (answer.reduction) return reductionDone(answer.reduction,values[0]) ? null : {index:0,code:'reduction'};
  if (answer.check) return answer.check(values);
  if (answer.options) return values[0] === answer.correct ? null : {index:0, code:'choice'};
  if (answer.equationRow) return matchesSystemRow(values[0],answer.equationRow) ? null : {index:0, code:'equation'};
  if ('choice' in answer) return values[0] === String(answer.choice) ? null : {index:0, code:'choice'};
  const [height, width] = answerShape(answer);
  const vector = [];
  for (let index=0; index < height*width; index++) {
    let v;
    try { v = number(values[index]); } catch { return {index, code:'number'}; }
    if (answer.witness || answer.nonzeroKernel) vector.push(v);
    else if (v !== number(answer.entries[Math.floor(index/width)][index%width])) return {index, code:'value'};
  }
  const solves = matrix => satisfies(matrix.map(row => [...row.map(String),'0']), vector, true);
  if (answer.nonzeroKernel && (vector.every(v => v === '0') || !solves(answer.nonzeroKernel))) {
    return {index:0, code:'nonzeroKernel'};
  }
  if (answer.witness) {
    if (solves(answer.witness.A) === solves(answer.witness.B)) return {index:0, code:'witness'};
  }
  return null;
}
