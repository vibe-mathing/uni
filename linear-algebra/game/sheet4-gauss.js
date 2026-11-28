import { words, grid, selection, step, ex } from './workbook-items.js';

const A = [[0,0,2,1],[2,1,1,1],[1,2,1,0]];
const B = [[1,2],[3,1]];
const option = (value, he, en) => ({value, label: en ? words(he,en) : he});
const pick = (label, correct, ...options) => selection(label, correct, options);
const entry = (label,n) => grid(label,[[n]]);
const reduction = (label,matrix,modulus) => ({label, reduction:{matrix,modulus}});

// Scan the current matrix as in Lesson 3. The first r established pivot
// columns already have a single 1 in the appropriate row.
function pendingPivot(matrix) {
  let r = 0;
  for (let j = 0; j < matrix[0].length && r < matrix.length; j++) {
    if (matrix.slice(r).every(row => row[j] === '0')) continue;
    if (matrix[r][j] !== '1' || matrix.some((row,i) => i !== r && row[j] !== '0')) return {r,j};
    r++;
  }
  return null;
}

function pivotRowUsed(op) {
  if (op.kind === 'swap') return Math.min(op.target,op.source);
  return op.kind === 'add' ? op.source : op.target;
}

// Any available row can supply the pivot. Once selected, only that row
// may be normalized, and it clears other rows in any order.
function followsAlgorithm(before, op, after, prior) {
  const active = pendingPivot(before);
  if (!active) return false;
  const {r,j} = active;
  if (op.kind === 'swap') {
    if (prior.length && pivotRowUsed(prior.at(-1)) === r) return false;
    const other = op.target === r ? op.source : op.target;
    return (op.target === r || op.source === r) && other > r && before[other][j] !== '0';
  }
  if (op.kind === 'scale') return op.target === r && before[r][j] !== '0' && after[r][j] === '1' &&
    (!prior.length || pivotRowUsed(prior.at(-1)) !== r || prior.at(-1).kind === 'swap');
  return op.kind === 'add' && op.source === r && before[r][j] === '1' && op.target !== r &&
    after[op.target][j] === '0';
}

const gauss = {label:'A', reduction:{
  matrix:A, modulus:3, acceptOperation:followsAlgorithm,
  columnOf:matrix => { const pivot = pendingPivot(matrix); return pivot ? pivot.j + 1 : null; },
}};
const columns = [1,2,3,4];

