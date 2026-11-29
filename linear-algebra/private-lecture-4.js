import { chapters } from './private-lecture-4-text.js';
import { words as w } from './game/workbook-items.js';
import { gaussianProof, uniquenessProof } from './private-proofs-4.js';

function question(he,en,choices,correct,hintHe,hintEn,whyHe,whyEn) {
  return {prompt:w(he,en),choices,correct,hint:w(hintHe,hintEn),explanation:w(whyHe,whyEn)};
}

const quizzes = {
  'leading-entry':question('באיזו עמודה נמצא האיבר המוביל של השורה [0, 0, −3, 1]?','Which column contains the leading entry of [0, 0, −3, 1]?',['2','3','4'],1,'קראו את השורה משמאל לימין.','Read the row from left to right.','שתי הכניסות הראשונות הן אפס. האיבר הראשון השונה מאפס הוא −3 בעמודה 3.','The first two entries are zero. The first nonzero entry is −3 in column 3.'),
  'reduced-form':question('במטריצה מדורגת, כל איבר מוביל הוא 1. איזה תנאי נוסף מבטיח שהיא מדורגת קנונית?','An echelon matrix has leading entries equal to 1. Which additional condition makes it reduced?',[w('כל עמודה מכילה איבר מוביל','Every column has a pivot'),w('כל שאר האיברים בכל עמודה מובילה הם אפס','All other entries in each pivot column are zero'),w('מספר השורות שווה למספר העמודות','It has equally many rows and columns')],1,'בדקו מה קורה מעל כל איבר מוביל.','Consider the entries above each pivot.','בעמודת ציר של מטריצה קנונית יש 1 בשורת הציר ואפס בכל שורה אחרת.','A pivot column in reduced form has a single 1 in its pivot row and zeros elsewhere.'),
  'pivot-columns':question('למטריצה חמש עמודות ועמודות הציר הן 2 ו-4. אילו משתנים חופשיים?','A five-column matrix has pivot columns 2 and 4. Which variables are free?',['x₂, x₄','x₁, x₃','x₁, x₃, x₅'],2,'בדקו אילו מספרי עמודות חסרים בקבוצת הצירים.','Identify the columns outside the pivot set.','המשתנים החופשיים מתאימים לכל העמודות שאינן מובילות.','All columns outside the pivot set correspond to free variables.'),
  'row-equivalence':question('איזו פעולה מבטלת את הוספת 3 פעמים שורה 2 לשורה 1 מעל ℝ?','Over ℝ, which operation undoes adding three times row 2 to row 1?',['R₁ → R₁ − 3·R₂','R₂ → R₂ − 3·R₁','R₁ → 3·R₁'],0,'שורה 2 לא השתנתה.','Row 2 was unchanged.','מחסרים משורת היעד אותה כפולה שהוספנו.','Subtract the same multiple from the target row.'),
  'algorithm-steps':question('בשלב החיפוש אין איבר שונה מאפס בעמודה הנוכחית מתחת לצירים הקיימים. מה עושים?','The current column has no nonzero entry in the unused rows. What comes next?',[w('מסיימים מיד את האלגוריתם','Stop the entire algorithm'),w('מגדילים את r','Increase r'),w('עוברים לעמודה הבאה ומשאירים את r כפי שהוא','Advance one column and keep r fixed')],2,'האם נמצא ציר חדש?','Was a new pivot found?','מדלגים על העמודה. אין בה איבר שיוכל לשמש ציר בשורה הפנויה הבאה.','Skip this column. It cannot supply a pivot for the next unused row.'),
  'worked-first-pivot':question('אחרי איפוס עמודה 2 בדוגמה, איזה איבר מופיע בשורה 3 בעמודה 4?','After clearing column 2 in the example, what is the entry in row 3, column 4?',['0','1/2','−1/2'],1,'בשורה 3 מחסרים את שורה 1 המנורמלת.','Subtract normalized row 1 from row 3.','האיבר הקודם הוא 1 ומחסרים ממנו 1/2.','The old entry is 1 and we subtract 1/2.'),
  'second-clear':question('כאשר מאפסים מעל הציר השני, מדוע האיבר המוביל בשורה 1 נשמר?','When clearing above the second pivot, why does row 1 retain its original pivot?',[w('לא מבצעים פעולה על שורה 1','No operation targets row 1'),w('לשורת הציר החדשה יש אפס בעמודת הציר הראשונה','The new pivot row is zero in the first pivot column'),w('כל שתי שורות הציר שוות','The two pivot rows are equal')],1,'בדקו איזה איבר מוכפל במקדם הפעולה בעמודת הציר הקודמת.','Look at the pivot row’s entry in the earlier pivot column.','בעמודת הציר הראשונה מוסיפים כפולה של אפס, ולכן ה-1 בשורה הראשונה נשמר.','In the first pivot column we add a multiple of zero, preserving the 1 in row one.'),
  homogeneous:question('איזו מערכת מעל ℝ היא הומוגנית?','Which system over ℝ is homogeneous?',['x₁ + x₂ = 0,   x₁ − x₂ = 1','x₁ + x₂ = 1,   x₁ − x₂ = 1','x₁ + x₂ = 0,   x₁ − x₂ = 0'],2,'בדקו את אגף ימין של כל משוואה.','Check every right-hand side.','במערכת השלישית כל אגפי ימין הם אפס, ווקטור האפס מקיים את שתי המשוואות.','Every right-hand side in the third system is zero, and the zero vector solves both equations.'),
  'basic-solution':question('במטריצה הקנונית שבדוגמה עמודה 5 חופשית. בפתרון היסודי שלה, מה ערך המשתנה התלוי x₂ אם המקדם בעמודה 5 של שורת הציר שלו הוא 3?','Column 5 of the worked reduced matrix is free. In its basic solution, what is x₂ if its pivot row has coefficient 3 in column 5?',['−3','0','3'],0,'קבעו x₅ = 1 ואת שאר המשתנים החופשיים לאפס.','Set x₅ = 1 and the other free coordinates to zero.','משוואת הציר מצטמצמת ל-x₂ + 3·1 = 0, ולכן x₂ = −3.','The pivot equation becomes x₂ + 3·1 = 0, so x₂ = −3.'),
  'pivot-lemma':question('בלמה 4.8, למה המחובר שמתאים לעמודה חופשית משמאל לציר מתאפס?','In Lemma 4.8, why does a term from a free column to the left of the pivot vanish?',[w('כל משתנה חופשי הוא אפס','Every free variable is zero'),w('המקדם בשורה הוא אפס כי הוא לפני האיבר המוביל','Its coefficient is zero because it precedes the leading entry'),w('המשתנה תלוי','That variable is dependent')],1,'הפרידו בין ערך המשתנה לבין המקדם שלו.','Distinguish the value of the variable from its coefficient.','משמאל לציר מתאפס המקדם. מימין לציר מתאפס המשתנה לפי הנחת הלמה.','To the left the coefficient vanishes. To the right the variable vanishes by hypothesis.'),
  rank:question('במטריצה הקנונית של הדוגמה יש שתי עמודות מובילות ושלוש עמודות חופשיות. מהי הדרגה?','The worked reduced matrix has two pivot columns and three free columns. What is its rank?',['2','3','5'],0,'ספרו את השורות שאינן שורות אפסים.','Count the nonzero rows.','כל שורה שאינה אפס תורמת ציר אחד, ולכן הדרגה היא 2.','Each nonzero row contributes one pivot, giving rank 2.'),
};

