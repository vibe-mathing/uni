import { words, grid, step, choice, ex } from './game/workbook-items.js';
import { number, satisfies } from './game/gaussian.js';
import { rowScalar } from './game/workbook-reduction.js';

const context = words('יהי F שדה ותהי A מטריצה מסדר 2×4 מעל F. בודקים אילו מספרי פתרונות אפשריים למערכת Ax = 0.',
  'Let F be a field and A a 2×4 matrix over F. Determine which numbers of solutions are possible for Ax = 0.');
const possibility = yes => choice(words('האם זה אפשרי?', 'Is it possible?'),yes);
const scalar = (he,en,n) => grid(words(he,en),[[n]]);
const cols = ['1','2','3','4'];
const matrixRows = [words('שורה 1 של A','Row 1 of A'),words('שורה 2 של A','Row 2 of A')];
const invalid = (index,he,en) => ({index,code:'value',detail:words(he,en)});

// For the infinite example, the last row is transcribed as the column v.
function checkRealExample(values) {
  const entries = [];
  for (let i=0; i<12; i++) {
    try { entries.push(number(values[i])); } catch { return {index:i,code:'number'}; }
  }
  const v = entries.slice(8);
  if (v.every(x => x === '0')) return invalid(8,'בחרו כיוון שונה מאפס כדי שכפולותיו יהיו פתרונות שונים.',
    'Choose a nonzero direction so its multiples give distinct solutions.');
  for (let i=0; i<2; i++) {
    if (!satisfies([[...entries.slice(i*4,i*4+4),'0']],v,true)) {
      return invalid(i*4,'המכפלה של השורה המסומנת בווקטור צריכה להיות אפס.', 'The indicated row times your vector must be zero.');
    }
  }
  return null;
}

function checkFourExample(values) {
  const entries = [];
  for (let i=0; i<8; i++) {
    try { entries.push(rowScalar(values[i],2)); } catch {
      return invalid(i,'הזינו איבר של ℤ₂. בשבר המכנה חייב להיות אי־זוגי.', 'Enter an element of ℤ₂. A fraction needs an odd denominator.');
    }
  }
  const a = entries.slice(0,4), b = entries.slice(4);
  if (a.every(x => x === '0') || b.every(x => x === '0') || a.every((x,i) => x === b[i])) {
    return invalid(a.every(x => x === '0') ? 0 : 4,'דרושות שתי עמודות ציר. דרגו את המטריצה שבחרתם מעל ℤ₂ ובדקו כמה משתנים חופשיים נשארו.',
      'Two pivots are needed. Reduce your matrix over ℤ₂ and check how many variables remain free.');
  }
  return null;
}

const possibleFields = (mod2,real) => [
  choice(words('מעל ℤ₂','Over ℤ₂'),mod2),
  choice(words('מעל ℝ','Over ℝ'),real),
];
function quiz(id, part, concept, section, steps) {
  return {...ex('quiz1-'+id,4,part,steps,{},context),concept,section};
}
export const lesson4Quiz = [
  quiz('3b','3ב','homSolutions','homogeneous',[
    step('כמה עמודות ציר לכל היותר וכמה משתנים חופשיים לפחות יש בצורה הקנונית של A?',
      'What is the maximum number of pivots and the minimum number of free variables in the reduced form of A?',
      scalar('מספר צירים מרבי','Maximum pivots',2),scalar('מספר משתנים חופשיים מזערי','Minimum free variables',2)),
    step('בחרו שני משתנים חופשיים, תנו לכל אחד ערך 0 או 1 וקבעו את יתר החופשיים לאפס. לכמה פתרונות שונים לפחות זה מבטיח שנגיע בכל שדה?',
      'Give two free variables the values 0 or 1 independently and set the other free variables to zero. How many distinct solutions does this guarantee in every field?',
      scalar('חסם תחתון המתקבל מארבע הבחירות','Lower bound from these choices',4)),
  ]),
  quiz('3b1','3ב(1)','zero_mem_homSolutions','homogeneous',[
    step('האם ייתכן שאין פתרון? כתבו וקטור שיפתור את המערכת לכל מטריצה A כזאת.',
      'Can there be no solution? Give a vector that solves the system for every such A.',
      possibility(false),grid('x',[[0],[0],[0],[0]])),
  ]),
  quiz('3b2','3ב(2)','basicSol_mem_homSolutions','basic-solutions',[
    step('האם ייתכן פתרון יחיד? בעמודה חופשית k, השוו את רכיב k של וקטור האפס ושל הפתרון היסודי. מדוע אלה פתרונות שונים?',
      'Can there be exactly one solution? In a free column k, compare coordinate k of zero and of its basic solution. Which values distinguish the two?',
      possibility(false),grid('0ₖ',[[0]]),grid('v⁽ᵏ⁾ₖ',[[1]])),
  ]),
  quiz('3b3','3ב(3)','Les4.R_homSystem','homogeneous',[
    step('לכל אחד משני השדות קבעו אם קיימת מטריצה מסדר 2×4 שעבורה יש אינסוף פתרונות.',
      'For each field decide whether some 2×4 matrix has infinitely many solutions.',...possibleFields(false,true)),
    step('בנו דוגמה מעל ℝ. הזינו שתי שורות של A, ואחריהן את ארבעת רכיבי וקטור העמודה v כך ש־v ≠ 0 ו־Av = 0. אז לכל t ממשי הווקטור tv הוא פתרון, וערכים שונים נותנים פתרונות שונים.',
      'Build an example over ℝ. Enter the two rows of A and then the four coordinates of a nonzero column v with Av = 0. The vectors tv for distinct real t are distinct solutions.',
      {...grid(words('המטריצה ווקטור הכיוון','Matrix and direction vector'),Array.from({length:3},()=>Array(4).fill('')),cols,[...matrixRows,words('רכיבי v','Coordinates of v')]),check:checkRealExample}),
  ]),
  quiz('3b4','3ב(4)','basicSol','basic-solutions',[
    step('האם ייתכנו בדיוק שני פתרונות? אם k ו־l שתי עמודות חופשיות שונות, כמה זוגות שונים של ערכים מקבלים על ידי בחירה בלתי תלויה מתוך {0,1} בכל אחת? כל זוג נותן פתרון שונה.',
      'Can there be exactly two solutions? If k and l are different free columns, how many ordered pairs result from choosing independently from {0,1} at each? Each pair gives a distinct solution.',
      possibility(false),scalar('מספר הזוגות השונים','Number of distinct pairs',4)),
  ]),
  quiz('3b5','3ב(5)','basicSol','basic-solutions',[
    step('לכל אחד משני השדות קבעו אם ייתכנו בדיוק ארבעה פתרונות. חשבו כמה ערכים אפשר לתת לכל משתנה חופשי.',
      'Decide in which of these fields exactly four solutions are possible. Consider the number of choices for each free variable.',...possibleFields(true,false)),
    step('בנו מטריצה מעל ℤ₂ שלמערכת ההומוגנית שלה יש בדיוק ארבעה פתרונות. בחרו את שתי השורות בעצמכם.',
      'Build a matrix over ℤ₂ whose homogeneous system has exactly four solutions. Choose both rows yourself.',
      {...grid('A',Array.from({length:2},()=>Array(4).fill('')),cols,matrixRows),check:checkFourExample}),
  ]),
];
