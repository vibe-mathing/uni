import { words } from './workbook-items.js';

const sheet = {sheet:'ex4', lesson:4};
const reducedForm = words('הגדרת הצורה המדורגת הקנונית ויחידותה',
  'Definition and uniqueness of the reduced row echelon form');
const equivalenceTest = words('מבחן לשקילות שורה לפי שוויון הצורות הקנוניות',
  'Row equivalence criterion using equality of the reduced forms');
const conjunction = words('צירוף המסקנות', 'Combine the conclusions');
const chain = words('שרשור שקילויות', 'Chain the equivalences');

// LinAlg.Ex4.q2_a_A, q2_a_B, q2_a_C, q2_a_AB, q2_a_AC and q2_a_seq_short.
export const compareForms = {
  ...sheet, id:'proof-ex4-2a', part:'2א', concept:'rref',
  title:words('אילו זוגות שקולים שורה?', 'Which pairs are row equivalent?'),
  prompt:words('נתונות A = [1 2 3; 2 5 7], B = [1 1 2; 0 1 1], C = [1 2 3; 2 4 7] מעל ℝ. הוכיחו כי A ∼ B וכי A ≁ C בעזרת הצורות הקנוניות.',
    'Over ℝ let A = [1 2 3; 2 5 7], B = [1 1 2; 0 1 1] and C = [1 2 3; 2 4 7]. Use their reduced forms to prove A ∼ B and A ≁ C.'),
  hint:words('נסו לאפס את האיבר שמתחת למוביל הראשון בכל מטריצה. באיזו עמודה מופיע המוביל השני?',
    'Clear the entry below the first pivot of each matrix. In which column does the second pivot appear?'),
  claims:{
    a:'A = [1 2 3; 2 5 7]', b:'B = [1 1 2; 0 1 1]', c:'C = [1 2 3; 2 4 7]',
    stepA:'A ∼ [1 2 3; 0 1 1]', stepC:'C ∼ [1 2 3; 0 0 1]',
    ra:'rref(A) = [1 0 1; 0 1 1]', rb:'rref(B) = [1 0 1; 0 1 1]', rc:'rref(C) = [1 2 0; 0 0 1]',
    ab:'A ∼ B', ac:'A ≁ C', both:'A ∼ B ∧ A ≁ C',
  },
  reasons:{
    clearBelow:words('פעולת השורה R₂ → R₂ − 2R₁', 'Apply R₂ → R₂ − 2R₁'),
    clearTwo:words('R₁ → R₁ − 2R₂ ובדיקת הצורה הקנונית', 'Apply R₁ → R₁ − 2R₂ and check the reduced form'),
    clearOne:words('R₁ → R₁ − R₂ ובדיקת הצורה הקנונית', 'Apply R₁ → R₁ − R₂ and check the reduced form'),
    clearThree:words('R₁ → R₁ − 3R₂ ובדיקת הצורה הקנונית', 'Apply R₁ → R₁ − 3R₂ and check the reduced form'),
    equivalenceTest, conjunction,
  },
  rules:[
    ['a','given',[]], ['b','given',[]], ['c','given',[]],
    ['stepA','clearBelow',['a']], ['stepC','clearBelow',['c']],
    ['ra','clearTwo',['stepA']], ['rb','clearOne',['b']], ['rc','clearThree',['stepC']],
    ['ab','equivalenceTest',['ra','rb']], ['ac','equivalenceTest',['ra','rc']], ['both','conjunction',['ab','ac']],
  ], goal:'both',
};