const goals = {
  'proof-legend':w('צריך להראות שהאלגוריתם מסתיים במטריצה המקיימת את ארבעת תנאי הדירוג הקנוני ושקולת שורה למטריצה המקורית.','Show that the algorithm ends at a row-equivalent matrix satisfying all four conditions for reduced row echelon form.'),
  'invariance-proof':w('בהינתן שקילות שורה של A ו-B, צריך להוכיח שעמודה פותרת את Ax = 0 אם ורק אם היא פותרת את Bx = 0.','Given row equivalence of A and B, prove that a column solves Ax = 0 if and only if it solves Bx = 0.'),
  'basic-membership':w('צריך להראות שהווקטור שהגדרנו מקיים את כל המשוואות ההומוגניות, ושכל רכיב שמימין לעמודה החופשית שנבחרה מתאפס.','Show that the defined vector satisfies every homogeneous equation and vanishes to the right of its chosen free column.'),
  'pivot-lemma-proof':w('עמודת הציר j נתונה. נוכיח שכל התרומות האחרות במשוואת שורת הציר מתאפסות, כך שנותר xⱼ = 0.','For the given pivot column j, show that every other term in its pivot row vanishes, leaving xⱼ = 0.'),
};
const guided = {invariant:gaussianProof,'uniqueness-proof':uniquenessProof};
const exercises = {
  'pivot-formula':['les4-read-pivots'],
  'existence-conclusion':['les4-gauss'],
  'equivalence-test':['les4-pivot-witness','les4-coefficient-witness','les4-basic-solutions','les4-nonhomogeneous'],
  'review-uniqueness':['les4-homogeneous','les4-pivot-proof','les4-recover-column','les4-equivalence'],
};

export const sections = chapters.map(section=>({...section,pages:section.pages.map(page=>({
  ...page,quiz:quizzes[page.id],goal:goals[page.id],guided:guided[page.id]?.id,
  proofContext:guided[page.id]?.context,formula:guided[page.id]?.formula,activities:exercises[page.id],
}))}));
