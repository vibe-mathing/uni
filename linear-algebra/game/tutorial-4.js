import { words, grid, step, choice } from './workbook-items.js';
import { tutorial, scalar, pair, reduction, general, select } from './tutorial-items.js';

const real = words('כל המקדמים ממשיים.','All entries are real.');
const A = [[1,1,0],[0,1,-1],[1,2,-1]], B = [[2,5,-3],[-1,1,-2],[2,5,-3]], C = [[2,3,0],[-2,1,1],[1,2,1]];
const M = [[1,2,3,1],[4,5,6,2],[7,8,9,3]];
export const tutorial4 = [
  tutorial(4,1,'ישר פתרונות מעל המרוכבים','A line of complex solutions',
    words('מעל ℂ נתונה המערכת ix + 2y + z = 3, x + (1 − 2i)y + z = 5.',
      'Over ℂ solve ix + 2y + z = 3 and x + (1 − 2i)y + z = 5.'),[
    step('קחו z = t. כתבו את x ואת y בצורה x = p + ut, y = q + vt. הזינו את החלק הממשי והמדומה של כל מקדם.',
      'Set z = t. Write x = p + ut and y = q + vt. Give the real and imaginary parts of each coefficient.',
      pair('p',-6,7),pair('u',2,-1),pair('q',5,3),pair('v',-1,-1))]),
  tutorial(4,2,'דירוג מעל ℤ₁₁','Row reduction over ℤ₁₁',words('דרגו את המטריצה המורחבת מעל ℤ₁₁ ומצאו את הפתרון.',
    'Reduce the augmented matrix over ℤ₁₁ and find the solution.'),[
    step('בחרו פעולות שורה עד לצורה הקנונית.','Choose row operations to reach RREF.',
      reduction('[A | b]',[[5,3,3,0],[7,3,7,0],[7,9,0,3]],11)),
    step('הזינו את הפתרון בנציגים מ־0 עד 10.','Enter the solution using representatives 0 through 10.',grid('x',[[7],[1],[2]]))]),
  tutorial(4,3,'אותה מערכת מעל ℝ ומעל ℤ₅','One system over ℝ and ℤ₅',
    words('השוו את קבוצות הפתרונות של המערכת המורחבת בשני השדות.','Compare the solution sets of the augmented system over the two fields.'),[
    step('דרגו מעל ℝ.','Reduce over ℝ.',reduction('[A | b]',M)),
    step('קבעו כמה פתרונות יש, וכתבו איבר כללי בעזרת פרמטר ממשי.',
      'Give the number of solutions and enter a general solution with a real parameter.',
      select('ℝ','infinite',[['one','אחד','One'],['five','חמישה','Five'],['infinite','אינסוף','Infinitely many']]),
      general([[1,0,-1,'-1/3'],[0,1,2,'2/3'],[0,0,0,0]])),
    step('מעל ℤ₅ כתבו את מספר הפתרונות ואת המקדמים כאשר z = t, x = p + ut, y = q + vt. השתמשו בנציגים 0–4.',
      'Over ℤ₅ give the number of solutions and the coefficients for z = t, x = p + ut, y = q + vt. Use representatives 0–4.',
      scalar('|S|',5),grid('x',[[3,1]],['p','u']),grid('y',[[4,3]],['q','v']))],{'[A | b]':M}),
  tutorial(4,4,'הוכחת שקילות בשתי דרכי דירוג','Proving row equivalence by two reductions',real,[
    step('דרגו את A.','Reduce A.',reduction('A',A)),step('דרגו את B.','Reduce B.',reduction('B',B)),
    step('השוו את הצורות הקנוניות. האם A ו־B שקולות שורה?','Compare the two reduced forms. Are A and B row equivalent?',choice('A ∼ B',true))],{A,B}),
  tutorial(4,5,'שלילת שקילות שורה','Disproving row equivalence',real,[
    step('דרגו את C.','Reduce C.',reduction('C',C)),
    step('השוו ל־B. כמה צירים יש בכל מטריצה? האם הן שקולות שורה?',
      'Compare with B. How many pivots does each matrix have? Are they row equivalent?',scalar('rank B',2),scalar('rank C',3),choice('B ∼ C',false))],{B,C}),
];
