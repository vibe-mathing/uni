import { chapters } from './private-lecture-5-text.js';
import { words as w } from './game/workbook-items.js';
import { rowActionProof, criteriaProof, oneSidedProof } from './private-proofs-5.js';

function quiz(he,en,choices,correct,hintHe,hintEn,whyHe,whyEn) {
  return {prompt:w(he,en),choices,correct,hint:w(hintHe,hintEn),explanation:w(whyHe,whyEn)};
}

const quizzes = {
  notation:quiz('במטריצה מסדר 3×4, כמה רכיבים יש בעמודה השנייה?','How many entries does the second column of a 3-by-4 matrix have?',
    ['2','3','4'],1,'בחרו איבר אחד מכל שורה.','Take one entry from each row.','יש שלוש שורות, וכל אחת מהן תורמת איבר אחד לעמודה.','There are three rows and each contributes one entry to the column.'),
  product:quiz('מעל ℝ, השורה הראשונה של A היא [2, −1] והעמודה השנייה של B היא [3, 4]ᵀ. מהו האיבר (1,2) של AB?',
    'Over ℝ, row one of A is [2, −1] and column two of B is [3, 4]ᵀ. What is entry (1,2) of AB?',
    ['2','10','−2'],0,'כפלו את הרכיבים המתאימים וחברו.','Multiply matching coordinates and add.','מתקבל 2·3 + (−1)·4 = 2.','The entry is 2·3 + (−1)·4 = 2.'),
  dimensions:quiz('A מסדר 3×2 ו-B מסדר 2×5. מה הסדר של AB?','A is 3 by 2 and B is 2 by 5. What is the size of AB?',
    ['2 × 2','5 × 3','3 × 5'],2,'איזה גורם קובע את מספר השורות?','Which factor determines the row count?','למכפלה שלוש השורות של A וחמש העמודות של B.','The product has the three rows of A and five columns of B.'),
  identity:quiz('מהי השורה השנייה של I₃?','What is the second row of I₃?',
    ['[1, 0, 0]','[0, 1, 0]','[1, 1, 1]'],1,'היכן האלכסון חוצה את השורה השנייה?','Where does the diagonal meet the second row?','בשורה השנייה נמצא 1 בעמודה השנייה, ואפס בכל מקום אחר.','Row two has a 1 in column two and zeros elsewhere.'),
  powers:quiz('מהו N³ אם N² = 0?','What is N³ if N² = 0?',
    ['N','I','0'],2,'כתבו את החזקה כמכפלה.','Write the power as a product.','לפי ההגדרה N³ = N²N = 0.','By definition N³ = N²N = 0.'),
  elementary:quiz('מבצעים על I₃ את הפעולה R₃ → R₃ + 2·R₁ מעל ℝ. באיזה מקום מופיע 2?',
    'Over ℝ, apply R₃ → R₃ + 2·R₁ to I₃. Which entry becomes 2?',
    ['(1,3)','(3,1)','(3,3)'],1,'זהו את שורת היעד ואת מיקום ה-1 בשורת המקור.','Identify the target row and the position of the 1 in the source row.',
    'השורה המשתנה היא השלישית. בשורה הראשונה נמצא 1 בעמודה הראשונה, ולכן שם מתווסף 2.','The target is row three. Row one has its 1 in column one, so that entry increases by 2.'),
  right:quiz('A מסדר 2×3. איזו משוואה מגדירה הופכית מימין B?','A is 2 by 3. Which identity defines a right inverse B?',
    ['AB = I₂','BA = I₃','AB = I₃'],0,'כתבו את B מימין ל-A ובדקו את סדר המכפלה.','Place B on the right of A and check the dimensions.','ל-B שלוש שורות ושתי עמודות, ולכן AB מסדר 2×2.','B has three rows and two columns, so AB is 2 by 2.'),
  left:quiz('עבור אותה מטריצה A מסדר 2×3, איזו משוואה דורשים מהופכית משמאל C?','For the same 2-by-3 matrix A, which identity is required of a left inverse C?',
    ['AC = I₂','CA = I₂','CA = I₃'],2,'כתבו את C משמאל ל-A.','Place C on the left of A.','ל-CA יש שלוש שורות ושלוש עמודות, והוא חייב להיות I₃.','CA has three rows and three columns and must equal I₃.'),
  invertible:quiz('אילו שוויונות קובעים לפי ההגדרה ש-B היא הופכית של A מסדר n×n?','By definition, which equalities make B the inverse of an n-by-n matrix A?',
    ['AB = BA','AB = BA = Iₙ','A + B = Iₙ'],1,'בדקו מה נדרש מכל אחת משתי המכפלות.','Check what each product must equal.',
    'ההגדרה דורשת שבשני סדרי הכפל תתקבל מטריצת היחידה מאותו סדר.','Both orders of multiplication must give the identity matrix of the same size.'),
  'inverse-laws':quiz('אם A, B, C הפיכות, מהי ההופכית של ABC?','If A, B and C are invertible, what is the inverse of ABC?',
    ['A⁻¹B⁻¹C⁻¹','C⁻¹A⁻¹B⁻¹','C⁻¹B⁻¹A⁻¹'],2,'התייחסו תחילה ל-AB כגורם אחד.','First treat AB as one factor.',
    'מבטלים את C, אחר כך את B ולבסוף את A במכפלה ABCC⁻¹B⁻¹A⁻¹.','In ABCC⁻¹B⁻¹A⁻¹ the factors cancel starting with C, then B, then A.'),
  'inverse-two':quiz('בדוגמה 5.16, מה יתקבל בחלק הימני של שורה 2 אחרי R₂ → R₂ − 3·R₁?',
    'In Exercise 5.16, what is the right block of row two after R₂ → R₂ − 3·R₁?',
    ['[−3, 1]','[0, −2]','[3, 1]'],0,'החלק הימני מתחיל כמטריצת היחידה.','The initial right block is the identity.',
    'על אגף ימין מבצעים אותה פעולת שורה ומקבלים [0,1] − 3·[1,0] = [−3,1].','Apply the same row operation on the right to obtain [0,1] − 3·[1,0] = [−3,1].'),
  'inverse-three':quiz('בדוגמה 5.17, מחסרים משורה 2 פעמיים את שורה 1. מה יעמוד בעמודה השלישית של שורה 2?',
    'In Exercise 5.17, subtract twice row one from row two. What will be in row two, column three?',
    ['0','−1','1'],1,'קראו את העמודה השלישית במטריצה הנתונה.','Read the third column in the given matrix.',
    'האיבר החדש הוא 3 − 2·2 = −1.','The new entry is 3 − 2·2 = −1.'),
  singular:quiz('בדוגמה 5.18, איזה קשר בין השורות יאפשר לקבל שורת אפסים בחלק השמאלי?',
    'In Exercise 5.18, which relation will produce a zero row in the left block?',
    ['R₁ = R₂ + R₃','R₂ = 2·R₁','R₃ = R₁ + R₂'],2,'בדקו את הסכום רכיב אחר רכיב.','Check the sum coordinate by coordinate.',
    'מחסרים מהשורה השלישית את הראשונה ואת השנייה. בכל רכיב מתקבל אפס.','Subtract row one and row two from row three. Each coordinate becomes zero.'),
};

