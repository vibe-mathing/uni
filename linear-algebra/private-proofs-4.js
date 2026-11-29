import { words as w, grid, selection, step } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';

const reason = (correct,options) => selection(w('נימוק','Reason'),correct,options.map(([value,he,en])=>({value,label:w(he,en)})));
const proofStep = (he,en,answer,formula,whyHe,whyEn) => ({...step(he,en,answer),worked:{formula,reason:w(whyHe,whyEn)}});

export const readPivots = {
  id:'les4-read-pivots', lesson:4, section:'existence', concept:'IsLeading',
  title:w('קריאת מטריצה מדורגת קנונית','Reading a reduced matrix'),
  context:w('מעל ℝ נתונה מטריצת המקדמים R של המערכת Rx = 0. מצאו את עמודות הציר וקראו את המשוואה השנייה.','Over ℝ let R be the displayed coefficient matrix of Rx = 0. Find its pivot columns and read its second equation.'),
  matrices:{R:[[0,1,2,0],[0,0,0,1],[0,0,0,0]]},
  steps:[
    step('כתבו את מספרי העמודות המובילות משמאל לימין, החל מ-1.','List the pivot column numbers from left to right, starting at 1.',grid('J(R)',[[2,4]])),
    step('איזה ערך מוכתב למשתנה הרביעי כאשר אגף ימין בשורה השנייה הוא אפס?','What is the fourth coordinate when the right-hand side of row two is zero?',grid('x₄',[[0]])),
  ],
};

export const gaussianProof = {
  id:'les4-preserve-pivots',lesson:4,section:'existence',concept:'GaussShape.pivot_step',readingProof:true,
  title:w('הוכיחו שהצירים הקודמים נשמרים','Prove that earlier pivots survive'),
  context:w('צריך להוכיח שבצעד הבא של גאוס מתקבלת עמודת ציר חדשה וכל עמודות הציר הקודמות נשמרות. נניח שהציר החדש כבר נורמל ל-1. בשורה אחרת נסמן ב-c את האיבר שיש לאפס וב-b את האיבר באחת מעמודות הציר הקודמות.','Show that one Gaussian step creates a new pivot column and preserves every earlier pivot. The new pivot has been normalized to 1. In another row let c be the entry to clear and b its entry in an earlier pivot column.'),
  formula:'Rᵢ → Rᵢ − c·Rₖ₊₁',
  steps:[
    proofStep('מה מתקבל בעמודת הציר החדשה בשורה i?','What remains in row i of the new pivot column?',expression(w('האיבר החדש','New entry'),'c',['0']),
      'c − c·1 = 0','מוסיפים לשורה כפולה של שורת ציר שהאיבר שלה בעמודה זו הוא 1.','The pivot row has entry 1 in this column, so subtracting c times it clears the entry.'),
    proofStep('שורת הציר החדשה מכילה אפס בעמודת הציר הקודמת. מה יהיה הערך במקום שבו היה b?','The new pivot row is zero in the earlier pivot column. What does its old entry b become?',expression(w('הערך לאחר האיפוס','Value after clearing'),'bc',['b']),
      'b − c·0 = b','בעמודה הקודמת מחסרים אפס. זה נכון גם כשהשורה שמשנים נמצאת מעל הציר החדש.','In the earlier column we subtract zero, including when clearing above the new pivot.'),
    proofStep('מדוע הציר הבא יופיע מימין לכל הצירים שכבר נקבעו?','Why must the next pivot lie strictly to the right of every earlier pivot?',reason('remaining',[
      ['rows','השורות העליונות הן שורות אפסים','The top rows are zero'],
      ['remaining','בשורות הפנויות כל העמודות שנסרקו כבר אפס','All previously scanned columns vanish in the remaining rows'],
      ['field','כל הסקלרים בשדה שונים מאפס','Every scalar in the field is nonzero']]),
      'j₁ < ⋯ < jₖ < jₖ₊₁','מחפשים רק בשורות הפנויות. העמודות שכבר נבדקו נשארו אפס בשורות אלה, ולכן האיבר המוביל הבא נמצא בעמודה מאוחרת יותר.','Only unused rows are searched. All processed columns stay zero there, so the next leading entry must be in a later column.'),
  ],
};