// Every distinguishing vector for either pair lies on one of these two lines
// with a nonzero parameter. Both choices yield the required counterexample.
function distinguishingVector({id, concept, pair, a, b, v, w, bv, aw}) {
  const data = 'A = ' + a + ', B = ' + b;
  return {
    ...sheet, id, part:'2ב', concept,
    title:words('וקטור שמבדיל בין המרחבים ההומוגניים · זוג ' + pair,
      'A vector distinguishing the homogeneous solution sets · pair ' + pair),
    prompt:words('מעל ℝ נתונות ' + data + '. יהיו t ≠ 0, v = ' + v + ', w = ' + w + '. בחרו אחד משני הווקטורים והוכיחו בעזרתו S₀(A) ≠ S₀(B). אפשר לבחור למשל t = 1.',
      'Over ℝ let ' + data + '. Take any t ≠ 0 and write v = ' + v + ', w = ' + w + '. Choose either vector and use it to prove S₀(A) ≠ S₀(B). For a specific witness you may take t = 1.'),
    hint:words('חשבו את שתי המכפלות עבור אותו וקטור. היכן מתקבל וקטור האפס?',
      'Use the same vector in both matrix products. Which product is the zero vector?'),
    claims:{
      matrices:data, nonzero:'t ≠ 0', v:'v = ' + v, w:'w = ' + w,
      av:'Av = [0; 0]', bv:'Bv = ' + bv, aw:'Aw = ' + aw, bw:'Bw = [0; 0]',
      vIn:'v ∈ S₀(A)', vOut:'v ∉ S₀(B)', wIn:'w ∈ S₀(B)', wOut:'w ∉ S₀(A)', apart:'S₀(A) ≠ S₀(B)',
    },
    reasons:{
      product:words('כפל מטריצה בווקטור לפי השורות', 'Multiply the matrix by the vector row by row'),
      inside:words('הגדרת קבוצת הפתרונות ההומוגנית', 'Definition of the homogeneous solution set'),
      outside:words('רכיב שונה מאפס במכפלה שולל פתרון הומוגני', 'A nonzero component of the product rules out a homogeneous solution'),
      witness:words('עד להבדל בין שתי קבוצות', 'An element in just one of two sets distinguishes them'),
    },
    rules:[
      ['matrices','given',[]], ['nonzero','given',[]], ['v','given',[]], ['w','given',[]],
      ['av','product',['matrices','v']], ['bv','product',['matrices','v']],
      ['aw','product',['matrices','w']], ['bw','product',['matrices','w']],
      ['vIn','inside',['av']], ['vOut','outside',['bv','nonzero']], ['wIn','inside',['bw']], ['wOut','outside',['aw','nonzero']],
      ['apart','witness',['vIn','vOut']], ['apart','witness',['wIn','wOut']],
    ], goal:'apart',
  };
}

// LinAlg.Ex4.q2_b_1 and q2_b_2 use t = 1 and the basic solutions of A.
export const witnesses = [
  distinguishingVector({id:'proof-ex4-2b-1', concept:'Les4.E2A', pair:1,
    a:'[1 0 −1; 0 1 2]', b:'[1 0 −1; 0 1 3]', v:'[t; −2t; t]', w:'[t; −3t; t]', bv:'[0; t]', aw:'[0; −t]'}),
  distinguishingVector({id:'proof-ex4-2b-2', concept:'Les4.E1A', pair:2,
    a:'[1 3 0; 0 0 1]', b:'[1 0 2; 0 1 −1]', v:'[−3t; t; 0]', w:'[−2t; t; t]', bv:'[−3t; t]', aw:'[t; t]'}),
];

