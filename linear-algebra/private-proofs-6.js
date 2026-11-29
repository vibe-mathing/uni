import { words as w, grid, selection, step } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';

function reason(correct, options) {
  return selection(w('נימוק','Reason'),correct,options.map(([value,he,en]) => ({value,label:w(he,en)})));
}
function proofStep(he,en,answer,formula,whyHe,whyEn) {
  return {...step(he,en,answer), worked:{formula,reason:w(whyHe,whyEn)}};
}

export const decompositionProof = {
  id:'les6-decomposition-proof',lesson:6,section:'symmetry',concept:'existsUnique_symm_add_antisymm',readingProof:true,
  title:w('בנו את הפירוק והוכיחו את יחידותו','Construct the decomposition and prove uniqueness'),
  context:w('צריך להוכיח קיום ויחידות של A = S + K בשדה שמציינו שונה מ-2, כאשר S סימטרית ו-K אנטי-סימטרית. נתחיל בחישוב רכיב כדי לגלות את הנוסחאות.',
    'Prove existence and uniqueness of A = S + K over a field of characteristic different from two, with S symmetric and K antisymmetric. First discover the formulas from one entry.'),
  formula:'A = S + K,   Aᵀ = S − K',
  steps:[
    proofStep('תחילה מעל ℝ, נסמן a = Aᵢⱼ וכן b = Aⱼᵢ. חברו וחסרו את שתי המשוואות וכתבו את הרכיבים של S ושל K לפי הסדר.',
      'First work over ℝ. Let a = Aᵢⱼ and b = Aⱼᵢ. Add and subtract the two equations and enter the entries of S and K, in that order.',
      expression('Sᵢⱼ, Kᵢⱼ','ab',['(a+b)/2','(a-b)/2'],['Sᵢⱼ','Kᵢⱼ']),
      '2·S = A + Aᵀ,   2·K = A − Aᵀ','חיבור מבטל את K וחיסור מבטל את S. בכל שדה שמציינו שונה מ-2 קיים הופכי ל-2, ולכן אפשר להשתמש באותן נוסחאות.',
      'Adding eliminates K and subtracting eliminates S. Two is invertible in every field of characteristic different from two, so the formulas work there as well.'),
    proofStep('סכום שני המועמדים הוא A. איזה חישוב מוכיח שהמועמד K אכן אנטי-סימטרי?',
      'The candidates sum to A. Which calculation proves the proposed K is antisymmetric?',
      reason('reverse',[['fixed','(A − Aᵀ)ᵀ = A − Aᵀ','(A − Aᵀ)ᵀ = A − Aᵀ'],['reverse','(A − Aᵀ)ᵀ = Aᵀ − A','(A − Aᵀ)ᵀ = Aᵀ − A'],['zero','(A − Aᵀ)ᵀ = 0','(A − Aᵀ)ᵀ = 0']]),
      'Kᵀ = −K,   Sᵀ = S','הפרש המטריצות מחליף סימן בשחלוף והסכום נשמר. השחלוף מתחלף עם כפל בסקלר.',
      'Transposition negates the difference and preserves the sum. It commutes with scalar multiplication.'),
    proofStep('נניח שיש שני פירוקים ונסמן M = S − S′ = K′ − K. מדוע M חייבת להתאפס?',
      'Suppose there are two decompositions. Write M = S − S′ = K′ − K. Why must M vanish?',
      reason('two',[['diagonal','כל מטריצה סימטרית עם אלכסון אפס מתאפסת','Every symmetric matrix with zero diagonal vanishes'],['square','M ריבועית','M is square'],['two','M סימטרית ואנטי-סימטרית, לכן 2·M = 0 ואפשר לכפול בהופכי של 2','M is both symmetric and antisymmetric, so 2·M = 0 and we may multiply by the inverse of two']]),
      'S = S′,   K = K′','שחלוף ההפרש הראשון נותן M, ושחלוף ההפרש השני נותן את הנגדי שלה. אחרי שמקבלים M = 0 נובעים שני השוויונות.',
      'Transposing the first difference gives M and transposing the second gives its negative. Once M = 0 both pairs of summands coincide.'),
  ],
};

