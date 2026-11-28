import { words, ex, step, grid, selection } from './workbook-items.js';
import { checkGeneralElement } from './general-element.js';

const A = [[1,2,0,-1,3],[2,4,1,0,5],[-1,-2,3,7,-6]];
const R = [[1,2,0,-1,3],[0,0,1,2,-1],[0,0,0,0,0]];
const homogeneous = R.map(row => [...row.map(String),'0']);
const basis = {v2:[-2,1,0,0,0], v4:[1,0,-2,1,0], v5:[-3,0,1,0,1]};
const coords = ['x₁','x₂','x₃','x₄','x₅'];
const column = values => values.map(value => [value]);
const option = (value,he,en) => ({value,label:en ? words(he,en) : he});
const pick = (label,correct,...options) => selection(label,correct,options);
const symbol = name => 'v⁽' + ({v2:'²',v4:'⁴',v5:'⁵'}[name]) + '⁾';
const matrices = Object.fromEntries(Object.entries(basis).map(([name,v]) => [symbol(name),column(v)]));

function checkSpace(values) {
  const raw = values[0] || '';
  // Students can cite the three column vectors they have already found, or enter a tuple.
  const aliases = {v2:'v2',v4:'v4',v5:'v5','v₂':'v2','v₄':'v4','v₅':'v5'};
  const typed = raw.replace(/v⁽([²⁴⁵])⁾/gu, (_,n) => 'v' + ({'²':2,'⁴':4,'⁵':5})[n])
    .replace(/\p{L}[\p{L}\d₀-₉_]*/gu, name =>
      Object.hasOwn(aliases,name) ? '(' + basis[aliases[name]].join(',') + ')' : name);
  const code = checkGeneralElement(homogeneous,typed);
  if (!code) return null;
  const advice = code === 'span' ? words('הביטוי מתאר רק חלק מהפתרונות. בדקו שאפשר לבחור את שלושת המשתנים החופשיים באופן בלתי תלוי.', 'The expression gives only some solutions. Check that all three free variables can be chosen independently.')
    : code === 'point' || code === 'homogeneous' ? words('הציבו במערכת ובדקו שמתקבל אפס לכל ערך של הפרמטרים.', 'Substitute in the system and check that the product is zero for every parameter value.')
    : words('כתבו צירוף לינארי של הווקטורים עם * לכפל, או חמישיית רכיבים בסוגריים עם פסיקים.', 'Enter a linear combination of vectors with * for multiplication, or five coordinates in parentheses separated by commas.');
  return {index:0,code:'value',detail:advice};
}