// LinAlg.Ex4.q2_c_cor, deduced from q2_c of the same exercise.
export const squareCorollary = {
  ...sheet, id:'proof-ex4-2c-cor', part:'2ג', concept:'rref',
  title:words('מתי מטריצה ריבועית שקולה שורה ליחידה?', 'When is a square matrix row equivalent to the identity?'),
  prompt:words('תהי A מטריצה ריבועית מסדר n מעל שדה F, ונסמן R = rref(A). הסיקו מהחלק הראשון של הסעיף כי S₀(A) = {0} אם ורק אם A ∼ Iₙ.',
    'Let A be any n×n matrix over a field F and write R = rref(A). Use the first part of this question to prove S₀(A) = {0} if and only if A ∼ Iₙ.'),
  hint:words('העבירו את השאלה מ־A ל־R. לאיזו מהן אפשר להפעיל את האפיון שהוכחתם בחלק הראשון?',
    'Transfer the question from A to R. To which matrix can you apply the characterization from the first part?'),
  claims:{
    form:'R = rref(A)', equiv:'A ∼ R', reduced:words('R מדורגת קנונית.', 'R is in reduced echelon form.'),
    hom:'S₀(A) = S₀(R)', kernel:'S₀(A) = {0} ⇔ S₀(R) = {0}', first:'S₀(R) = {0} ⇔ R = Iₙ',
    identity:'rref(Iₙ) = Iₙ', test:'R = Iₙ ⇔ A ∼ Iₙ', goal:'S₀(A) = {0} ⇔ A ∼ Iₙ',
  },
  reasons:{
    reducedForm, rowSpace:words('שקילות שורה משמרת את קבוצת הפתרונות ההומוגנית', 'Row equivalence preserves homogeneous solutions'),
    substitute:words('הצבת שווים', 'Substitution of equals'), previous:words('החלק הראשון של סעיף 2ג עבור מטריצה מדורגת קנונית',
      'The first part of 2c for a matrix in reduced echelon form'),
    identity:words('מטריצת היחידה כבר מדורגת קנונית', 'The identity is already in reduced echelon form'), equivalenceTest, chain,
  },
  rules:[
    ['form','given',[]], ['equiv','reducedForm',['form']], ['reduced','reducedForm',['form']],
    ['hom','rowSpace',['equiv']], ['kernel','substitute',['hom']], ['first','previous',['reduced']],
    ['identity','identity',[]], ['test','equivalenceTest',['form','identity']], ['goal','chain',['kernel','first','test']],
  ], goal:'goal',
};

const forms = '{0, I₂, [0 1; 0 0]} ∪ {[1 a; 0 0] | a ∈ F}';
// LinAlg.Ex4.q2_d: classify by pivot columns in both directions.
export const classifyReduced = {
  ...sheet, id:'proof-ex4-2d-forms', part:'2ד', concept:'existsUnique_rowEquiv_isReducedEchelon',
  title:words('כל הצורות המדורגות הקנוניות מסדר 2×2', 'All reduced echelon forms of size 2×2'),
  prompt:words('יהי F שדה. סמנו ב־ℛ את קבוצת המטריצות המדורגות הקנוניות מסדר 2×2 מעל F. עבור R ∈ ℛ נסמן ב־J את קבוצת העמודות המובילות שלה. מצאו את כל הצורות האפשריות והוכיחו שהרשימה מלאה.',
    'Let F be a field and ℛ the set of all 2×2 reduced echelon matrices over F. For R ∈ ℛ let J be its set of pivot columns. Find all possible forms and prove the list is complete.'),
  hint:words('עבור R ∈ ℛ בדקו את ארבע האפשרויות ל־J. ודאו גם שכל מטריצה שתיארתם אכן מדורגת קנונית.',
    'For R ∈ ℛ consider the four possible sets J. Also check that every matrix on your list really is reduced.'),
  claims:{
    pivots:'J ∈ {∅, {1}, {2}, {1, 2}}', zero:'J = ∅ ⇒ R = 0', first:'J = {1} ⇒ ∃a ∈ F, R = [1 a; 0 0]',
    second:'J = {2} ⇒ R = [0 1; 0 0]', both:'J = {1, 2} ⇒ R = I₂', exhaust:'ℛ ⊆ ' + forms,
    valid:forms + ' ⊆ ℛ', goal:'ℛ = ' + forms,
  },
  reasons:{
    subsets:words('J היא תת־קבוצה של שתי העמודות', 'J is a subset of the two columns'),
    noPivots:words('לכל שורה שאינה אפס יש איבר מוביל', 'Each nonzero row has a leading entry'),
    oneFirst:words('עמודה 1 מובילה, עמודה 2 חופשית ושורת האפס אחרונה', 'Column 1 is a pivot, column 2 is free and the zero row is last'),
    oneSecond:words('האיברים שלפני הציר מתאפסים ושורת האפס אחרונה', 'Entries before the pivot vanish, and the zero row is last'),
    two:words('שתי העמודות מובילות במטריצה מדורגת קנונית', 'Both columns are pivot columns in a reduced matrix'),
    cases:words('חלוקה לכל המקרים לפי J', 'Exhaust the cases for J'), check:words('בדיקת תנאי הצורה המדורגת הקנונית בכל צורה ברשימה',
      'Check the reduced echelon conditions for every listed form'), equal:words('שוויון קבוצות מהכלה הדדית', 'Equality by mutual inclusion'),
  },
  rules:[
    ['pivots','subsets',[]], ['zero','noPivots',[]], ['first','oneFirst',[]], ['second','oneSecond',[]], ['both','two',[]],
    ['exhaust','cases',['pivots','zero','first','second','both']], ['valid','check',[]], ['goal','equal',['exhaust','valid']],
  ], goal:'goal',
};