export const sheet4Gauss = [
  ex('ex4-3a',3,'3א',[
    step('עברו על העמודות משמאל לימין. בחרו שורת ציר מבין השורות שעוד נותרו, העבירו אותה למקומה אם צריך, נרמלו ואפסו את שאר העמודה. דלגו על עמודה שכולה אפסים בשורות שנותרו.',
      'Process the columns from left to right. Choose an available pivot row, swap it into place if needed, normalize it, and clear the other entries in its column. Skip columns that are zero in the remaining rows.',gauss),
    step('בכל עמודה רשמו כמה איברים מובילים כבר נמצאו לפני הטיפול בה וכמה נמצאו בסופו. כללו גם את העמודות שדילגתם עליהן.',
      'For each column, enter the number of pivots found before and after processing it, including skipped columns.',
      grid(words('מספר האיברים המובילים בכל עמודה','Number of pivots at each column'),[[0,1],[1,1],[1,2],[2,2]],
        [words('r בתחילה','r before'),words('r בסוף','r after')],columns)),
    step('רשמו לפי הסדר את מספרי העמודות המובילות שמצאתם.',
      'Give the indices of the pivot columns in increasing order.',grid('J',[[1,3]],['j₁','j₂'])),
  ],{},words('הריצו את אלגוריתם גאוס על A מעל השדה ℤ₃. בתחילה r = 0. הבחירות שלכם קובעות את סדרת הפעולות.',
    'Run the Gaussian elimination algorithm on A over the field ℤ₃, starting with r = 0. Your choices determine the sequence of operations.')),

  ex('ex4-3b',4,'3ב',[
    step('מצאו את הצורה המדורגת הקנונית מעל השדה ℝ בעזרת פעולות שורה שתבחרו.',
      'Find the reduced row echelon form over the real field ℝ using your own row operations.',reduction('A ∈ M₂×₂(ℝ)',B)),
    step('דרגו מחדש את אותה מטריצה, הפעם מעל השדה ℤ₅.', 'Reduce the original matrix again, now over the field ℤ₅.',reduction('A ∈ M₂×₂(ℤ₅)',B,5)),
    step('מצאו את הצורה המדורגת הקנונית מעל השדה ℤ₇.', 'Find the reduced row echelon form over the field ℤ₇.',reduction('A ∈ M₂×₂(ℤ₇)',B,7)),
    step('כדי לטפל בראשוני כללי p, בצעו על הנציגים השלמים את החישוב R₂ → R₂ − 3R₁. כתבו את השורה השנייה לפני צמצום מודולו p.',
      'For a general prime p, compute R₂ → R₂ − 3R₁ using integer representatives. Enter the second row before reducing its entries modulo p.',grid('R₂',[[0,-5]])),
    step('מתי אפשר לנרמל את האיבר השני של השורה החדשה ולקבל איבר מוביל נוסף? הסיקו בדיוק לאילו ראשוניים מתקיים A ∼ I₂.',
      'When can the second entry of that row be normalized to give another pivot? Deduce exactly which primes give A ∼ I₂.',
      pick(words('התנאי לנרמול','Condition for normalization'),'nonzero',
        option('positive','הנציג השלם חיובי','Its integer representative is positive'),
        option('nonzero','האיבר שונה מאפס ב־ℤₚ','The entry is nonzero in ℤₚ'),
        option('one','האיבר כבר שווה ל־1 ב־ℤₚ','The entry already equals 1 in ℤₚ')),
      pick('A ∼ I₂','except-five',option('all','לכל p ראשוני','For every prime p'),option('only-five','p = 5'),option('except-five','p ≠ 5')),
      pick(words('מה מכריע במקרה של שורת אפסים?','What settles the zero-row case?'),'different',
        option('different','הצורה הקנונית שונה מזו של I₂ ולכן המטריצות אינן שקולות שורה','The reduced form differs from that of I₂, so the matrices are not row equivalent'),
        option('square','כל מטריצה ריבועית שקולה שורה ל־I₂','Every square matrix is row equivalent to I₂'))),
  ],{},words('השוו בין הדירוגים של אותה מטריצה מעל השדות ℝ, ℤ₅ ו־ℤ₇. אחר כך אפיינו את כל הראשוניים p שעבורם A שקולה שורה ל־I₂ מעל ℤₚ.',
    'Compare the reductions of the same matrix over ℝ, ℤ₅ and ℤ₇. Then characterize all primes p for which A is row equivalent to I₂ over ℤₚ.')),

  ex('ex4-3c',4,'3ג',[
    step('נניח שכל איברי העמודה j הם אפס. מה קורה לאיברים המושפעים בכל אחת משלוש פעולות השורה?',
      'Assume every entry in column j is zero. Identify what happens to the affected entries for each elementary row operation.',
      pick(words('החלפת שורות','Swapping rows'),'swap-zero',
        option('move-col','העמודה מחליפה מקום עם עמודה אחרת','The column changes places with another column'),
        option('swap-zero','שני אפסים מחליפים מקומות באותה עמודה','Two zeros exchange places in the same column')),
      pick(words('כפל שורה ב־c ≠ 0','Scaling a row by c ≠ 0'),'scale-zero',
        option('scale-zero','c · 0 = 0'),option('scale-one','c · 1 = c')),
      pick('Rᵢ → Rᵢ + cRₖ','add-zero',option('add-nonzero','0 + c · 1 = c'),option('add-zero','0 + c · 0 = 0'))),
    step('בהינתן A ∼ B, הרחיבו את הטיעון מפעולה אחת לסדרה כולה, והוכיחו גם את הכיוון ההפוך.',
      'Given A ∼ B, extend the result from one operation to the entire sequence and justify the reverse implication.',
      pick(words('מעבר מ־A ל־B','From A to B'),'iterate',
        option('same','המטריצות בהכרח שוות','The two matrices must be equal'),
        option('iterate','מפעילים את שימור עמודת האפסים בכל צעד של סדרת הפעולות','Apply preservation of the zero column at each step of the sequence'),
        option('row','לשקולות שורה יש תמיד אותה שורה ראשונה','Row equivalent matrices always have the same first row')),
      pick(words('מעבר מ־B ל־A','From B to A'),'reverse',
        option('reverse','הפעולות הפיכות ולכן אפשר להפעיל את אותו טיעון בכיוון ההפוך','Row operations are invertible, so apply the argument along the reverse sequence'),
        option('column','פעולת שורה היא גם פעולת עמודה','A row operation is also a column operation'))),
    step('תהי R הצורה המדורגת הקנונית של A. העמודה הראשונה של A מכילה איבר שונה מאפס. השתמשו בשקילות שהוכחתם ובהגדרת איבר מוביל.',
      'Let R be the reduced row echelon form of A, whose first column contains a nonzero entry. Use the equivalence you proved and the definition of a leading entry.',
      pick(words('העמודה הראשונה של R','The first column of R'),'nonzero',
        option('same','היא שווה איבר־איבר לעמודה הראשונה של A','It agrees entry by entry with the first column of A'),
        option('could-zero','היא עשויה להיות עמודת אפסים','It might be a zero column'),
        option('nonzero','יש בה איבר שונה מאפס','It has a nonzero entry')),
      pick(words('מדוע העמודה מובילה?','Why is that column a pivot column?'),'first',
        option('first','האיבר השונה מאפס בעמודה הראשונה הוא הראשון בשורתו','The nonzero entry in column one is the first entry of its row'),
        option('every','כל עמודה עם איבר שונה מאפס היא עמודה מובילה','Every column that contains a nonzero entry is a pivot column')),
      entry('j₁',1)),
  ],{},words('יהי F שדה, ויהיו A ו־B מטריצות מסדר m×n מעל F השקולות שורה. לכל 1 ≤ j ≤ n הוכיחו שהעמודה j של A היא עמודת אפסים אם ורק אם העמודה j של B היא עמודת אפסים. מה נובע מכך על האיבר המוביל הראשון כשעמודה 1 של A אינה עמודת אפסים?',
    'Let A and B be row equivalent m×n matrices over a field F. For any 1 ≤ j ≤ n, prove that column j of A is zero exactly when column j of B is zero. What does this tell you about the first pivot when the first column of A is nonzero?')),
];