export const sheet4Homogeneous = [
  ex('ex4-1a',4,'1א',[
    step('דרגו את A לצורה המדורגת הקנונית R. בחרו פעולות שורה, והמחשב יבצע אותן.',
      'Reduce A to its reduced row echelon form R. Choose the row operations and the computer will apply them.',
      {label:'A',reduction:{matrix:A}}),
    {...step('עיינו ב־R. כמה משתנים חופשיים יש למערכת Ax = 0, ואילו משתנים מתאימים לעמודות ללא איבר מוביל?',
      'Read R. How many free variables does Ax = 0 have, and which variables correspond to columns without a pivot?',
      grid(words('מספר המשתנים החופשיים','Number of free variables'),[[3]]),
      pick(words('המשתנים החופשיים','Free variables'),'nonpivot',
        option('pivot','x₁, x₃'), option('last','x₃, x₄, x₅'), option('nonpivot','x₂, x₄, x₅'), option('first','x₁, x₂, x₃'))),
      matrices:{R}},
    {...step('לכל משתנה חופשי קבעו את ערכו ל־1 ואת ערכי שאר המשתנים החופשיים ל־0. השלימו את הפתרון היסודי המתאים כווקטור עמודה.',
      'For each free variable, set it to 1 and the other free variables to 0. Enter the corresponding basic solution as a column vector.',
      ...Object.entries(basis).map(([name,v]) => grid(symbol(name),column(v),undefined,coords))),
      matrices:{R}},
    {...step('כתבו איבר כללי של S₀(A) בעזרת פרמטרים ממשיים לבחירתכם. אפשר להקליד v2, v4, v5 עבור הווקטורים שמצאתם, עם * לכפל, או לכתוב חמישייה בסוגריים.',
      'Write a general element of S₀(A) using real parameters of your choice. You can type v2, v4 and v5 for your vectors, with * for multiplication, or enter a tuple of five coordinates.',
      {label:words('איבר כללי של S₀(A)','General element of S₀(A)'),longText:true,check:checkSpace}),matrices},
  ],{},words('נתונה מטריצה A מסדר 3×5 מעל ℝ. מצאו את הצורה המדורגת הקנונית שלה ואת הפתרונות היסודיים של Ax = 0, ותארו באמצעותם את S₀(A).',
    'Let A be the given 3×5 real matrix. Find its reduced row echelon form and the basic solutions of Ax = 0, then use them to describe S₀(A).')),
  ex('ex4-1b',4,'1ב',[
    step('תרגמו את שתי הנחות השייכות ל־S₀(A) לשוויונות. איזו נוסחה ללינאריות תקפה לכל x,y עוד לפני הצבת הנתונים?',
      'Translate both membership hypotheses into equations. Which linearity formula holds for arbitrary x,y before substituting the hypotheses?',
      pick(words('לפי הגדרת המרחב ההומוגני','By the definition of the homogeneous solution space'),'both',
        option('vectors','x = y = 0'),option('both','Ax = Ay = 0'),option('matrix','A = 0')),
      pick('A(x + y) = ?','sum',option('sum','Ax + Ay'),option('one','Ax + y'),option('twice','Ax + Ax'))),
    step('הציבו את הנתונים בביטוי שקיבלתם. בחרו את השוויון שמוכיח סגירות לחיבור ואת הסיבה שהוא מספיק.',
      'Substitute the hypotheses into your expression. Choose the equality that establishes closure under addition and why it suffices.',
      pick('A(x + y) = ?','zero',option('x','x + y'),option('twice','2x'),option('zero','0 + 0 = 0')),
      pick(words('המסקנה','Conclusion'),'member',option('zero','x + y = 0'),option('member','x + y ∈ S₀(A)'),option('all','S₀(A) = Fⁿ'))),
    step('עברו לכפל בסקלר. בחרו תחילה בנוסחת הלינאריות התקפה לכל x, ואז הציבו את הנתון על x.',
      'Now consider scalar multiplication. First choose the linearity formula valid for arbitrary x, then substitute the hypothesis on x.',
      pick('A(αx) = ?','scale',option('shift','Ax + αx'),option('scale','α(Ax)'),option('unchanged','Ax')),
      pick(words('איזה חישוב מוכיח שייכות למרחב?', 'Which calculation proves membership?'),'zero',
        option('zero','α(Ax) = α·0 = 0'),option('scalar','α = 0'),option('xzero','x = 0'))),
  ],{},words('יהי F שדה ותהי A מטריצה מסדר m×n מעל F. בהינתן x,y ∈ S₀(A) וסקלר α ∈ F, הוכיחו ש־x + y ∈ S₀(A) וש־αx ∈ S₀(A).',
    'Let F be a field and A an m×n matrix over F. Given x,y ∈ S₀(A) and α ∈ F, prove that x + y and αx belong to S₀(A).')),
  ex('ex4-1c',4,'1ג',[
    step('להכלה הראשונה קחו y ∈ S₀(A). חשבו את A(s + y) והסיקו מה החישוב מוכיח.',
      'For the first inclusion take y ∈ S₀(A). Compute A(s + y) and identify what the calculation proves.',
      pick('A(s + y) = ?','b',option('zero','As + Ay = 0'),option('b','As + Ay = b + 0 = b'),option('y','As + y = b + y')),
      pick(words('ההכלה שהוכחנו','Inclusion proved'),'forward',
        option('reverse','S ⊆ T'),option('equal','S = T'),option('forward','T ⊆ S'))),
    step('להכלה ההפוכה קחו פתרון כלשהו x ∈ S. איזה וקטור y ייתן את ההצגה x = s + y? השתמשו בכך ש־Ax = As = b כדי להוכיח ש־y ∈ S₀(A).',
      'For the reverse inclusion take an arbitrary solution x ∈ S. Choose y so that x = s + y. Use Ax = As = b to prove y ∈ S₀(A).',
      pick('y = ?','difference',option('wrong','s − x'),option('difference','x − s'),option('sum','x + s')),
      pick('Ay = ?','kernel',option('x','x − s'),option('twob','Ax + As = 2b'),option('kernel','Ax − As = b − b = 0'))),
    step('עבור y שבחרתם בדקו את s + y. איזו הכלה משלימה את ההוכחה?',
      'Evaluate s + y with your chosen y. Which inclusion completes the proof?',
      pick('s + y = ?','reconstruct',option('subtract','2s − x'),option('reconstruct','s + (x − s) = x'),option('zero','0')),
      pick(words('מסקנה לכל פתרון x','Conclusion for every solution x'),'reverse',
        option('reverse','x ∈ T, S ⊆ T'),option('kernel','x ∈ S₀(A), S ⊆ S₀(A)'),option('unique','S = {s}'))),
  ],{},words('תהי A מטריצה מסדר m×n מעל שדה F, ויהי s ∈ Fⁿ פתרון של Ax = b. נסמן S = {x ∈ Fⁿ | Ax = b} וכן T = {s + y | y ∈ S₀(A)}. הוכיחו כי S = T.',
    'Let A be an m×n matrix over a field F and s ∈ Fⁿ a solution of Ax = b. Write S = {x ∈ Fⁿ | Ax = b} and T = {s + y | y ∈ S₀(A)}. Prove that S = T.')),
];