// LinAlg.Ex4.q3_b_p. The argument uses elementary row operations, before determinants.
export const primeCriterion = {
  ...sheet, id:'proof-ex4-3b-primes', part:'3ב', concept:'GaussShape.pivot_step',
  title:words('עבור אילו ראשוניים הדירוג נותן את מטריצת היחידה?', 'For which primes does row reduction give the identity?'),
  prompt:words('יהי p ראשוני ותהי A = [1 2; 3 1] מעל ℤₚ. הוכיחו בדיוק עבור אילו p מתקיים A ∼ I₂.',
    'Let p be prime and A = [1 2; 3 1] over ℤₚ. Prove exactly which p satisfy A ∼ I₂.'),
  hint:words('אפסו את האיבר שמתחת למוביל הראשון. מתי אפשר להפוך את האיבר השני באלכסון ל־1?',
    'Clear the entry below the first pivot. When can the second diagonal entry be scaled to 1?'),
  claims:{
    data:'A = [1 2; 3 1]', triangular:'A ∼ [1 2; 0 −5]', prime:'−5 = 0 ⇔ p = 5',
    good:'p ≠ 5 ⇒ A ∼ [1 2; 0 1]', yes:'p ≠ 5 ⇒ A ∼ I₂',
    bad:'p = 5 ⇒ rref(A) = [1 2; 0 0]', no:'p = 5 ⇒ A ≁ I₂', goal:'A ∼ I₂ ⇔ p ≠ 5',
  },
  reasons:{
    clear:words('פעולת השורה R₂ → R₂ − 3R₁', 'Apply R₂ → R₂ − 3R₁'),
    divisible:words('מחלק ראשוני של 5 והגדרת האפס ב־ℤₚ', 'Prime divisors of 5 and the zero residue modulo p'),
    scale:words('כפל השורה השנייה בהופכי של האיבר המוביל כשהוא שונה מאפס', 'Scale row 2 by the inverse of its nonzero pivot'),
    clearAbove:words('פעולת השורה R₁ → R₁ − 2R₂', 'Apply R₁ → R₁ − 2R₂'),
    reduceFive:words('הצבה ב־ℤ₅ ובדיקת הצורה המדורגת הקנונית', 'Substitute in ℤ₅ and check the reduced form'),
    equivalenceTest, cases:words('חלוקה למקרים p = 5 ו־p ≠ 5', 'Split into the cases p = 5 and p ≠ 5'),
  },
  rules:[
    ['data','given',[]], ['triangular','clear',['data']], ['prime','divisible',[]],
    ['good','scale',['triangular','prime']], ['yes','clearAbove',['good']],
    ['bad','reduceFive',['triangular','prime']], ['no','equivalenceTest',['bad']], ['goal','cases',['yes','no']],
  ], goal:'goal',
};

