import { chapters } from './private-lecture-6-text.js';
import { words as w } from './game/workbook-items.js';
import { decompositionProof, normalProof, traceProof } from './private-proofs-6.js';

function quiz(he,en,choices,correct,hintHe,hintEn,whyHe,whyEn) {
  return {prompt:w(he,en),choices,correct,hint:w(hintHe,hintEn),explanation:w(whyHe,whyEn)};
}

const quizzes = {
  transpose:quiz('במטריצה A מסדר 2×3 האיבר במקום (2,3) הוא 7. היכן יופיע אותו איבר במשוחלפת?',
    'In a 2-by-3 matrix A, entry (2,3) is 7. Where does this entry appear in the transpose?',
    ['(2,3)','(3,2)','(2,2)'],1,'החליפו בין אינדקס השורה לאינדקס העמודה.','Exchange the row and column indices.',
    'עמודה 3 הופכת לשורה 3, ושורה 2 הופכת לעמודה 2.','Column three becomes row three, and row two becomes column two.'),
  product:quiz('A מסדר 2×3 ו-B מסדר 3×4. איזו מכפלה שווה למשוחלפת של AB?',
    'A is 2 by 3 and B is 3 by 4. Which product equals the transpose of AB?',
    ['AᵀBᵀ','ABᵀ','BᵀAᵀ'],2,'המשוחלפת צריכה להיות מסדר 4×2.','The result must be 4 by 2.',
    'ל-Bᵀ ארבע שורות ושלוש עמודות, ול-Aᵀ שלוש שורות ושתי עמודות. משפט 6.3 נותן את השוויון.','Bᵀ is 4 by 3 and Aᵀ is 3 by 2. Theorem 6.3 gives the equality.'),
  symmetric:quiz('מעל ℝ, במטריצה סימטרית האיבר במקום (1,2) הוא −3. מהו האיבר במקום (2,1)?',
    'Over ℝ, entry (1,2) of a symmetric matrix is −3. What is entry (2,1)?',
    ['−3','0','3'],0,'השחלוף מחליף בין שני המקומות.','Transposition interchanges these positions.',
    'במטריצה סימטרית שני האיברים שמשתקפים זה בזה סביב האלכסון שווים.','Entries reflected across the diagonal of a symmetric matrix are equal.'),
  antisymmetric:quiz('מעל ℝ, במטריצה אנטי-סימטרית האיבר במקום (1,2) הוא −3. מהו האיבר במקום (2,1)?',
    'Over ℝ, entry (1,2) of an antisymmetric matrix is −3. What is entry (2,1)?',
    ['−3','0','3'],2,'כתבו את השוויון בין המשוחלפת לנגדית במקום (1,2).','Compare the transpose with the negative at position (1,2).',
    'באיבר שמעבר לאלכסון מתקבל הנגדי של −3, כלומר 3.','The reflected entry is the negative of −3, which is 3.'),
  characteristic:quiz('מעל ℤ₂, איזו משוואה מתקיימת לכל מטריצה אנטי-סימטרית K?',
    'Over ℤ₂, which equation holds for every antisymmetric K?',
    ['K = 0','Kᵀ = K','K² = I'],1,'מהו הנגדי של איבר בשדה הזה?','What is the negative of a scalar in this field?',
    'במציין 2 כל איבר שווה לנגדי שלו, ולכן Kᵀ = −K = K.','In characteristic two every scalar is its own negative, so Kᵀ = −K = K.'),
  trivial:quiz('נתון C₁ − 2·C₂ + C₃ = 0 מעל ℝ. האם זהו צירוף טריוויאלי?',
    'Suppose C₁ − 2·C₂ + C₃ = 0 over ℝ. Is this the trivial combination?',
    [w('כן, כי סכומו אפס','Yes, because the sum is zero'),w('לא, כי לא כל המקדמים אפס','No, because the coefficients are not all zero')],1,
    'ההגדרה מתייחסת למקדמים.','The definition concerns the coefficients.',
    'המקדמים הם 1, −2, 1. זהו צירוף לא טריוויאלי שערכו עמודת האפס.','The coefficients are 1, −2, 1. This is a nontrivial combination equal to the zero column.'),
  'column-ops':quiz('איזו מהפעולות הבאות היא פעולת עמודה אלמנטרית מעל ℝ במטריצה בעלת שלוש עמודות?',
    'Which operation is elementary on a real matrix with three columns?',
    ['C₂ → 0·C₂','C₁ → C₁ − C₁','C₃ → C₃ − 2·C₁'],2,'בדקו שהכפל הפיך ושעמודות המקור והיעד שונות בהוספת כפולה.','Scaling must be invertible, and column addition needs distinct source and target columns.',
    'בפעולה השלישית מוסיפים כפולה של עמודה 1 לעמודה 3. אפשר לבטל אותה בהוספת הכפולה הנגדית.','The third operation adds a multiple of column one to column three. Adding the opposite multiple undoes it.'),
  equivalent:quiz('על A מבצעים תחילה החלפת עמודות ואחר כך כפל עמודה ב-3 מעל ℝ, ומקבלים B. איך חוזרים מ-B ל-A?',
    'Over ℝ, swap two columns of A and then scale a column by 3, obtaining B. How can we get back to A?',
    [w('מחלקים את העמודה שהוכפלה ב-3 ואז מבטלים את ההחלפה','Divide the scaled column by 3, then undo the swap'),w('תמיד מספיק לשחלף את B','Transposing B always suffices'),w('מחלקים את כל העמודות ב-3','Divide every column by 3')],0,
    'בטלו תחילה את הפעולה שבוצעה אחרונה.','Undo the last operation first.',
    'לכל פעולת עמודה אלמנטרית יש פעולה הפוכה, ומפעילים את הפעולות ההפוכות בסדר ההפוך.','Every elementary column operation has an inverse. Undo the operations in reverse order.'),
  algorithm:quiz('בשיטת פעולות העמודה, אחרי שבחלק העליון מתקבלת Iₙ, היכן קוראים את A⁻¹?',
    'In the column-operation method, once the upper block is Iₙ, where is A⁻¹?',
    [w('בחלק העליון','In the upper block'),w('בחלק התחתון','In the lower block'),w('בעמודה האחרונה בלבד','In the last column alone')],1,
    'עקבו אחרי הגורם שמימין כאשר מפעילים אותו על Iₙ.','Follow the right factor as it acts on Iₙ.',
    'הפעולות נותנות AP = Iₙ, ובאותו זמן החלק התחתון נעשה IₙP = P = A⁻¹.','The operations give AP = Iₙ while the lower block becomes IₙP = P = A⁻¹.'),
  rank:quiz('במטריצה R שבדוגמה, ממדי המטריצה הם 2×4 ועמודות הציר הן 1 ו-3. מהי דרגתה?',
    'In the worked example R is 2 by 4 with pivots in columns 1 and 3. What is its rank?',
    ['1','2','4'],1,'ספרו את האיברים המובילים.','Count the pivots.',
    'שני איברים מובילים נותנים בלוק יחידה מסדר שתיים.','Two pivots give an identity block of order two.'),
  trace:quiz('מעל ℝ, איברי מטריצה מסדר 2×2 הם 1 ו-7 בשורה הראשונה, ו-3 ו-5 בשורה השנייה. מהי העקבה?',
    'Over ℝ, the first row of a matrix is [1, 7] and the second is [3, 5]. What is its trace?',
    ['16','10','6'],2,'בחרו את האיברים שמספר השורה והעמודה שלהם זהה.','Choose the entries with matching row and column indices.',
    'האלכסון מכיל 1 ו-5, ולכן העקבה היא 6.','The diagonal entries are 1 and 5, so the trace is 6.'),
  cyclic:quiz('איזה שינוי תמיד שומר על עקבת ABC כשהמכפלות מוגדרות?',
    'Which change always preserves the trace of ABC when the products are defined?',
    ['ABC → BCA','ABC → BAC','ABC → CBA'],0,'חפשו סיבוב מעגלי של שלושת הגורמים.','Look for a cyclic rotation of the three factors.',
    'מעבירים את A מההתחלה לסוף בעזרת שוויון העקבות עבור A והמכפלה BC.','Move A from the front to the back by applying the trace theorem to A and BC.'),
};

