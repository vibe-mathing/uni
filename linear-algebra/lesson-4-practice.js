import { words, grid, step, choice, selection } from './game/workbook-items.js';
import { checkGeneralElement } from './game/general-element.js';
import { lesson4Matrices } from './lesson-4.js';

const {A,R} = lesson4Matrices['Les4.A'];
const differentPivots = lesson4Matrices['Les4.E1A'];
const differentCoefficients = lesson4Matrices['Les4.E2A'];
const coordinates = ['x₁','x₂','x₃','x₄','x₅'];
const column = values => values.map(v => [v]);
const witness = (pair,values) => ({label:'v', rows:coordinates.slice(0,pair.A[0].length), witness:pair, example:column(values)});
const field = words('המטריצות בתרגיל זה מעל ℝ.', 'The matrices in this exercise are over ℝ.');
const homogeneous = R.map(row => [...row.map(String),'0']);
const option = (value, he, en) => ({value, label:words(he,en)});

export const lesson4SheetConcepts = {
  'ex4-1a':'basicSol', 'ex4-1b':'homSolutions', 'ex4-1c':'RowEquiv.homSolutions_eq',
  'ex4-2a':'rref', 'ex4-2b':'Les4.E1A', 'ex4-2c':'eq_of_homSolutions_eq',
  'ex4-2d':'existsUnique_rowEquiv_isReducedEchelon', 'ex4-3b':'GaussShape.pivot_step', 'ex4-3c':'gaussShape_start',
};

function checkLectureSolution(values) {
  const issue = checkGeneralElement(homogeneous,values[0]);
  if (!issue) return null;
  const detail = issue === 'span' ? words('התיאור מחמיץ פתרונות. האם שלושת הרכיבים החופשיים יכולים להשתנות באופן בלתי תלוי?', 'Some solutions are missing. Can all three free coordinates vary independently?')
    : ['point','homogeneous'].includes(issue) ? words('הציבו בשתי משוואות השורה. כל אחת צריכה להתאפס לכל בחירה של הפרמטרים.', 'Substitute into both row equations. Each must vanish for every choice of the parameters.')
    : words('כתבו חמישה רכיבים בסוגריים, מופרדים בפסיקים, או סכום של וקטורים עם פרמטרים.', 'Enter five comma-separated coordinates in parentheses, or a sum of vectors with parameters.');
  return {index:0, code:'value', detail};
}