// LinAlg.Ex4.q3_c_cor. Column 1 being nonzero gives a pivot specifically in row 1.
export const firstPivot = {
  ...sheet, id:'proof-ex4-3c-pivot', part:'3ג', concept:'IsLeading',
  title:words('עמודה ראשונה שאינה אפס ומיקום המוביל הראשון', 'A nonzero first column and the first pivot'),
  prompt:words('תהי A מטריצה מעל שדה F שהעמודה הראשונה שלה אינה עמודת אפסים, ונסמן R = rref(A). הוכיחו שהאיבר המוביל של השורה הראשונה של R נמצא בעמודה 1, כלומר j₁ = 1.',
    'Let A be a matrix over a field F with a nonzero first column and write R = rref(A). Prove that the leading entry of the first row of R lies in column 1, so j₁ = 1.'),
  hint:words('השתמשו בחלק הראשון של הסעיף בעמודה 1. אם יש בה איבר מוביל בשורה i, מה היה קורה אילו הייתה שורה מעליה?',
    'Apply the first part to column 1. If it contains a pivot in row i, what would a row above it require?'),
  claims:{
    column:'∃i, Aᵢ₁ ≠ 0', form:'R = rref(A)', rowEquivalent:'A ∼ R',
    reduced:words('R מדורגת קנונית.', 'R is in reduced echelon form.'),
    nonzero:'∃i, Rᵢ₁ ≠ 0',
    pivot:words('עמודה 1 מכילה איבר מוביל של שורה ב־R.', 'Column 1 contains the leading entry of a row of R.'),
    order:words('ב־R שורות האפס אחרונות ואינדקסי העמודות המובילות עולים ממש.', 'Zero rows come last in R and its pivot column indices strictly increase.'),
    goal:'j₁ = 1',
  },
  reasons:{
    reducedForm, preserve:words('שימור עמודת אפסים בשני הכיוונים לפי סעיף 3ג', 'Zero-column equivalence from the first part of 3c'),
    leading:words('איבר שונה מאפס בעמודה 1 הוא הראשון בשורתו', 'A nonzero entry in column 1 is first in its row'),
    echelon:words('תנאי הצורה המדורגת', 'Conditions of echelon form'),
    first:words('לעמודה 1 אין עמודה משמאלה שבה יכול להימצא מוביל קודם', 'There is no earlier column for a pivot above a pivot in column 1'),
  },
  rules:[
    ['column','given',[]], ['form','given',[]], ['rowEquivalent','reducedForm',['form']], ['reduced','reducedForm',['form']],
    ['nonzero','preserve',['column','rowEquivalent']], ['pivot','leading',['nonzero']], ['order','echelon',['reduced']],
    ['goal','first',['pivot','order']],
  ], goal:'goal',
};

// LinAlg.Ex4.q4_c. In the original system the sum of the first two left sides
// already equals the third left side, so the contradiction needs no division.
export const inconsistentSystem = {
  ...sheet, lesson:3, id:'proof-ex4-4c', part:'4ג', concept:'solutions_eq_empty_of_rowEquiv_of_isLeading_last',
  title:words('הוכחת אי־עקביות של מערכת המשוואות', 'Proving that the system is inconsistent'),
  prompt:words('תהי S קבוצת הפתרונות מעל ℝ של המשוואות x₁ + x₂ + x₃ = 1, x₁ + 2x₂ + 3x₃ = 2, 2x₁ + 3x₂ + 4x₃ = 4. הוכיחו כי S = ∅.',
    'Let S be the real solution set of x₁ + x₂ + x₃ = 1, x₁ + 2x₂ + 3x₃ = 2 and 2x₁ + 3x₂ + 4x₃ = 4. Prove that S = ∅.'),
  hint:words('השוו את סכום שתי המשוואות הראשונות למשוואה השלישית.',
    'Compare the sum of the first two equations with the third equation.'),
  claims:{
    first:'∀x ∈ S, x₁ + x₂ + x₃ = 1', second:'∀x ∈ S, x₁ + 2x₂ + 3x₃ = 2',
    third:'∀x ∈ S, 2x₁ + 3x₂ + 4x₃ = 4', sum:'∀x ∈ S, 2x₁ + 3x₂ + 4x₃ = 3',
    impossible:'∀x ∈ S, 3 = 4', unequal:'3 ≠ 4', empty:'S = ∅',
  },
  reasons:{
    add:words('חיבור שתי משוואות איבר־איבר', 'Add the two equations term by term'),
    equality:words('שוויון של שני ערכים של אותו ביטוי', 'Two values of the same expression are equal'),
    real:words('חשבון מעל ℝ', 'Arithmetic over ℝ'),
    empty:words('פתרון היה מחייב סתירה', 'A solution would imply a contradiction'),
  },
  rules:[
    ['first','given',[]], ['second','given',[]], ['third','given',[]], ['sum','add',['first','second']],
    ['impossible','equality',['sum','third']], ['unequal','real',[]], ['empty','empty',['impossible','unequal']],
  ], goal:'empty',
};