export const normalProof = {
  id:'les6-normal-proof',lesson:6,section:'normal-form',concept:'normalForm',readingProof:true,
  title:w('בנו את הוכחת הצורה הקנונית','Construct the normal-form proof'),
  context:w('תהי R הצורה המדורגת הקנונית של A. לפי משפט 6.16 יש Q הפיכה כך ש-R = QA. צריך לבנות בעזרת פעולות עמודה גורם הפיך P כך שב-RP יישאר רק בלוק יחידה בפינה השמאלית העליונה.',
    'Let R be the reduced row echelon form of A. By Theorem 6.16 there is an invertible Q with R = QA. Construct an invertible right factor P using column operations, leaving just an identity block in the upper left of RP.'),
  formula:'R = QA',
  steps:[
    proofStep('עמודת הציר של שורה i היא עמודת היחידה eᵢ. בעמודה חופשית מופיע a בשורה i. איזה מקדם נבחר לכפולה של עמודת הציר שמוסיפים לעמודה החופשית?',
      'The pivot column in row i is the unit column eᵢ. A free column contains a in row i. Which multiple of the pivot column should we add to the free column?',
      expression('c =','a',['-a']),'a + (−a)·1 = 0','מוסיפים לעמודת היעד את הנגדי של האיבר כפול עמודת הציר. בעמודת המקור יש 1 בשורה הנבחרת.',
      'Add the negative of the entry times the pivot column to the target. The source has a 1 in the chosen row.'),
    proofStep('מדוע הפעולה שומרת על כל שאר רכיבי עמודת היעד?',
      'Why are the remaining entries of the target column preserved?',
      reason('unit',[['free','כל עמודה חופשית היא עמודת אפסים','Every free column is already zero'],['unit','בעמודת הציר כל הרכיבים האחרים אפס','Every other entry of the pivot column is zero'],['square','R ריבועית','R is square']]),
      'Cⱼ → Cⱼ − a·eᵢ','אפשר לחזור על החישוב לכל שורת ציר ולכל עמודה חופשית. בשורות האפס אין צורך לבצע שינוי.',
      'Repeat for each pivot row and each free column. The zero rows require no change.'),
    proofStep('בסוף הניקוי נותרו עמודות יחידה ועמודות אפסים. כיצד נסיים ונקבל גורם P הפיך?',
      'Only unit columns and zero columns remain. How do we finish and obtain an invertible P?',
      reason('swap',[['drop','מוחקים את כל עמודות האפס','Delete every zero column'],['swap','מעבירים את עמודות היחידה לפי סדרן שמאלה בהחלפות. כל פעולות העמודה יחד הן כפל מימין במטריצה הפיכה','Use swaps to move the unit columns left in order. All the column operations together multiply on the right by an invertible matrix']]),
      'RP = QAP','מכפלת המטריצות האלמנטריות לפי סדר הפעולות היא P. לאחר ההחלפות מתקבל בלוק יחידה מסדר r ואפסים בכל מקום אחר.',
      'The product of the elementary matrices in operation order is P. The final matrix has an identity block of order r and zeros elsewhere.'),
  ],
};

export const traceProof = {
  id:'les6-trace-proof',lesson:6,section:'trace',concept:'tr_mul_comm',readingProof:true,
  title:w('הוכיחו את שוויון העקבות','Prove that the two traces agree'),
  context:w('תהי A מסדר m×n ותהי B מסדר n×m מעל אותו שדה. צריך להוכיח של-AB ול-BA אותה עקבה. נפתח את העקבה לפי הגדרתה ולפי הנוסחה לאיבר במכפלה.',
    'Let A be m by n and B be n by m over the same field. Prove that AB and BA have the same trace. Expand the trace and then each diagonal entry of the product.'),
  formula:'tr(AB) = Σᵢ (AB)ᵢᵢ',
  steps:[
    proofStep('כש-i קבוע, מהו המחובר עם אינדקס ℓ באיבר האלכסוני של AB?',
      'With i fixed, which summand with index ℓ appears in the diagonal entry of AB?',
      reason('entry',[['diag','aᵢᵢ·bℓℓ','aᵢᵢ·bℓℓ'],['entry','aᵢℓ·bℓᵢ','aᵢℓ·bℓᵢ'],['same','aᵢℓ·bᵢℓ','aᵢℓ·bᵢℓ']]),
      'tr(AB) = Σᵢ Σℓ aᵢℓ·bℓᵢ','האיבר האלכסוני הוא שורה i של A כפול עמודה i של B. האינדקס הפנימי עובר על n מקומות.',
      'The diagonal entry pairs row i of A with column i of B. The inner index runs through n positions.'),
    proofStep('איזו הצדקה מתירה לכתוב את הסכום כך שיתקבלו האיברים האלכסוניים של BA?',
      'What justifies rewriting the sum in terms of diagonal entries of BA?',
      reason('field',[['matrix','AB = BA לכל שתי מטריצות','AB = BA for any pair of matrices'],['sizes','לשתי המטריצות אותו סדר','The two products have the same size'],['field','אפשר להחליף סדר בסכומים סופיים ולהחליף את סדר שני הסקלרים בכל מכפלה','Reorder the finite sums and commute the two scalars in each product']]),
      'Σℓ Σᵢ bℓᵢ·aᵢℓ = Σℓ (BA)ℓℓ = tr(BA)','הסכום הפנימי כעת הוא האיבר במקום (ℓ,ℓ) של BA. בסכימה על כל ℓ מתקבלת העקבה המבוקשת.',
      'The inner sum is now entry (ℓ,ℓ) of BA. Summing over ℓ gives its trace.'),
  ],
};