const goals = {
  'column-proof':w('נוכיח שוויון בין שתי העמודות על ידי השוואת הרכיב ה-i בכל אחת מהן, לכל i.','Prove equality of the two columns by comparing their ith coordinates for every i.'),
  'neutral-proof':w('צריך להוכיח את שני השוויונות. לראשון נשווה שורות ולשני נשווה עמודות.','Prove both equalities. Compare rows for the first and columns for the second.'),
  associative:w('צריך להוכיח שכל איבר בשני אופני הקיבוץ שווה, בלי להחליף את סדר המטריצות.','Prove equality in every position for the two groupings, preserving the order of the matrices.'),
  'action-proof':w('נוכיח שלכל אחת משלוש פעולות השורה, השורות המתקבלות בכפל הן בדיוק השורות המתקבלות מהפעולה.','For each of the three operations, show that the rows produced by multiplication are exactly those produced by the operation.'),
  'left-right-proof':w('נתון AB = Iₘ וכן CA = Iₙ. צריך להוכיח C = B.','Given AB = Iₘ and CA = Iₙ, prove C = B.'),
  'elementary-inverse-proof':w('צריך לבדוק ששתי המטריצות המתקבלות מהפעולות ההפוכות נותנות בכפל את מטריצת היחידה בשני הסדרים.','Show that the matrices for the inverse operations multiply to the identity in both orders.'),
  'algorithm-proof':w('נוכיח מה מכיל כל חלק של המטריצה המורחבת בסוף הדירוג, ומתי החלק הימני הוא ההופכית.','Identify each block after reduction and prove when the right block gives the inverse.'),
};
const proofs = {'left-action':rowActionProof,criteria:criteriaProof,'one-sided':oneSidedProof};
const exercises = {
  powers:['ex5-2b','ex5-2c','ex5-2d'],
  'sequence-proof':['les5-compose-rows'],
  'undo-example':['les5-right-inverse','les5-elementary'],
  'singular-work':['les5-inverse-2','les5-inverse-3','les5-singular-reduction'],
  'review-algorithm':['les5-product-order','les5-compose-rows','les5-kernel-test','quiz1-2a'],
};

export const sections = chapters.map(section => ({...section,pages:section.pages.map(page => {
  const proof = proofs[page.id];
  return {...page,quiz:quizzes[page.id],goal:goals[page.id],guided:proof?.id,
    proofContext:proof?.context,formula:proof?.formula,activities:exercises[page.id]};
})}));