// LinAlg.Ex4.q4_d_reduced and q4_d_summary, after the worksheet's row reduction.
export const parameterCases = {
  ...sheet, lesson:3, id:'proof-ex4-4d-cases', part:'4ד', concept:'solutions_eq_empty_or_existsUnique_or_infinite',
  title:words('שלושת המקרים במערכת עם פרמטר', 'Proving the three cases in the parameter system'),
  prompt:words('יהי a ∈ ℝ. לאחר פעולות השורה בסעיף 4ד, קבוצת הפתרונות S נתונה על ידי x₁ = x₃, x₂ = 1 − 2x₃, (a² − 1)x₃ = a − 1. הוכיחו בדיוק מתי יש פתרון יחיד, מתי אין פתרון ומתי יש אינסוף פתרונות.',
    'Let a ∈ ℝ. After the row operations in 4d, the solution set S is given by x₁ = x₃, x₂ = 1 − 2x₃ and (a² − 1)x₃ = a − 1. Prove exactly when there is a unique solution, no solution or infinitely many solutions.'),
  hint:words('לפני חילוק ב־a² − 1 בדקו מה מתקבל במשוואה האחרונה בכל אחד מהערכים שמאפסים אותו.',
    'Before dividing by a² − 1, check the last equation at each root of this coefficient.'),
  claims:{
    reduced:'x ∈ S ⇔ (x₁ = x₃ ∧ x₂ = 1 − 2x₃ ∧ (a² − 1)x₃ = a − 1)', factor:'a² − 1 = (a − 1)(a + 1)',
    regular:'a ∉ {−1, 1} ⇒ (x ∈ S ⇔ (x₁ = x₃ ∧ x₂ = 1 − 2x₃ ∧ x₃ = 1/(a + 1)))',
    unique:'a ∉ {−1, 1} ⇒ |S| = 1', neg:'a = −1 ⇒ (∀x ∈ S, 0 = −2)', empty:'a = −1 ⇒ S = ∅',
    one:'a = 1 ⇒ S = {[t; 1−2t; t] | t ∈ ℝ}',
    infinite:words('אם a = 1 יש אינסוף פתרונות.', 'If a = 1 there are infinitely many solutions.'),
    goal:words('אין פתרון אם ורק אם a = −1, יש אינסוף פתרונות אם ורק אם a = 1, ויש פתרון יחיד אם ורק אם a ∉ {−1, 1}.',
      'There is no solution exactly when a = −1, infinitely many exactly when a = 1, and a unique solution exactly when a ∉ {−1, 1}.'),
  },
  reasons:{
    factor:words('פירוק הפרש ריבועים', 'Factor a difference of squares'),
    divide:words('חילוק בשני הגורמים לאחר בדיקה שאינם אפס', 'Divide after checking that both factors are nonzero'),
    unique:words('ערך יחיד ל־x₃ קובע בדיוק ערך אחד לשאר הרכיבים', 'One value for x₃ uniquely determines the other coordinates'),
    substituteNeg:words('הצבת a = −1', 'Substitute a = −1'),
    inconsistent:words('המשוואה 0 = −2 אינה אפשרית מעל ℝ', 'The equation 0 = −2 is impossible over ℝ'),
    free:words('הצבת a = 1 ובחירת x₃ כמשתנה חופשי', 'Set a = 1 and take x₃ as a free variable'),
    many:words('ערכים ממשיים שונים של t נותנים ערכים שונים ל־x₃', 'Distinct real t give distinct third coordinates'),
    cases:words('שלושת מקרי הפרמטר זרים ומכסים את ℝ', 'The three parameter cases are disjoint and exhaust ℝ'),
  },
  rules:[
    ['reduced','given',[]], ['factor','factor',[]], ['regular','divide',['reduced','factor']], ['unique','unique',['regular']],
    ['neg','substituteNeg',['reduced']], ['empty','inconsistent',['neg']], ['one','free',['reduced']], ['infinite','many',['one']],
    ['goal','cases',['empty','infinite','unique']],
  ], goal:'goal',
};

