import { words } from './workbook-items.js';

const powers = 'remark/mat_mul_assoc';
const product = words('הגדרת כפל מטריצות לפי שורה ועמודה', 'Row-by-column matrix multiplication');
const successor = words('הגדרת החזקה הבאה', 'Definition of the next power');
const substitute = words('הצבה בשוויון', 'Substitution in an equality');

// In both conjectures the candidate Uₖ is defined for every positive integer k.
// The induction hypothesis stays inside its implication.
function inductionProof({part, id, matrix, entries, candidate, title, multiplication, hint}) {
  return {
    id, lesson:5, sheet:'ex5', part, concept:powers, title, hint,
    prompt:words('נתונה מעל ℝ המטריצה ' + matrix + ' = ' + entries + '. לכל שלם k ≥ 1 נסמן Uₖ = ' + candidate +
      '. הוכיחו באינדוקציה את הנוסחה ' + matrix + 'ᵏ = Uₖ.',
      'Over ℝ, let ' + matrix + ' = ' + entries + '. For each integer k ≥ 1 put Uₖ = ' + candidate +
      '. Prove by induction that ' + matrix + 'ᵏ = Uₖ.'),
    claims:{data:matrix + ' = ' + entries, base:matrix + '¹ = U₁',
      next:matrix + 'ᵏ⁺¹ = ' + matrix + 'ᵏ' + matrix,
      product:'Uₖ' + matrix + ' = Uₖ₊₁',
      rewrite:matrix + 'ᵏ = Uₖ ⇒ ' + matrix + 'ᵏ⁺¹ = Uₖ' + matrix,
      step:matrix + 'ᵏ = Uₖ ⇒ ' + matrix + 'ᵏ⁺¹ = Uₖ₊₁', result:'∀k ≥ 1, ' + matrix + 'ᵏ = Uₖ'},
    reasons:{base:words('חזקה ראשונה והצבת k = 1 בנוסחה', 'First power and substitution of k = 1'),
      successor, multiplication, substitute,
      induction:words('אינדוקציה שלמה מן הבסיס k = 1 וצעד המעבר', 'Mathematical induction from the base k = 1 and the induction step')},
    rules:[['data','given',[]], ['base','base',['data']], ['next','successor',[]],
      ['product','multiplication',['data']], ['rewrite','substitute',['next']],
      ['step','substitute',['rewrite','product']], ['result','induction',['base','step']]],
    goal:'result',
  };
}

export const EX5_PRODUCT_CHECK = {
  // LinAlg.Ex5.q1_d_check
  id:'proof-ex5-1d', lesson:5, sheet:'ex5', part:'1ד', concept:'theorem (1)/mat_mul_assoc',
  title:words('בדיקת חוק הקיבוץ על P, Q ועמודה x', 'Checking associativity for P, Q and the column x'),
  prompt:words('מעל ℝ נתונות P = [1 0 −1; 2 1 0], Q = [0 1 0; 1 0 1; 2 0 1] ו־x = [1; −1; 2]. בדקו בחישוב משני הצדדים כי (PQ)x = P(Qx), ומצאו את העמודה המשותפת.',
    'Over ℝ, let P = [1 0 −1; 2 1 0], Q = [0 1 0; 1 0 1; 2 0 1] and x = [1; −1; 2]. Evaluate both parenthesizations to verify (PQ)x = P(Qx) and identify their common column.'),
  hint:words('באגף אחד מתחילים ב־PQ ובאגף השני ב־Qx.', 'Start with PQ on one side and Qx on the other.'),
  claims:{data:'P = [1 0 −1; 2 1 0], Q = [0 1 0; 1 0 1; 2 0 1], x = [1; −1; 2]',
    pq:'PQ = [−2 1 −1; 1 2 1]', qx:'Qx = [−1; 3; 4]', left:'(PQ)x = [−5; 1]', right:'P(Qx) = [−5; 1]',
    result:'(PQ)x = P(Qx) = [−5; 1]'},
  reasons:{product, compose:words('כפל המטריצה שחושבה בעמודה המתאימה', 'Multiply using the computed matrix or column'),
    common:words('שני האגפים שווים לאותה עמודה', 'Both sides equal the same column')},
  rules:[['data','given',[]], ['pq','product',['data']], ['qx','product',['data']],
    ['left','compose',['pq','data']], ['right','compose',['qx','data']], ['result','common',['left','right']]],
  goal:'result',
};