export const lesson4Practice = [
  {
    id:'les4-gauss', section:'existence', concept:'Les4.A',
    title:words('דירוג מטריצת ההרצאה', 'Reducing the lecture matrix'), matrices:{A},
    steps:[
      step('דרגו את A לצורה המדורגת הקנונית בפעולות שורה לבחירתכם. אפשר לבחור כל ציר מתאים.',
        'Reduce A to reduced echelon form using your choice of row operations. You may use any suitable pivot.',
        {label:'A', reduction:{matrix:A}, example:R}),
      {...step('כמה שורות שונות מאפס התקבלו? כתבו את מספרי עמודות הציר משמאל לימין, החל מ־1.',
        'How many nonzero rows remain? Enter the pivot column numbers from left to right, starting at 1.',
        grid('r',[[2]]), grid('J(R)',[[2,4]])), matrices:{R}},
    ],
  },
  {
    id:'les4-homogeneous', section:'homogeneous', concept:'Les4.R_homSystem',
    title:words('כל הפתרונות של המערכת ההומוגנית', 'All solutions of the homogeneous system'), matrices:{R},
    steps:[
      step('כתבו את מספרי העמודות החופשיות של R בסדר עולה.', 'List the free column numbers of R in increasing order.', grid('k',[[1,3,5]])),
      step('תארו את כל הפתרונות של Rx = 0 באמצעות פרמטרים ממשיים. אפשר לכתוב חמישייה או צירוף של וקטורים. בחרו שמות לפרמטרים כרצונכם.',
        'Describe all solutions of Rx = 0 using real parameters. Enter a tuple or a combination of vectors, with parameter names of your choice.',
        {label:'x', longText:true, check:checkLectureSolution, example:[['(t, −2u−3w, u, w, w)']]}),
    ],
  },
  {
    id:'les4-pivot-witness', section:'uniqueness', concept:'Les4.E1A',
    title:words('וקטור שמבחין בין מיקומי ציר שונים', 'Distinguishing different pivot positions'), matrices:differentPivots,
    steps:[
      step('בחרו וקטור עמודה שמקיים בדיוק אחת משתי המערכות Ax = 0 ו־Bx = 0.',
        'Choose a column vector solving exactly one of Ax = 0 and Bx = 0.', witness(differentPivots,[-2,1,0])),
    ],
  },
  {
    id:'les4-coefficient-witness', section:'uniqueness', concept:'Les4.E2A',
    title:words('אותן עמודות ציר, מקדמים שונים', 'Same pivots, different coefficients'), matrices:differentCoefficients,
    steps:[
      step('בשתי המטריצות הצירים בעמודות 1 ו־3. מצאו וקטור שמקיים בדיוק אחת משתי המערכות ההומוגניות.',
        'Both matrices have pivots in columns 1 and 3. Find a vector satisfying exactly one of the two homogeneous systems.', witness(differentCoefficients,[-3,0,-4,1])),
    ],
  },
  {
    id:'les4-basic-solutions', section:'basic-solutions', concept:'basicSol',
    title:words('בניית פתרונות יסודיים', 'Constructing basic solutions'), matrices:{R},
    steps:[
      step('בנו את הפתרון היסודי לעמודה 3 ואת הפתרון היסודי לעמודה 5. בכל אחד קבעו את הרכיב החופשי המתאים ל־1 ואת יתר הרכיבים החופשיים לאפס.',
        'Construct the basic solutions for columns 3 and 5. In each vector set the named free coordinate to 1 and the other free coordinates to zero.',
        grid('v⁽³⁾',column([0,-2,1,0,0])), grid('v⁽⁵⁾',column([0,-3,0,1,1]))),
    ],
  },
  {
    id:'les4-pivot-proof', section:'proof', concept:'leadingCols_subset_of_homSolutions_eq',
    title:words('הוכחת השוויון בין קבוצות הצירים', 'Proving that the pivot sets agree'),
    context:words('מעל שדה F, המטריצות הקנוניות A ו־B מאותו סדר ומקיימות S₀(A) = S₀(B). נניח ש־j עמודת ציר ב־A וחופשית ב־B.',
      'Over a field F, the reduced matrices A and B have the same size and S₀(A) = S₀(B). Suppose j is a pivot in A and free in B.'),
    steps:[
      step('בחרו את וקטור המבחן של B. אילו ערכים הוכחו עבורו?',
        'Choose the test vector for B. What do we know about its coordinates?',
        selection(words('וקטור המבחן','Test vector'),'basic',[
          option('zero','וקטור האפס','The zero vector'), option('basic','הפתרון היסודי לעמודה j','The basic solution for column j'),
          option('row','שורת הציר של A','The pivot row of A')]),
        grid('vⱼ',[[1]])),
      step('אותו וקטור שייך ל־S₀(A), וכל רכיביו אחרי j הם אפס. מהו ערכו של vⱼ לפי שורת הציר של A, ואיזו מסקנה נובעת מהסתירה?',
        'The same vector belongs to S₀(A), and all its coordinates after j vanish. What value does the pivot row of A force at j, and what does the contradiction prove?',
        grid('vⱼ',[[0]]), selection(words('המסקנה בכיוון שהוכחנו','The inclusion just proved'),'subset',[
          option('subset','J(A) ⊆ J(B)','J(A) ⊆ J(B)'), option('empty','J(A) = ∅','J(A) = ∅'),
          option('disjoint','קבוצות הצירים זרות','The pivot sets are disjoint')])),
    ],
  },
  {
    id:'les4-recover-column', section:'proof', concept:'apply_eq_of_homSolutions_eq_of_not_mem',
    title:words('שחזור עמודה חופשית מתוך פתרון יסודי', 'Recovering a free column from a basic solution'),
    matrices:{'v⁽⁴⁾':column([-3,0,-4,1])},
    steps:[
      step('למטריצה קנונית מסדר 2×4 יש צירים בעמודות 1 ו־3. לפניכם הפתרון היסודי לעמודה 4. שחזרו את עמודה 4 של המטריצה.',
        'A 2×4 reduced matrix has pivots in columns 1 and 3. Its basic solution for column 4 is shown. Recover column 4 of the matrix.',
        grid('C₄',column([3,4]))),
    ],
  },
  {
    id:'les4-nonhomogeneous', section:'proof', concept:'Les4.nonhomogeneous_counterexample',
    title:words('מה משתנה כשאגף ימין שונה מאפס?', 'What changes with a nonzero right-hand side?'), matrices:lesson4Matrices['Les4.nonhomogeneous_counterexample'],
    steps:[
      step('קראו את העמודה האחרונה כאגף ימין. כמה פתרונות יש לכל אחת משתי המערכות?',
        'Read the last column as the right-hand side. How many solutions does each system have?',
        grid(words('מספר הפתרונות למערכת הראשונה','Number of solutions of the first system'),[[0]]),
        grid(words('מספר הפתרונות למערכת השנייה','Number of solutions of the second system'),[[0]])),
      step('השוו את המטריצות המורחבות עצמן ואת קבוצות הפתרונות.',
        'Compare the augmented matrices themselves and the solution sets.',
        choice(words('המטריצות המורחבות שוות','The augmented matrices are equal'),false),
        choice(words('קבוצות הפתרונות שוות','The solution sets are equal'),true)),
    ],
  },
  {
    id:'les4-equivalence', section:'row-equivalence', concept:'rref',
    title:words('מבחן לשקילות שורה', 'Testing row equivalence'),
    matrices:{M:[[2,4,0,6],[0,0,2,8]], P:differentCoefficients.A, Q:differentCoefficients.B},
    steps:[
      step('מצאו את הצורה המדורגת הקנונית של M.', 'Find the reduced echelon form of M.', grid('rref(M)',differentCoefficients.A)),
      step('המטריצות P ו־Q כבר קנוניות. השתמשו בתוצאה שלכם כדי להכריע בכל זוג.',
        'P and Q are already reduced. Use your result to decide each pair.',
        choice('M ∼ P',true), choice('M ∼ Q',false)),
    ],
  },
].map(exercise => ({lesson:4, context:field, ...exercise}));