// LinAlg.Ex4.q2_d_classes_Zp and q2_d_classes_R.
export const countClasses = {
  ...sheet, id:'proof-ex4-2d-classes', part:'2ד', concept:'existsUnique_rowEquiv_isReducedEchelon',
  title:words('כמה מחלקות שקילות שורה יש למטריצות מסדר 2×2?', 'Counting the row-equivalence classes of 2×2 matrices'),
  prompt:words('נסמן ב־𝒞(F) את קבוצת מחלקות שקילות השורה של המטריצות מסדר 2×2 מעל שדה F. הוכיחו שמעל ℤₚ, עבור p ראשוני, יש p + 3 מחלקות, ושמעל ℝ יש אינסוף מחלקות.',
    'Write 𝒞(F) for the set of row-equivalence classes of 2×2 matrices over a field F. Prove that over ℤₚ for prime p there are p + 3 classes and that over ℝ there are infinitely many.'),
  hint:words('בדקו לכמה נציגים קנוניים תורמת המשפחה [1 a; 0 0], וכמה נציגים נוספים נותרים.',
    'Count the reduced representatives contributed by [1 a; 0 0], then count the remaining representatives.'),
  claims:{
    list:words('קבוצת המטריצות המדורגות הקנוניות מעל F היא ' + forms, 'The set of reduced echelon matrices over F is ' + forms),
    bijection:words('לכל מחלקה יש נציג מדורג קנונית יחיד, וכל מטריצה מדורגת קנונית מייצגת מחלקה.', 'Every class has a unique reduced representative, and every reduced matrix represents a class.'),
    disjoint:words('המשפחה [1 a; 0 0] מונה נציג שונה לכל a ∈ F. שלושת הנציגים הנוספים שונים זה מזה וזרים למשפחה.',
      'The family [1 a; 0 0] contains one distinct representative for each a ∈ F. The other three representatives are distinct and outside this family.'),
    finite:'|𝒞(ℤₚ)| = p + 3', infinite:words('𝒞(ℝ) אינסופית.', '𝒞(ℝ) is infinite.'),
    goal:words('מעל ℤₚ יש p + 3 מחלקות, ומעל ℝ יש אינסוף מחלקות.', 'There are p + 3 classes over ℤₚ and infinitely many classes over ℝ.'),
  },
  reasons:{
    classify:words('מיון הצורות הקנוניות בחלק הראשון של 2ד', 'Classification of reduced forms in the first part of 2d'),
    reducedForm, entries:words('השוואת איברים ומיקומי העמודות המובילות', 'Compare the entries and pivot positions'),
    finiteField:words('ספירה בעזרת הנציגים ו־p האיברים של ℤₚ', 'Count the representatives using the p elements of ℤₚ'),
    realField:words('אינסוף פרמטרים ממשיים נותנים נציגים שונים', 'Infinitely many real parameters yield distinct representatives'), conjunction,
  },
  rules:[
    ['list','classify',[]], ['bijection','reducedForm',[]], ['disjoint','entries',['list']],
    ['finite','finiteField',['bijection','disjoint']], ['infinite','realField',['bijection','disjoint']],
    ['goal','conjunction',['finite','infinite']],
  ], goal:'goal',
};
