import { words as w, grid, selection, step } from './game/workbook-items.js';
import { lesson5Matrices } from './lesson-5.js';
import { reduced } from './game/gaussian.js';
import { expression } from './game/field-sheets.js';

const pick = (correct, options) => selection(w('השלימו את הטיעון','Complete the argument'), correct,
  options.map(([value, he, en]) => ({value, label:w(he, en)})));
const proofStep = (he, en, answer, formula, whyHe, whyEn) => ({
  ...step(he, en, answer), worked:{formula, reason:w(whyHe, whyEn)},
});

export const rowActionProof = {
  id:'les5-row-action-proof', lesson:5, section:'elementary', concept:'row_mul_eq_sum', readingProof:true,
  title:w('הוכיחו את מקרה הוספת כפולה של שורה','Prove the row-addition case'),
  context:w('צריך להוכיח שכפל משמאל ב-E מבצע את הפעולה Rᵢ → Rᵢ + c·Rₖ, כאשר i ו-k שונים. נבנה את E על ידי ביצוע הפעולה על מטריצת היחידה.',
    'Prove that left multiplication by E performs Rᵢ → Rᵢ + c·Rₖ for distinct i and k. Form E by applying this operation to the identity.'),
  formula:'E = f(Iₘ)',
  steps:[
    proofStep('אילו מקדמים יש בשורה i של E בעמודות i ו-k, לפי סדר זה? כתבו את שניהם באמצעות c במידת הצורך.',
      'Give the coefficients in row i of E, in columns i and k respectively. Use c where needed.',
      expression('E','c',['1','c'],['(i,i)','(i,k)']),'Eᵢᵢ = 1,  Eᵢₖ = c',
      'במטריצת היחידה המקדם באלכסון הוא 1. הוספת c פעמים שורה k מוסיפה c במקום (i,k). שאר המקדמים בשורה אפס.',
      'The diagonal coefficient is 1. Adding c times row k adds c in position (i,k). All other coefficients of the row are zero.'),
    proofStep('בעמודה j של A נסמן ב-a את הרכיב בשורה i וב-b את הרכיב בשורה k. מהו הרכיב במקום (i,j) של EA?',
      'In column j of A, let a be the entry in row i and b the entry in row k. What is entry (i,j) of EA?',
      expression('(EA)ᵢⱼ','abc',['a+c*b']),'(EA)ᵢⱼ = a + c·b',
      'זהו בדיוק הרכיב שמתקבל מפעולת השורה. החישוב נכון לכל j. כל שורה אחרת של E היא שורת יחידה ולכן מעתיקה את השורה המתאימה של A.',
      'This is precisely the entry produced by the operation, for every j. Every other row of E is a unit row and copies the corresponding row of A.'),
  ],
};

