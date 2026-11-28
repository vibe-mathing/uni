import { words, ex, step, grid, selection } from './workbook-items.js';
import { expression } from './field-sheets.js';
import { number } from './gaussian.js';
import { rowScalar } from './workbook-reduction.js';

const option = (value, he, en) => ({value, label: en ? words(he,en) : he});
const real = words('כל האיברים במטריצות שייכים ל־ℝ.', 'All matrix entries lie in ℝ.');
const X = [['a','b'],['c','d']];
const N = [[1,1],[0,1]];
const swap = [[0,1],[1,0]];
const identity = [[1,0],[0,1]];

// Render the expressions as a matrix; the polynomial checker reads them in row order.
function symbolicMatrix(label, letters, entries) {
  return {...expression(label, letters, entries.flat().map(String)), entries};
}

function rotation(label, degrees) {
  return {...grid(label, [[degrees]]), check(values) {
    try {
      const angle = BigInt(number(String(values[0]).trim().replace(/°$/, '')));
      if ((angle - BigInt(degrees)) % 360n === 0n) return null;
    } catch { /* An equivalent angle must also be an integer number of degrees. */ }
    return {index:0, detail:words('בדקו את זווית הסיבוב במעלות ואת הכיוון שלה.',
      'Check the angle in degrees and its direction.')};
  }};
}

function binaryMatrix(label, entries) {
  const expected = entries.flat();
  return {...grid(label, entries), check(values) {
    for (const [index, entry] of expected.entries()) {
      try {
        if (rowScalar(values[index], 2) !== String(entry)) return {index, code:'value'};
      } catch {
        return {index, detail:words('הזינו איבר של ℤ₂. אם הזנתם שבר, המכנה שלו חייב להיות אי־זוגי.',
          'Enter an element of ℤ₂. A fraction must have an odd denominator.')};
      }
    }
    return null;
  }};
}

const swaps = [
  option('rows','מחליף בין השורות','Swaps the rows'),
  option('columns','מחליף בין העמודות','Swaps the columns'),
  option('transpose','מחליף את המקומות של b ושל c בלבד','Swaps the positions of b and c only'),
];
const scalings = [
  option('rows','כפל השורה הראשונה ב־2 והשנייה ב־3','Scales the first row by 2 and the second by 3'),
  option('columns','כפל העמודה הראשונה ב־2 והשנייה ב־3','Scales the first column by 2 and the second by 3'),
  option('diagonal','כפל a ב־2 ו־d ב־3 בלבד','Scales only a by 2 and d by 3'),
];

