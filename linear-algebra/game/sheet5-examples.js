import { add, number, times } from './gaussian.js';
import { ex, grid, selection, step, words } from './workbook-items.js';

const option = (value, he, en) => ({value, label: en ? words(he,en) : he});
const reason = words('הנימוק', 'Reason');
const feedback = (he, en) => ({index:0, detail:words(he,en)});

export function multiply(left, right) {
  return left.map(row => right[0].map((_, j) =>
    row.reduce((sum, value, k) => add(sum, times(number(value), number(right[k][j]))), '0')));
}

const isZero = matrix => matrix.every(row => row.every(v => v === '0'));
const equal = (a, b) => a.every((row, i) => row.every((v, j) => v === b[i][j]));
const unit = [['1','0'],['0','1']];
const minusUnit = [['-1','0'],['0','-1']];

export function checkSquareExample([text = ''], verify) {
  // Accept a row on each line, semicolon-separated rows, or nested brackets.
  const source = text.trim().replace(/\]\s*,?\s*\[/g, ';').replace(/[[\]]/g, '')
    .replace(/\s*\/\s*/g, '/').trim();
  const rows = source.split(/\s*;\s*|\r?\n/).map(row => row.trim().split(row.includes(',') ? /\s*,\s*/ : /\s+/));
  if (!source || rows.some(row => row.length !== rows.length)) {
    return feedback('הזינו מטריצה ריבועית. כתבו כל שורה בשורה נפרדת או הפרידו את השורות בנקודה־פסיק.',
      'Enter a square matrix. Start each row on a new line or separate rows with semicolons.');
  }
  let a;
  try { a = rows.map(row => row.map(number)); }
  catch { return feedback('כתבו בכל מקום מספר שלם, שבר או מספר עשרוני.', 'Use an integer, fraction or decimal in every entry.'); }
  return verify(a);
}

function squareZero(values) {
  return checkSquareExample(values, a => {
    if (isZero(a)) return feedback('דרושה מטריצה שבה לפחות איבר אחד שונה מאפס.', 'At least one entry of A must be nonzero.');
    return isZero(multiply(a,a)) ? null : feedback('חשבו את A². כל שורה של A צריכה לתת אפס בכפל בכל עמודה של A.',
      'Check A². Every row of A must give zero when multiplied by every column of A.');
  });
}

function exampleGrid(pair, verify) {
  const rows = pair ? ['R₁(A)','R₂(A)','R₁(B)','R₂(B)'] : ['R₁(A)','R₂(A)'];
  return {
    ...grid(pair ? words('המטריצות A ו־B', 'Matrices A and B') : 'A', rows.map(() => ['','']), undefined, rows),
    check(values) {
      const cells = [];
      for (let index = 0; index < rows.length * 2; index++) {
        try { cells.push(number(values[index])); }
        catch { return {index, code:'number'}; }
      }
      const a = [cells.slice(0,2), cells.slice(2,4)];
      const b = pair ? [cells.slice(4,6), cells.slice(6,8)] : undefined;
      return verify(a,b);
    },
  };
}

const zeroProduct = exampleGrid(true, (a,b) => {
  if (!isZero(multiply(a,b))) return feedback('יש ב־AB איבר שונה מאפס. בדקו את מכפלות השורות של A בעמודות של B.',
    'An entry of AB is nonzero. Check the rows of A against the columns of B.');
  return isZero(multiply(b,a)) ? feedback('גם BA מתאפסת. בחרו את A ואת B כך שלפחות איבר אחד של BA יהיה שונה מאפס.',
    'BA is also zero. Choose A and B so at least one entry of BA is nonzero.') : null;
});

const involution = exampleGrid(false, a => {
  if (equal(a,unit) || equal(a,minusUnit)) return feedback('חפשו מטריצה שונה גם מ־I₂ וגם מ־−I₂.',
    'Choose a matrix different from both I₂ and −I₂.');
  return equal(multiply(a,a),unit) ? null : feedback('בדקו את A². דרושים שני אחדים באלכסון ושני אפסים מחוץ לו.',
    'Check A². Its diagonal entries must both be 1 and its off-diagonal entries must be 0.');
});

const noncommuting = exampleGrid(true, (a,b) => equal(multiply(a,b),multiply(b,a))
  ? feedback('במטריצות שבחרתם AB = BA ולכן שתי הנוסחאות נותנות אותה תוצאה. חפשו זוג שבו AB ו־BA נבדלות לפחות באיבר אחד.',
    'Your matrices give AB = BA, so the formulas agree. Choose a pair for which AB and BA differ in at least one entry.') : null);