export const criteriaProof = {
  id:'les5-invertibility-proof', lesson:5, section:'criteria', concept:'isInvertible_tfae', readingProof:true,
  title:w('הוכיחו את ארבעת התנאים השקולים להפיכות','Prove the four equivalent invertibility criteria'),
  context:w('צריך להוכיח שכל תנאי גורר את הבא אחריו, ושהתנאי הרביעי גורר את הראשון. נתחיל בפעולות שמעבירות את A למטריצת היחידה. נסמן את המטריצות האלמנטריות שלהן לפי סדר הביצוע.',
    'Prove the cycle of implications from (1) to (2), to (3), to (4), and back to (1). Start with operations reducing A to the identity. Number their elementary matrices in chronological order.'),
  formula:'Eₖ ⋯ E₁ A = Iₙ',
  steps:[
    proofStep('איזו מכפלה שווה ל-A לאחר ביטול פעולות השורה?','Which product equals A after undoing the operations?',
      pick('undo',[['repeat','Eₖ ⋯ E₁','Eₖ ⋯ E₁'],['undo','E₁⁻¹ ⋯ Eₖ⁻¹','E₁⁻¹ ⋯ Eₖ⁻¹'],['same','Eₖ⁻¹ ⋯ E₁⁻¹','Eₖ⁻¹ ⋯ E₁⁻¹']]),
      'A = E₁⁻¹ ⋯ Eₖ⁻¹','כופלים משמאל בהופכית של המכפלה. כל גורם במכפלה שהתקבלה אלמנטרי.',
      'Multiply on the left by the inverse product. Each inverse factor is elementary.'),
    proofStep('מדוע הפירוק שהתקבל מוכיח הפיכות?','Why does this factorization imply invertibility?',
      pick('product',[['square','כל מטריצה ריבועית הפיכה','Every square matrix is invertible'],['product','כל גורם אלמנטרי הפיך ומכפלת הפיכות הפיכה','Each elementary factor is invertible and so is their product'],['commute','המטריצות האלמנטריות מתחלפות בכפל','Elementary matrices commute']]),
      'A⁻¹ = Eₖ ⋯ E₁','מכפלת הפעולות שהעבירה את A למטריצת היחידה היא ההופכית שלה. הפעלתן על מטריצת היחידה נותנת אותה מכפלה.',
      'The product that reduced A to the identity is its inverse. Applying those operations to the identity gives that same product.'),
    proofStep('כעת A הפיכה ונתון Ax = 0. באיזו פעולה מבודדים את x?','Now A is invertible and Ax = 0. How can we isolate x?',
      pick('left',[['right','כופלים את שני האגפים מימין ב-A⁻¹','Multiply both sides on the right by A⁻¹'],['left','כופלים את שני האגפים משמאל ב-A⁻¹','Multiply both sides on the left by A⁻¹']]),
      'x = A⁻¹(Ax) = A⁻¹0 = 0','כל פתרון של המערכת ההומוגנית הוא אפס, ועמודת האפס אכן פותרת אותה.',
      'Every solution of the homogeneous system is zero, and the zero column is indeed a solution.'),
    proofStep('לבסוף נניח שפתרון האפס יחיד. אילו הייתה עמודה חופשית j בצורה הקנונית, מה היה ערכו של רכיב j בפתרון היסודי שלה?',
      'Finally assume the zero solution is unique. If column j of the reduced form were free, what would coordinate j of its basic solution be?',
      grid('vⱼ =',[[1]]),'vⱼ = 1','לצורה הקנונית ול-A אותם פתרונות הומוגניים. קיבלנו פתרון שונה מאפס, בסתירה להנחה. לכן כל העמודות מובילות, ובמטריצה ריבועית מדורגת קנונית הן בדיוק עמודות מטריצת היחידה לפי הסדר.',
      'The reduced form and A have the same homogeneous solutions. This would be a nonzero solution, a contradiction. Hence every column is a pivot column. In a square reduced matrix these are precisely the identity columns in order.'),
  ],
};

export const oneSidedProof = {
  id:'les5-one-sided-proof', lesson:5, section:'one-sided', concept:'theorem/mul_eq_one_symm', readingProof:true,
  title:w('הוכיחו שגם המכפלה בסדר ההפוך היא מטריצת היחידה','Prove that the reverse product is the identity'),
  context:w('נתונות שתי מטריצות ריבועיות מסדר n המקיימות AB = Iₙ. צריך להוכיח BA = Iₙ. נבחר עמודה x המקיימת Bx = 0.',
    'Let A and B be square of order n with AB = Iₙ. Prove BA = Iₙ. Choose a column x satisfying Bx = 0.'),
  formula:'x = Iₙx = (AB)x',
  steps:[
    proofStep('איזה שוויון משלים את הטיעון לכל עמודה כזאת?','Which equality completes the argument for every such column?',
      pick('associate',[['swap','(AB)x = (BA)x','(AB)x = (BA)x'],['associate','(AB)x = A(Bx) = 0','(AB)x = A(Bx) = 0']]),
      'S₀(B) = {0}','חוק הקיבוץ נותן x = A(Bx) = A0 = 0. מכאן שפתרון האפס יחיד.',
      'Associativity gives x = A(Bx) = A0 = 0. Thus zero is the only solution.'),
    proofStep('איזו מסקנה ממשפט 5.15 מותר להסיק כעת?','Which consequence of Theorem 5.15 applies now?',
      pick('invertible',[['identity','B היא בהכרח מטריצת היחידה','B must itself be the identity'],['invertible','B ריבועית ולמערכת ההומוגנית שלה יש רק פתרון האפס, ולכן B הפיכה','B is square with only the trivial homogeneous solution, so B is invertible']]),
      'B⁻¹B = BB⁻¹ = Iₙ','רק כעת הוכחנו שקיימת הופכית דו-צדדית ל-B, ואפשר להשתמש בה.',
      'We have now established that a two-sided inverse of B exists and can use it.'),
    proofStep('כיצד משתמשים ב-AB = Iₙ כדי לזהות את A?','How does AB = Iₙ identify A?',
      pick('cancel-right',[['cancel-left','כופלים משמאל ב-B⁻¹ ומחליפים את סדר הגורמים','Multiply on the left by B⁻¹ and commute the factors'],['cancel-right','כופלים מימין ב-B⁻¹ ומשתמשים בקיבוץ','Multiply on the right by B⁻¹ and use associativity']]),
      'A = (AB)B⁻¹ = B⁻¹','לכן BA = BB⁻¹ = Iₙ, כנדרש. שני השוויונות יחד מראים ש-B היא ההופכית של A.',
      'Consequently BA = BB⁻¹ = Iₙ, as required. The two identities together show that B is the inverse of A.'),
  ],
};