export const sheet5Powers = [
  ex('ex5-3a',5,'3א',[
    step('כפלו את R בעצמה והמשיכו עד החזקה הרביעית.',
      'Multiply R by itself and continue to the fourth power.',
      grid('R²',[[-1,0],[0,-1]]), grid('R³',[[0,1],[-1,0]]), grid('R⁴',identity)),
    step('R מסובבת את המישור ב־90° נגד כיוון השעון. באיזו זווית מסובבת כל חזקה? כתבו מעלות, עם סימן חיובי נגד כיוון השעון וסימן שלילי בכיוון השעון.',
      'R rotates the plane 90° counterclockwise. What rotation does each power give? Enter degrees, positive for counterclockwise and negative for clockwise.',
      rotation('R²',180), rotation('R³',270), rotation('R⁴',0)),
  ],{R:[[0,-1],[1,0]]},real),

  ex('ex5-3b',5,'3ב',[
    step('חשבו את החזקה השנייה והשלישית של N.',
      'Compute the second and third powers of N.',
      grid('N²',[[1,2],[0,1]]), grid('N³',[[1,3],[0,1]])),
    step('הציעו נוסחה לכל איבר של Nᵏ כאשר k שלם אי־שלילי. אפשר להשתמש באות k בתאים.',
      'Give a formula for each entry of Nᵏ for every nonnegative integer k. You can use k in the cells.',
      symbolicMatrix('Nᵏ','k',[[1,'k'],[0,1]])),
  ],{N},real),

  ex('ex5-3c',5,'3ג',[
    step('חשבו את D² ואת D³.',
      'Compute D² and D³.',
      grid('D²',[[4,0,0],[0,1,0],[0,0,9]]), grid('D³',[[8,0,0],[0,-1,0],[0,0,27]])),
    step('איזו נוסחה מתארת את Dᵏ לכל k שלם אי־שלילי? הסימון diag מציין מטריצה אלכסונית שאיברי האלכסון שלה רשומים לפי הסדר.',
      'Which formula gives Dᵏ for every nonnegative integer k? The notation diag lists the diagonal entries in order, with zeros elsewhere.',
      selection('Dᵏ','powers',[
        option('multiples','diag(2k, −k, 3k)'),
        option('powers','diag(2ᵏ, (−1)ᵏ, 3ᵏ)'),
        option('negative','diag(2ᵏ, −1, 3ᵏ)'),
        option('positive','diag(2ᵏ, 1, 3ᵏ)'),
      ])),
  ],{D:[[2,0,0],[0,-1,0],[0,0,3]]},real),

  ex('ex5-3d',5,'3ד',[
    step('חשבו את M² ואת M³ בשדה ℤ₂.',
      'Compute M² and M³ in the field ℤ₂.',
      binaryMatrix('M²',[[0,1],[1,1]]), binaryMatrix('M³',identity)),
    step('מהו המספר החיובי הקטן ביותר p שעבורו Mᵖ = I₂? מהי השארית של 100 בחלוקה ב־p?',
      'What is the smallest positive p with Mᵖ = I₂? What is the remainder when 100 is divided by p?',
      grid('p',[[3]]), grid('100 mod p',[[1]])),
    step('היעזרו במחזור שמצאתם וחשבו את M¹⁰⁰.',
      'Use the period you found to compute M¹⁰⁰.',
      binaryMatrix('M¹⁰⁰',[[1,1],[1,0]])),
  ],{M:[[1,1],[1,0]]},words('נתונה מטריצה מעל השדה ℤ₂. כל החישובים במטריצה נעשים מודולו 2.',
    'The matrix is over the field ℤ₂. Perform all matrix arithmetic modulo 2.')),

  ex('ex5-4a',5,'4א',[
    step('חשבו את שתי המכפלות. כתבו את איברי המטריצות בעזרת a, b, c, d.',
      'Compute both products. Express the entries using a, b, c, d.',
      symbolicMatrix('EX','abcd',[['c','d'],['a','b']]), symbolicMatrix('XE','abcd',[['b','a'],['d','c']])),
    step('מהי ההשפעה של כפל ב־E על X בכל אחד משני הסדרים?',
      'What does multiplication by E do to X in each order?',
      selection('EX','rows',swaps), selection('XE','columns',swaps)),
  ],{X,E:swap},real),

  ex('ex5-4b',5,'4ב',[
    step('חשבו את שתי המכפלות בעזרת a, b, c, d.',
      'Compute both products in terms of a, b, c, d.',
      symbolicMatrix('DX','abcd',[['2a','2b'],['3c','3d']]), symbolicMatrix('XD','abcd',[['2a','3b'],['2c','3d']])),
    step('תארו את ההשפעה של כפל ב־D משמאל ומימין.',
      'Describe the effect of multiplying by D on the left and on the right.',
      selection('DX','rows',scalings), selection('XD','columns',scalings)),
  ],{X,D:[[2,0],[0,3]]},real),

  ex('ex5-4c',5,'4ג',[
    step('חשבו את XN ואת NX עבור מטריצה כללית X.',
      'Compute XN and NX for a general matrix X.',
      symbolicMatrix('XN','abcd',[['a','a+b'],['c','c+d']]), symbolicMatrix('NX','abcd',[['a+c','b+d'],['c','d']])),
    step('השוו את האיברים בשתי המכפלות. קחו את השורה הראשונה של X להיות (s, t). השלימו את המטריצה הכללית שמתחלפת עם N וקבעו אילו זוגות (s, t) מותרים.',
      'Equate corresponding entries. Write the first row of X as (s, t). Complete the general matrix that commutes with N and determine the allowed pairs (s, t).',
      symbolicMatrix('X(s, t)','st',[['s','t'],[0,'s']]),
      selection(words('הערכים של (s, t)','Allowed pairs (s, t)'), 'all', [
        option('equal','s = t'), option('all','(s, t) ∈ ℝ²'), option('nonzero','st ≠ 0'),
      ])),
  ],{X,N},words('מצאו את כל המטריצות X מסדר 2×2 מעל ℝ המקיימות XN = NX.',
    'Find every real 2×2 matrix X satisfying XN = NX.')),
];