const goals = {
  'laws-proof':w('צריך להוכיח ארבע זהויות של מטריצות. בכל זהות נשווה שני איברים באותו מקום.','Prove the four matrix identities by comparing entries in the same position.'),
  'product-proof':w('צריך להוכיח ששתי המטריצות מסדר k×m שוות. נקבע שורה ועמודה ונחשב את האיבר המתאים בכל אגף.','Show that the two k-by-m matrices are equal. Fix a row and column and compute that entry on both sides.'),
  'inverse-proof':w('נבדוק שהמועמד להופכית נותן את מטריצת היחידה בשני סדרי הכפל. אחר כך נפעיל את התוצאה על המשוחלפת כדי להוכיח את הכיוון ההפוך.','Verify that the proposed inverse gives the identity in both multiplication orders. Apply the result to the transpose for the converse.'),
  'four-proof':w('צריך לקשר בין כל ארבעת התנאים. נתרגם קשר בין עמודות לפתרון הומוגני, ונשתמש בשחלוף כדי לעשות אותו דבר לשורות.','Connect all four conditions. Translate column relations into homogeneous solutions and do the same for rows using the transpose.'),
  'right-proof':w('צריך לזהות את הגורם שמימין ל-A. נשתמש במשוואה (∗) פעם אחת עבור A ופעם נוספת עבור מטריצת היחידה.','Identify the factor on the right of A. Apply equation (∗) once to A and once to the identity.'),
  'commutator-proof':w('נניח לשם סתירה שקיימות מטריצות המקיימות את המשוואה, ונחשב את העקבה של שני האגפים.','Assume for a contradiction that matrices satisfying the equation exist. Compare the traces of its two sides.'),
  'squares-proof':w('נוכיח תחילה את הזהות על האלכסון. אחר כך נשתמש באי-שליליות הריבועים בשדה הממשיים.','First prove the identity on the diagonal. Then use the nonnegativity of real squares.'),
};

const guided = {decomposition:decompositionProof, normal:normalProof, 'trace-product':traceProof};
const exercises = {
  induction:['les6-transpose-product'],
  characteristic:['les6-symmetric-parts'],
  dependency:['les6-column-relation'],
  'column-equivalence-proof':['les6-left-right','ex6-2b'],
  tracking:['les6-column-inverse'],
  rank:['les6-normal-form'],
  fields:['les6-trace-products','les6-cyclic-trace','les6-commutator'],
  review:['ex6-1d','ex6-2c','ex6-3d','ex6-4c'],
};
export const sections = chapters.map(section => ({...section,pages:section.pages.map(page => {
  const proof = guided[page.id];
  return {...page,quiz:quizzes[page.id],goal:goals[page.id],guided:proof?.id,
    proofContext:proof?.context,formula:proof?.formula,activities:exercises[page.id]};
})}));