const {A:factorA, B:factorB, AB, BA} = lesson5Matrices['Les5.A'];
const {A:singular} = lesson5Matrices['Les5.A₃'];
const real = w('כל המטריצות בתרגיל מעל ℝ.','All matrices in this exercise are over ℝ.');

export const lecture5Exercises = [
  {
    id:'les5-product-order', lesson:5, section:'products', concept:'Les5.A', context:real,
    title:w('כפל בשני הסדרים','Multiplying in both orders'), matrices:{A:factorA,B:factorB},
    steps:[
      step('קבעו את מספר השורות ואת מספר העמודות של כל מכפלה, בסדר הזה.','Give the number of rows and then columns of each product.',grid('AB',[[2,2]]),grid('BA',[[3,3]])),
      step('הזינו את שתי המכפלות. חשבו כל איבר באמצעות השורה והעמודה המתאימות.','Enter both products, taking each entry from the corresponding row and column.',grid('AB',AB),grid('BA',BA)),
    ],
  },{
    id:'les5-compose-rows', lesson:5, section:'elementary', concept:'RowOp.apply_eq_mul', context:real,
    title:w('ייצגו שתי פעולות שורה במכפלה אחת','Represent two row operations by one product'),
    steps:[
      step('הפעולה הראשונה מחליפה את שתי השורות. השנייה מוסיפה לשורה השנייה פי שלושה מהראשונה. בנו את המטריצות האלמנטריות מסדר שתיים.',
        'First swap the two rows. Then add three times row one to row two. Form the elementary matrices of order two.',grid('E₁',[[0,1],[1,0]]),grid('E₂',[[1,0],[3,1]])),
      step('מצאו את המטריצה P שכפל משמאל בה מבצע את שתי הפעולות בסדר הנתון על כל מטריצה בעלת שתי שורות.',
        'Find the matrix P whose left multiplication applies the two operations in the given order to any matrix with two rows.',grid('P',[[0,1],[1,3]])),
    ],
  },{
    id:'les5-singular-reduction', lesson:5, section:'algorithm', concept:'Les5.A₃', context:real,
    title:w('הכריעו באמצעות דירוג אם קיימת הופכית','Decide by reduction whether an inverse exists'), matrices:{A:singular},
    steps:[
      step('דרגו את החלק השמאלי לצורה מדורגת קנונית. בצעו כל פעולה על השורה המורחבת כולה.',
        'Reduce the left block to reduced row echelon form. Apply each operation to the entire augmented row.',
        {label:'[A | I₃]',reduction:{matrix:singular.map((row,i)=>[...row,...row.map((_,j)=>Number(i===j))]),
          acceptMatrix:matrix=>reduced(matrix.map(row=>row.slice(0,3)))},
          example:[[1,0,1,1,-2,0],[0,1,1,0,1,0],[0,0,0,-1,-1,1]]}),
      step('מה מראה החלק השמאלי על הפיכות המטריצה?','What does the left block imply about invertibility?',
        {label:w('A הפיכה','A is invertible'),choice:false}),
    ],
  },
];