export const EX5_POWER_PROOFS = [
  {
    // LinAlg.Ex5.q3_a_geom_sq, q3_a_geom_cube, q3_a_geom_four
    id:'proof-ex5-3a', lesson:5, sheet:'ex5', part:'3א', concept:powers,
    title:words('המשמעות הגאומטרית של חזקות מטריצת הסיבוב', 'The geometric meaning of powers of the rotation matrix'),
    prompt:words('תהי R = [0 −1; 1 0] מעל ℝ. משיעור 3 ידוע ש־Rv מסובב את v ברבע סיבוב נגד כיוון השעון סביב הראשית. הסבירו בעזרת הרכבת סיבובים מה עושות R², R³ ו־R⁴.',
      'Let R = [0 −1; 1 0] over ℝ. By Lesson 3, Rv rotates v a quarter turn counterclockwise about the origin. Use composition of rotations to explain the actions of R², R³ and R⁴.'),
    hint:words('מה עושה כל כפל נוסף ב־R לזווית הסיבוב?', 'What does one further multiplication by R do to the angle?'),
    claims:{quarter:words('R מסובבת ב־90° נגד כיוון השעון.', 'R rotates by 90° counterclockwise.'),
      composition:'R²v = R(Rv), R³v = R(R²v), R⁴v = R(R³v)',
      twice:words('R² מסובבת ב־180° ולכן R²v = −v.', 'R² rotates by 180°, so R²v = −v.'),
      thrice:words('R³ מסובבת ב־270° נגד כיוון השעון.', 'R³ rotates by 270° counterclockwise.'),
      four:words('R⁴ מסובבת ב־360° ולכן R⁴v = v.', 'R⁴ rotates by 360°, so R⁴v = v.'),
      result:words('R² היא חצי סיבוב, R³ היא רבע סיבוב בכיוון השעון ו־R⁴ היא הזהות.',
        'R² is a half turn, R³ is a clockwise quarter turn and R⁴ is the identity.')},
    reasons:{powers:words('חזקות והרכבת פעולות לפי (AB)v = A(Bv)', 'Powers and composition via (AB)v = A(Bv)'),
      angles:words('חיבור זוויות בסיבובים סביב אותה ראשית', 'Add angles of rotations about the same center'),
      angles360:words('זיהוי הסיבובים לפי הזוויות מודולו 360°', 'Identify rotations by their angles modulo 360°')},
    rules:[['quarter','given',[]], ['composition','powers',[]], ['twice','angles',['quarter','composition']],
      ['thrice','angles',['twice','quarter','composition']], ['four','angles',['thrice','quarter','composition']],
      ['result','angles360',['twice','thrice','four']]],
    goal:'result',
  },
  // LinAlg.Ex5.q3_b, q3_c
  inductionProof({part:'3ב', id:'proof-ex5-3b', matrix:'N', entries:'[1 1; 0 1]', candidate:'[1 k; 0 1]',
    title:words('הוכחת הנוסחה לחזקות N באינדוקציה', 'Proving the formula for powers of N by induction'),
    multiplication:words('נוסחת שורה כפול עמודה במכפלה UₖN מוסיפה 1 לאיבר (1,2)', 'Use the row-by-column product UₖN to add 1 to entry (1,2)'),
    hint:words('התחילו ב־k = 1. כדי לעבור לחזקה הבאה, כפלו את Uₖ ב־N מימין.',
      'Start at k = 1. Multiply Uₖ by N on the right to pass to the next power.')}),
  inductionProof({part:'3ג', id:'proof-ex5-3c', matrix:'D', entries:'[2 0 0; 0 −1 0; 0 0 3]',
    candidate:'diag(2ᵏ, (−1)ᵏ, 3ᵏ)',
    title:words('הוכחת הנוסחה לחזקות מטריצה אלכסונית', 'Proving the formula for powers of a diagonal matrix'),
    multiplication:words('כפל שתי מטריצות אלכסוניות לפי האיברים באלכסון', 'Multiply diagonal matrices by multiplying corresponding diagonal entries'),
    hint:words('בדקו מה מתקבל בכל מקום באלכסון של UₖD ומה קורה מחוץ לאלכסון.',
      'Inspect each diagonal entry of UₖD and check what happens off the diagonal.')}),
  {
    // LinAlg.Ex5.q3_d_period and q3_d
    id:'proof-ex5-3d', lesson:5, sheet:'ex5', part:'3ד', concept:powers,
    title:words('מחזוריות החזקות של M מעל ℤ₂', 'Periodicity of the powers of M over ℤ₂'),
    prompt:words('מעל ℤ₂ נתונה M = [1 1; 1 0]. הראו כיצד M³ קובעת את M¹⁰⁰ באמצעות מחזוריות החזקות.',
      'Over ℤ₂, let M = [1 1; 1 0]. Show how M³ determines M¹⁰⁰ through periodicity of the powers.'),
    hint:words('חשבו את M³. כיצד היא מקשרת בין החזקות בעלות המעריכים k ו־k + 3?',
      'Compute M³. How does it connect the powers with exponents k and k + 3?'),
    claims:{data:'M = [1 1; 1 0]', sq:'M² = [0 1; 1 1]', cube:'M³ = I₂',
      split:'Mᵏ⁺³ = MᵏM³', period:'∀k ≥ 1, Mᵏ⁺³ = Mᵏ', exponent:'100 = 1 + 33·3',
      result:'M¹⁰⁰ = M'},
    reasons:{product:words('כפל מטריצות בחשבון מודולו 2', 'Matrix multiplication modulo 2'),
      addPowers:words('חוק החזקות לסכום מעריכים', 'Power law for a sum of exponents'),
      identity:words('הצבה וכפל במטריצת היחידה', 'Substitute and multiply by the identity'),
      integer:words('חשבון במספרים השלמים', 'Integer arithmetic'),
      repeat:words('הפעלת המחזוריות 33 פעמים', 'Apply the period 33 times')},
    rules:[['data','given',[]], ['sq','product',['data']], ['cube','product',['sq','data']], ['split','addPowers',[]],
      ['period','identity',['split','cube']], ['exponent','integer',[]], ['result','repeat',['period','exponent']]],
    goal:'result',
  },
];
