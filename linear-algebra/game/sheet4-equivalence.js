import { words, step, grid, selection, choice, ex } from './workbook-items.js';

const A = [[1,2,3],[2,5,7]];
const B = [[1,1,2],[0,1,1]];
const C = [[1,2,3],[2,4,7]];
const option = (value, he, en) => ({value, label:en ? words(he,en) : he});

// Sheet 4, question 2. Part b is the separate distinguishing-vector exercise.
export const sheet4Equivalence = [
  ex('ex4-2a',4,'2א',[
    ...Object.entries({A,B,C}).map(([label,matrix]) => step(
      'בחרו פעולות שורה והביאו את ' + label + ' לצורה המדורגת הקנונית.',
      'Choose row operations to bring ' + label + ' to reduced row echelon form.',
      {label, reduction:{matrix}})),
    step('השוו את שלוש הצורות שמצאתם. קבעו אילו זוגות שקולים שורה ובחרו את הנימוק.',
      'Compare your three reduced forms. Decide which pairs are row equivalent and justify the comparison.',
      choice('A ∼ B',true),choice('A ∼ C',false),
      selection(words('המבחן לשקילות שורה','Criterion for row equivalence'),'same-rref',[
        option('same-size','למטריצות אותו סדר','The matrices have the same dimensions'),
        option('same-rref','למטריצות אותה צורה מדורגת קנונית','The matrices have the same reduced row echelon form'),
        option('same-count','למטריצות אותו מספר עמודות מובילות','The matrices have the same number of pivot columns'),
      ])),
    step('התחילו שוב ב־A ובחרו סדרה של פעולות שורה שתביא אותה בדיוק ל־B.',
      'Start again from A. Choose a sequence of row operations that takes A to B.',
      {label:'A → B', reduction:{matrix:A, target:B}}),
  ],{},words('נתונות שלוש מטריצות מעל ℝ. מצאו את הצורה המדורגת הקנונית של כל אחת, הכריעו אם A ∼ B ואם A ∼ C, ומצאו דרך מ־A ל־B אם היא קיימת.',
    'Consider three matrices over ℝ. Find each reduced row echelon form, decide whether A ∼ B and A ∼ C, and find a route from A to B if one exists.')),

  ex('ex4-2c',4,'2ג',[
    step('התחילו בכיוון שבו A = Iₙ. השתמשו בהגדרת מטריצת היחידה כדי לקבוע אילו וקטורים פותרים את המערכת ההומוגנית.',
      'Start with A = Iₙ. Use the definition of the identity matrix to determine which vectors solve the homogeneous system.',
      selection('Iₙx = ?', 'x', [option('zero','0'),option('x','x'),option('sum','x + x')]),
      selection('S₀(Iₙ) = ?', 'zero', [option('all','Fⁿ'),option('zero','{0}'),option('empty','∅')])),
    step('בכיוון ההפוך נניח ש־S₀(A) = {0}. נניח לרגע שיש עמודה חופשית k. לפי הגדרת הפתרון היסודי המתאים לה, מהו הרכיב ה־k שלו, ואיך מתקבלת סתירה?',
      'Conversely, assume S₀(A) = {0}. Suppose column k were free. Find the kth coordinate of its basic solution and explain the contradiction.',
      grid('v⁽ᵏ⁾ₖ', [[1]]),
      selection(words('הסתירה','Contradiction'),'nonzero-solution',[
        option('outside','פתרון יסודי אינו שייך ל־S₀(A)','A basic solution lies outside S₀(A)'),
        option('nonzero-solution','קיים ב־S₀(A) וקטור השונה מווקטור האפס','S₀(A) contains a nonzero vector'),
        option('many-pivots','מספר העמודות המובילות גדול מ־n','There are more than n pivot columns'),
      ])),
    step('כל n העמודות מובילות. סדרו את האינדקסים j₁ < ⋯ < jₙ של העמודות המובילות, וקראו את העמודה ה־i של A לפי הגדרת הצורה הקנונית.',
      'All n columns are pivot columns. Order their indices j₁ < ⋯ < jₙ and identify column i of A using the definition of reduced row echelon form.',
      selection('jᵢ = ?', 'i',[option('n','n'),option('next','i + 1'),option('i','i')]),
      selection(words('העמודה ה־i','Column i'),'unit',[
        option('unit','האיבר במקום i הוא 1 וכל היתר אפס','The entry in position i is 1 and all others are zero'),
        option('first','בכל עמודה רק האיבר במקום הראשון הוא 1','Only the first entry in each column is 1'),
        option('diagonal','האיבר במקום i הוא 1 ושאר האיברים יכולים להיות כל איבר של F','The entry in position i is 1 and the other entries can be arbitrary'),
      ])),
    step('התיאור של כל העמודות נותן A = Iₙ עבור A מדורגת קנונית. כעת קחו מטריצה ריבועית כלשהי A וסמנו R = rref(A). השלימו את הנימוקים לשתי השקילויות בשרשרת S₀(A) = {0} ⇔ S₀(R) = {0} ⇔ R = Iₙ ⇔ A ∼ Iₙ, מלבד השקילות האמצעית שכבר הוכחתם.',
      'Those columns give A = Iₙ for reduced A. Now take any square A and write R = rref(A). In the chain S₀(A) = {0} ⇔ S₀(R) = {0} ⇔ R = Iₙ ⇔ A ∼ Iₙ, you have proved the middle equivalence. Justify the other two.',
      selection('S₀(A) = S₀(R)','preserve',[
        option('square','לכל שתי מטריצות ריבועיות אותו מרחב הומוגני','Any two square matrices have the same homogeneous solution set'),
        option('preserve','פעולות שורה משמרות את פתרונות המערכת ההומוגנית','Row operations preserve the solutions of a homogeneous system'),
      ]),
      selection('R = Iₙ ⇔ A ∼ Iₙ','unique',[
        option('size','כל שתי מטריצות באותו סדר שקולות שורה','Any two matrices of the same size are row equivalent'),
        option('diagonal','למטריצות שקולות שורה אותם איברים באלכסון','Row equivalent matrices have equal diagonal entries'),
        option('unique','Iₙ מדורגת קנונית ולכל מטריצה צורה קנונית יחידה','Iₙ is in reduced row echelon form and each matrix has a unique such form'),
      ])),
  ],{},words('יהי F שדה ותהי A מטריצה מדורגת קנונית מסדר n×n מעל F. הוכיחו ש־S₀(A) = {0} אם ורק אם A = Iₙ. הסיקו שלכל מטריצה ריבועית A מעל F מתקיים S₀(A) = {0} אם ורק אם A ∼ Iₙ.',
    'Let F be a field and A an n×n matrix over F in reduced row echelon form. Prove that S₀(A) = {0} exactly when A = Iₙ. Deduce that for every square matrix A over F, S₀(A) = {0} exactly when A ∼ Iₙ.')),

  ex('ex4-2d',4,'2ד',[
    step('נסמן ב־J את קבוצת העמודות המובילות. כתבו את המטריצה המדורגת הקנונית כאשר אין עמודות מובילות, וכאשר שתי העמודות מובילות.',
      'Let J be the set of pivot columns. Enter the reduced matrix when there are no pivot columns and when both columns are pivots.',
      grid('J = ∅',[[0,0],[0,0]]), grid('J = {1, 2}',[[1,0],[0,1]])),
    {...step('כאשר J = {2} כתבו את המטריצה. כאשר J = {1}, בחרו מבין שלוש המשפחות את זו שמתארת את כל האפשרויות, כאשר a רץ על כל F.',
      'When J = {2}, enter the matrix. When J = {1}, choose the family that gives all possibilities as a ranges over F.',
      grid('J = {2}',[[0,1],[0,0]]),
      selection('J = {1}', 'free-top-right',[
        option('free-bottom-left','M₁(a)'), option('free-top-right','M₂(a)'), option('free-bottom-right','M₃(a)'),
      ])),matrices:{'M₁(a)':[[1,0],['a',0]],'M₂(a)':[[1,'a'],[0,0]],'M₃(a)':[[1,0],[0,'a']]}},
    step('תהי ℤₚ השדה עם p איברים, כאשר p ראשוני. שלושה ממקרי J נותנים מטריצה אחת כל אחד. ספרו את האפשרויות במקרה הנותר, וכתבו את מספר המחלקות בצורה cp + d.',
      'Let p be prime and work over ℤₚ. Three of the pivot sets give one matrix each. Count the possibilities in the remaining case and express the total number of equivalence classes as cp + d.',
      selection(words('מספר האפשרויות עבור a','Number of choices for a'),'p',[option('one','1'),option('p-1','p − 1'),option('p','p')]),
      grid('cp + d',[[1,3]],['c','d']),
      selection(words('מדוע אפשר לספור צורות קנוניות במקום מחלקות?','Why does counting reduced forms count the classes?'),'one-per-class',[
        option('rank','לכל מספר עמודות מובילות יש מחלקה אחת','There is one class for each number of pivot columns'),
        option('one-per-class','בכל מחלקת שקילות שורה יש בדיוק מטריצה מדורגת קנונית אחת','Every row-equivalence class contains exactly one matrix in reduced row echelon form'),
      ])),
    step('עברו לשדה ℝ. היעזרו במקרה J = {1} ובייחודיות הצורה הקנונית כדי לקבוע כמה מחלקות מתקבלות.',
      'Now work over ℝ. Use the case J = {1} and uniqueness of reduced forms to count the classes.',
      selection(words('מספר המחלקות מעל ℝ והנימוק','Number of classes over ℝ and the reason'),'infinite',[
        option('four','ארבע מחלקות לפי ארבע האפשרויות עבור J','Four classes, one per possible pivot set J'),
        option('three','שלוש מחלקות לפי מספר העמודות המובילות','Three classes, one per possible number of pivot columns'),
        option('infinite','אינסוף מחלקות, כי ערכים שונים של a נותנים צורות קנוניות שונות','Infinitely many classes, since distinct real values of a give distinct reduced forms'),
      ])),
  ],{},words('יהי F שדה. מצאו את כל המטריצות המדורגות הקנוניות מסדר 2×2 מעל F. כמה מחלקות שקילות שורה יש מעל ℤₚ עבור p ראשוני, וכמה מעל ℝ?',
    'For any field F, find all 2×2 matrices in reduced row echelon form over F. How many row-equivalence classes are there over ℤₚ for prime p, and over ℝ?')),
];
