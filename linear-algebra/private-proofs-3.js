import { words as w, step, selection } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';

const choose = (name,options,correct) => selection(name,String(correct),options.map((label,i)=>({value:String(i),label})));
const line = (he,en,answer,formula,whyHe,whyEn) => ({...step(he,en,answer),worked:{formula,reason:w(whyHe,whyEn)}});

export const pivotProof = {
  id:'les3-pivot-proof', lesson:3, concept:'existsUnique_solution_of_reducedEchelon', readingProof:true,
  title:w('הוכיחו כיצד הפרמטרים קובעים את הפתרון','Prove how the parameters determine a solution'),
  context:w('צריך להוכיח שלכל בחירה של ערכים למשתנים החופשיים יש פתרון יחיד, בתנאי שבכל שורת אפסים גם אגף ימין אפס. קבעו את ערכי המשתנים החופשיים. בשורת ציר אחת נסמן ב-u את המשתנה התלוי, ב-b את אגף ימין וב-h את סכום התרומות של המשתנים החופשיים.','We must prove existence and uniqueness for each choice of free values, assuming every zero row has zero right-hand side. Fix the free values. In a pivot row write u for its dependent variable, b for its right-hand side and h for the sum of its free-variable terms.'),
  formula:'u + h = b',
  steps:[
    line('איזה ערך יש לתת ל-u? כתבו ביטוי באמצעות b ו-h.','Which value must u take? Enter an expression in b and h.',expression('u =','bh',['b-h']),
      'u = b − h','חיבור הנגדי של h לשני האגפים קובע את רכיב הציר.','Adding the inverse of h to both sides determines the pivot coordinate.'),
    line('הציבו את הערך שבניתם. לאיזה ביטוי מצטמצם אגף שמאל?','Substitute the value you constructed. What does the left side simplify to?',expression('u + h =','bh',['b']),
      '(b − h) + h = b','כך מתקיימת כל שורת ציר. בשורות האפסים מתקיים 0 = 0. העמודה שבנינו מקיימת את כל המערכת.','Every pivot row now holds. Each remaining row says 0 = 0. The constructed column satisfies the system.'),
    line('מדוע פתרון נוסף עם אותם ערכים חופשיים חייב להיות אותה עמודה?','Why must a second solution with those free values equal the constructed column?',choose(w('נימוק ליחידות','Uniqueness argument'),[w('יש אותו מספר משוואות ונעלמים','There are equally many equations and unknowns'),w('בכל שורת ציר הסכום h זהה, ולכן גם הערך b−h זהה','In each pivot row h is fixed, so b−h agrees too'),w('לכל מערכת מדורגת יש רק פתרון אחד','Every echelon system has only one solution')],1),
      'u′ = b − h = u','הרכיבים החופשיים שווים לפי ההנחה. הראינו שגם כל רכיבי הציר שווים, ולכן העמודות שוות.','The free coordinates agree by assumption and every pivot coordinate also agrees. Thus the two columns are equal.'),
  ],
};

export const equivalenceProof = {
  id:'les3-equivalence-proof', lesson:3, concept:'solutions_eq_of_rowEquiv_augmented', readingProof:true,
  title:w('הוכיחו ששקילות שורה שומרת על הפתרונות','Prove that row equivalence preserves solutions'),
  context:w('צריך להראות ששתי המטריצות המורחבות מגדירות אותה קבוצת פתרונות. התחילו בהחלפת שורה בה ובכפולה של שורה אחרת. נניח שהעמודה s מקיימת את שתי השורות המקוריות ושאגפי ימין שלהן הם b ו-d, בהתאמה.','We must show that the augmented matrices have equal solution sets. First add a multiple of one row to another. Let s satisfy the two original rows, with right-hand sides b and d respectively.'),
  formula:'Rᵢ → Rᵢ + c·Rⱼ,   i ≠ j',
  steps:[
    line('אחרי ההצבה, למה שווה אגף שמאל בשורה החדשה? כתבו ביטוי ב-b,c,d.','After substitution, what is the new left side? Use b,c,d.',expression(w('האגף החדש','New side'),'bcd',['b+c*d']),
      'b + c·d','חוק הפילוג מאפשר לסכום תחילה את התרומה מכל שורה. זהו גם אגף ימין החדש, כך שכל פתרון מקורי מקיים את השורה החדשה.','Distribute and collect the two row sums. This also gives the new right side, so each original solution satisfies the changed row.'),
    line('איזה סקלר מכפיל את שורה j בפעולה ההפוכה?','Which multiple of row j undoes the operation?',expression(w('הסקלר','Scalar'),'c',['-c']),
      'Rᵢ → Rᵢ + (−c)·Rⱼ','שורה j נשארה קבועה מפני ש-i ≠ j. הפעולה ההפוכה מחזירה את שתי השורות המקוריות, ולכן מתקבלת גם ההכלה ההפוכה.','Row j stayed fixed since i ≠ j. The inverse operation restores the original rows and gives the reverse inclusion.'),
    line('החלפה וכפל בסקלר שונה מאפס משמרים פתרונות גם הם, והפעולות ההפוכות קיימות. כיצד מסיימים עבור שרשרת סופית?','Swapping and nonzero scaling also preserve solutions and are invertible. How do we finish for a finite chain?',choose(w('מעבר לשרשרת','Finite chain'),[w('די להשוות את מספר השורות בקצוות','Compare the row counts at the endpoints'),w('כל המטריצות חייבות להיות זהות','All the matrices must coincide'),w('קבוצות הפתרונות שוות בכל זוג סמוך, ולכן גם בקצוות','Consecutive solution sets agree, hence so do the endpoints')],2),
      'S(M₀) = S(M₁) = ⋯ = S(Mₖ)','בכל צעד משתמשים בפעולה ובהפוכה כדי לקבל שוויון. טרנזיטיביות השוויון נותנת את המבוקש.','At each step the operation and its inverse give equality. Transitivity of equality completes the proof.'),
  ],
};