export const uniquenessProof = {
  id:'les4-uniqueness-proof',lesson:4,section:'proof',concept:'IsReducedRowEchelon.eq_of_homSolutions_eq',readingProof:true,
  title:w('בנו את הוכחת היחידות משתי הלמות','Build the uniqueness proof from the two lemmas'),
  context:w('צריך להוכיח ששתי מטריצות מדורגות קנונית מאותו סדר עם אותו מרחב הומוגני שוות. נניח תחילה, לשם סתירה, שעמודה j חופשית ב-A ומובילה ב-B. נבחר את הפתרון היסודי של A עבור j.','Prove that two reduced matrices of the same size with the same homogeneous solution space are equal. First suppose, for a contradiction, that column j is free in A and a pivot in B. Take the basic solution of A for column j.'),
  formula:'v = v⁽ʲ⁾ ∈ S₀(A) = S₀(B)',
  steps:[
    proofStep('לפי הגדרת הפתרון היסודי, מה ערך הרכיב j?','What is coordinate j by the definition of this basic solution?',grid('vⱼ',[[1]]),
      'vⱼ = 1','העמודה החופשית שנבחרה מקבלת 1, וכל שאר הרכיבים החופשיים מקבלים 0.','The chosen free coordinate is 1 and all other free coordinates are 0.'),
    proofStep('כל הרכיבים שאחרי j מתאפסים לפי למה 4.7. מה חייב להיות אותו רכיב לפי למה 4.8 במטריצה B?','Lemma 4.7 makes every later coordinate zero. What does Lemma 4.8 force this coordinate to be in B?',grid('vⱼ',[[0]]),
      'vⱼ = 0','זו סתירה כי 1 שונה מ-0 בשדה. בהחלפת שמות המטריצות נשללת גם האפשרות ההפוכה, ולכן קבוצות עמודות הציר שוות.','This contradicts the field axiom that 1 differs from 0. Interchanging the matrices rules out the reverse difference as well, so their pivot sets agree.'),
    proofStep('כעת k חופשית בשתי המטריצות. בשורה i נסמן a = aᵢₖ ו-b = bᵢₖ. כשמציבים את הפתרון היסודי של A במשוואה של B מקבלים 0 = −a + b. בטאו את b באמצעות a.','Now k is free in both matrices. In row i put a = aᵢₖ and b = bᵢₖ. Substitution of the basic solution of A into the B equation gives 0 = −a + b. Express b in terms of a.',expression('b =','a',['a']),
      'bᵢₖ = aᵢₖ','הרכיב התלוי הוא מינוס המקדם של A, והרכיב החופשי היחיד שאינו אפס הוא 1. מכאן שוויון המקדמים בכל עמודה חופשית ובכל שורה שאינה אפס.','The pivot coordinate is the negative of the A coefficient and the only nonzero free coordinate is 1. Hence all free-column coefficients agree in nonzero rows.'),
    proofStep('כיצד משלימים את ההוכחה לכל האיברים?','How do we finish the comparison for every matrix entry?',reason('unit',[
      ['count','די בכך שלשתי המטריצות אותו מספר עמודות','Having equally many columns suffices'],
      ['unit','עמודות הציר הן אותן עמודות יחידה לפי הסדר, ושורות האפס זהות','Pivot columns are the same ordered unit columns, and the zero rows agree'],
      ['diagonal','בכל מטריצה קנונית האיברים מחוץ לאלכסון אפס','Every off-diagonal entry of a reduced matrix is zero']]),
      'A = B','סדר הצירים קובע באיזו שורה נמצא ה-1 של כל עמודת ציר. כעת יש שוויון בכל עמדה במטריצה.','Pivot order fixes the row of the 1 in each pivot column. We have equality in every position.'),
  ],
};