export const sheet5Examples = [
  ex('ex5-5a',5,'5א',[
    step('אפשר להתחיל בסדר 2×2. כתבו כל שורה בשורה נפרדת והפרידו את האיברים ברווחים או בפסיקים.',
      'You can start with a 2×2 matrix. Enter one row per line and separate entries with spaces or commas.',
      {label:'A', longText:true, check:squareZero}),
    step('כעת יהי a איבר של שדה F, ונניח ש־a² = 0. הסיקו מסקנה על a ונמקו.',
      'Now let a be an element of a field F and suppose a² = 0. What follows about a, and why?',
      selection('a² = 0 ⇒ ?', 'zero', [option('one','a = 1'), option('zero','a = 0'), option('minus-one','a = −1')]),
      selection(reason,'no-zero-divisors',[
        option('comm','כפל בשדה מקיים את חוק החילוף','Multiplication in a field is commutative'),
        option('no-zero-divisors','בשדה אין מחלקי אפס','A field has no zero divisors'),
        option('identity','בשדה קיים איבר ניטרלי לכפל','A field has a multiplicative identity'),
      ])),
  ],{},words('מצאו מטריצה ריבועית A מעל ℝ המקיימת A ≠ 0 וגם A² = 0. השוו לאיבר בשדה.',
    'Find a square matrix A over ℝ with A ≠ 0 and A² = 0. Compare this with an element of a field.')),

  ex('ex5-5b',5,'5ב',[
    step('הזינו את שתי השורות של A ואחריהן את שתי השורות של B.',
      'Enter the two rows of A followed by the two rows of B.',zeroProduct),
  ],{},words('מצאו שתי מטריצות A ו־B מסדר 2×2 מעל ℝ שעבורן AB = 0 ואילו BA ≠ 0.',
    'Find two 2×2 matrices A and B over ℝ such that AB = 0 and BA ≠ 0.')),

  ex('ex5-5c',5,'5ג',[
    step('הזינו מטריצה המקיימת את שלושת התנאים.', 'Enter a matrix satisfying all three conditions.',involution),
  ],{},words('מצאו A מסדר 2×2 מעל ℝ כך ש־A² = I₂, ‏A ≠ I₂ וגם A ≠ −I₂.',
    'Find a 2×2 matrix A over ℝ satisfying A² = I₂, A ≠ I₂ and A ≠ −I₂.')),

  ex('ex5-5d',5,'5ד',[
    step('כתבו את הריבוע כמכפלה של שני סכומים. פתחו תחילה את הסכום שבגורם השמאלי ובחרו את הנימוק.',
      'Write the square as a product of two sums. Expand the sum in the left factor and justify the step.',
      selection('(A + B)(A + B) = ?', 'distribute', [
        option('squares','A² + B²'), option('distribute','A(A + B) + B(A + B)'), option('one-factor','A(A + B) + B'),
      ]),
      selection(reason,'dist',[
        option('group','חוק הקיבוץ לכפל','Associativity of multiplication'),option('dist','חוק הפילוג','Distributivity'),
      ])),
    step('הפעילו את חוק הפילוג שוב ושמרו על סדר הגורמים בכל מכפלה. אילו מכפלות ממלאות את שני המקומות לפי סדר הפיתוח?',
      'Distribute once more, keeping the factors in order within each product. Which terms fill the two gaps in expansion order?',
      selection('A(A + B) = A² + □','ab',[option('ba','BA'),option('ab','AB'),option('bb','B²')]),
      selection('B(A + B) = □ + B²','ba',[option('ba','BA'),option('ab','AB'),option('aa','A²')])),
    step('השוו את הפיתוח שמצאתם לנוסחה עם 2AB, כאשר 2AB = AB + AB. צמצמו מחוברים משותפים וקבעו מה מתקבל. מה מבטיח שגם הכיוון ההפוך נכון?',
      'Compare your expansion with the expression containing 2AB, where 2AB = AB + AB. Cancel common summands. What remains, and why does the reverse implication hold?',
      selection('A² + AB + BA + B² = A² + AB + AB + B² ⇔ ?', 'commute', [
        option('equal','A = B'),option('squares','A² = B²'),option('commute','BA = AB'),
      ]),
      selection(reason,'restore',[
        option('divide','מחלקים את שני האגפים ב־2','Divide both sides by 2'),
        option('restore','מוסיפים לשני האגפים את המחוברים שצומצמו','Add the cancelled summands back to both sides'),
        option('swap','מחליפים את סדר הגורמים בכל מכפלת מטריצות','Reverse the factors in every matrix product'),
      ])),
    step('תנו דוגמה נגדית לנוסחה (A + B)² = A² + 2AB + B² בעזרת שתי מטריצות מסדר 2×2 מעל ℝ.',
      'Give a counterexample to (A + B)² = A² + 2AB + B² using two 2×2 matrices over ℝ.',noncommuting),
  ],{},words('יהיו A ו־B מטריצות מסדר n×n מעל שדה F. הוכיחו ש־(A + B)² = A² + AB + BA + B². מתי אפשר לאחד את האיברים המעורבים ל־2AB?',
    'Let A and B be n×n matrices over a field F. Prove (A + B)² = A² + AB + BA + B². When can the mixed terms be combined into 2AB?')),
];
