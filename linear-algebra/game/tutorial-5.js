import { words, step, grid, choice } from './workbook-items.js';
import { tutorial, scalar, pair, general, reduction, select } from './tutorial-items.js';
import { rootTable, turns } from './complex-sheet.js';
import { expression } from './field-sheets.js';

const complex = words('עובדים מעל ℂ. בכל שורת תשובה כתבו חלק ממשי וחלק מדומה. אפשר להזין את השורשים בכל סדר.',
  'Work over ℂ. Enter real and imaginary parts in each row. Roots may be entered in any order.');
const real = words('עובדים מעל ℝ.','Work over ℝ.');
const roots = (label,points) => rootTable(label,points,['Re','Im']);
const angles = (label,list) => rootTable(label,list.map(v => [v]),['θ / π'],turns);
const solve = (label,points) => step('מצאו את כל הפתרונות של המשוואה.','Find all solutions of the equation.',roots(label,points));
const f = (n,he,en,context,steps,matrices) => tutorial(5,n,he,en,context,steps,matrices);
const compareA = [[1,2,3],[2,3,5]];
const count = label => select(label,'none',[['one','פתרון יחיד','One solution'],['none','אין פתרון','No solution'],['infinite','אינסוף פתרונות','Infinitely many solutions']]);
export const tutorial5 = [
  f(1,'שלוש משוואות ריבועיות ב־ℂ','Three quadratics over ℂ',complex,[
    solve('z² + 9 = 0',[[0,3],[0,-3]]),solve('z² − 4z + 5 = 0',[[2,1],[2,-1]]),
    solve('z² − 6z + 13 = 0',[[3,2],[3,-2]])]),
  f(2,'חילוק בעזרת הצמוד','Division using a conjugate',complex,[
    step('חשבו את שתי המנות.','Compute both quotients.',pair('5 / (2 + i)',2,-1),pair('(1 + i) / (1 − 3i)','-1/5','2/5'))]),
  f(3,'משוואות עם הצמוד ומקדמים מרוכבים','Equations with conjugates and complex coefficients',complex,[
    solve('2z − 6i = conj(z) − 1',[[-1,2]]),solve('z·conj(z) − 5conj(z) = 10i',[[1,2],[4,2]]),
    solve('(1 + i)z² + 2z + 1 − i = 0',[[-1,0],[0,1]])]),
  f(4,'מערכת בשני נעלמים מרוכבים','A system in two complex unknowns',
    words('פתרו את 3z + iw = 5 − 4i, 5iz − 2w = 5 + 8i.','Solve 3z + iw = 5 − 4i and 5iz − 2w = 5 + 8i.'),[
    step('מצאו את הערכים של z ושל w המקיימים את שתי המשוואות.','Find z and w satisfying both equations.',pair('z',2,-3),pair('w',5,1))]),
  f(5,'שורשים ריבועיים מרוכבים','Complex square roots',complex,[
    solve('z² = 5 − 12i',[[3,-2],[-3,2]]),solve('z² = 8 + 6i',[[3,1],[-3,-1]])]),
  f(6,'משוואות ריבועיות עם מקדמים מרוכבים','Quadratics with complex coefficients',complex,[
    solve('(1 − i)z² − 2z + 1 + i = 0',[[1,0],[0,1]]),
    solve('(−2 + i)z² − (6 + 12i)z + 10 − 25i = 0',[[-2,-1],[2,-5]])]),
  f(7,'חזקות ושורשים בהצגה קוטבית','Powers and roots in polar form',words('הזוויות נמדדות ברדיאנים.','Angles are measured in radians.'),[
    step('חשבו את החזקות בהצגה קרטזית.','Evaluate the powers in Cartesian form.',
      pair('((√2 + √2 i)/2)¹⁰⁰',-1,0),pair('((1 + i)/2)¹⁰',0,'1/32')),
    step('לכל אחד משלושת שורשי ‎−8 מסדר 3 יש אותו רדיוס. כתבו אותו ואת שלוש הזוויות כמקדמים של π.',
      'Give the common radius and all three arguments of the cube roots of −8 as multiples of π.',
      scalar('r',2),angles('z³ = −8',['1/3','1','5/3'])),
    step('כתבו את הרדיוס ואת כל הזוויות של השורשים מסדר 5 של 1.','Give the radius and all arguments of the fifth roots of unity.',
      scalar('r',1),angles('z⁵ = 1',['0','2/5','4/5','6/5','8/5']))]),
  f(8,'הוכחת זהות המקבילית במרוכבים','Proving the complex parallelogram identity',
    words('הוכיחו |z+w|² + |z−w|² = 2(|z|² + |w|²). סמנו a = |z|², b = |w|², c = Re(z·conj(w)).',
      'Prove |z+w|² + |z−w|² = 2(|z|² + |w|²). Write a = |z|², b = |w|² and c = Re(z·conj(w)).'),[
    step('כתבו כל ריבוע כמכפלה בצמוד, פתחו סוגריים וחברו. השתמשו ב־a,b,c.',
      'Write each squared modulus as a product with its conjugate, expand and add. Use a,b,c.',
      expression('|z+w|²','abc',['a+b+2c']),expression('|z−w|²','abc',['a+b-2c']),
      expression('|z+w|² + |z−w|²','abc',['2a+2b']))]),
  f(9,'שלושה שורשים סביב נקודה מוזזת','Three roots about a shifted centre',
    words('פתרו את (z − 1)³ = −3. כתבו כל פתרון בצורה z = c + r·exp(iθ), עם r חיובי.',
      'Solve (z − 1)³ = −3. Write each solution as z = c + r·exp(iθ) with positive r.'),[
    step('מצאו את המרכז, את r³, ואת שלוש הזוויות כמקדמים של π.','Give the centre, r³ and all three arguments as multiples of π.',
      pair('c',1,0),scalar('r³',3),angles('θ',['1/3','1','5/3']))]),
  f(10,'נוסחת הזווית המשולשת','The triple-angle formula',
    words('הוכיחו sin(3θ) = 3sin θ − 4sin³ θ בעזרת דה־מואבר. סמנו c = cos θ ו־s = sin θ.',
      'Use de Moivre’s formula to prove sin(3θ) = 3sin θ − 4sin³ θ. Write c = cos θ and s = sin θ.'),[
    step('פתחו את החזקה והזינו את החלק המדומה. אחר כך הציבו c² = 1 − s² כדי לקבל פולינום ב־s.',
      'Expand the cube and enter its imaginary part. Then substitute c² = 1 − s² to obtain a polynomial in s.',
      expression('Im((c + is)³)','cs',['3c²s-s³']),expression('sin(3θ)','s',['3s-4s³']))]),
  f(11,'שחזור מטריצה מתוך מרחב הפתרונות','Recovering a reduced matrix from its kernel',
    words('פתרונות Ax = 0 הם בדיוק (−3s,s,0) עבור s ממשי. ל־A שלוש עמודות.',
      'The solutions of Ax = 0 are exactly (−3s,s,0) for real s. A has three columns.'),[
    step('הזינו את כל השורות שאינן אפס בצורה המדורגת הקנונית. שורות האפס, אם דרושות, מתווספות בתחתית.',
      'Enter the nonzero rows of the reduced row echelon form. Any further zero rows go below.',
      grid('R',[[1,3,0],[0,0,1]]))]),
  f(12,'פרמטר הקובע את הגרעין','A parameter determining the kernel',words('לאילו ערכי a מתקיים ker A = {(−3s,s,0) | s ∈ ℝ}?',
    'For which real a is ker A exactly {(−3s,s,0) | s ∈ ℝ}?'),[
    step('הציבו את וקטור הכיוון בשורה השנייה ומצאו את a.','Substitute the direction vector into row two and find a.',scalar('a',3)),
    step('בדקו גם את הכיוון ההפוך. דרגו את A בערך שמצאתם.','Verify sufficiency by reducing A at the value you found.',
      reduction('A',[[1,3,1],[3,9,1],[3,9,1]]))],{A:[[1,3,1],['a',9,1],[3,'3a',1]]}),
  f(13,'השוואת קבוצות הפתרונות','Comparing solution sets',real,[
    {...step('השוו את שתי המערכות ההומוגניות. כתבו את הפתרון המשותף וקבעו אם קבוצות הפתרונות שוות.',
      'Compare the homogeneous systems. Give the common solution and decide whether their solution sets agree.',
      grid('x',[[0],[0]]),choice('S(A) = S(B)',true)),matrices:{A:[[4,6],[5,7]],B:[[1,2],[3,4]]}},
    {...step('כעת אלו מטריצות מורחבות. כתבו את הפתרון של הראשונה, סווגו את השנייה והשוו.',
      'These matrices are augmented. Solve the first, classify the second and compare.',
      grid('x₁, x₂',[[1,1]]),count('B'),choice('S(A) = S(B)',false)),matrices:{'[A | b]':compareA,'[B | c]':[[3,5,7],[9,15,0]]}},
    {...step('פתרו את המערכת השנייה והשוו שוב לראשונה.','Solve the second system and compare with the first again.',
      grid('x₁, x₂',[[3,'-1/3']]),choice('S(A) = S(B)',false)),matrices:{'[A | b]':compareA,'[B | c]':[[3,6,7],[8,12,20]]}}]),
  f(14,'הפיכת מערכת כפלית למערכת לינארית','Linearising a multiplicative system',
    words('מעל ℝ נתון xy²z³ = 2, x⁴y⁵z⁶ = 1/4, x⁶y⁸z⁹ = 8. מצאו את כל הפתרונות.',
      'Over ℝ solve xy²z³ = 2, x⁴y⁵z⁶ = 1/4 and x⁶y⁸z⁹ = 8.'),[
    step('הסיקו את סימני y, z ואז x מן המשוואות. האם שלושתם חייבים להיות חיוביים?',
      'Deduce the signs of y, z and then x from the equations. Must all three be positive?',choice('x, y, z > 0',true)),
    step('הציבו u = log₂ x, v = log₂ y, w = log₂ z. פתרו את המערכת וחזרו ל־x,y,z.',
      'Set u = log₂ x, v = log₂ y, w = log₂ z. Solve and convert back to x,y,z.',
      grid('(u,v,w)',[[-8,12,-5]]),grid('(x,y,z)',[['1/256',4096,'1/32']]))]),
  f(15,'מערכת עם שני פרמטרים','A system with two parameters',
    words('מעל ℝ נתון x + ay + z = 1, ax + a²y + z = 2 + a, ax + 3ay + z = 2 − t. סווגו את כל הזוגות (a,t) ומצאו את הפתרונות.',
      'Over ℝ solve x + ay + z = 1, ax + a²y + z = 2 + a and ax + 3ay + z = 2 − t. Classify all pairs (a,t) and give their solutions.'),[
    step('מצאו את שלושת ערכי a שבהם אין פתרון יחיד. עבור יתר הערכים השלימו את המונים לפי המכנים הנתונים.',
      'Give the three exceptional values of a. For all other values complete the numerators using the displayed denominators.',
      rootTable('a',[[0],[1],[3]],['a']),expression('x = □ / ((a−3)(a−1))','at',['-a*t-a+t-3']),
      expression('y = □ / (a(a−3))','at',['a+t']),expression('z = □ / (a−1)','at',['-2'])),
    step('כאשר a = 1 סווגו את המערכת לכל t. עבור a = 0 ועבור a = 3 מצאו את ערך t היחיד שעבורו המערכת עקבית. סווגו את כל הערכים הנותרים של t במקרים אלה.',
      'Classify a = 1 for every t. For a = 0 and a = 3 find the only consistent t in each case. Classify the remaining t in those two cases.',
      count('a = 1'),scalar('t (a = 0)',0),scalar('t (a = 3)',-3),count(words('יתר הערכים','Remaining values'))),
    step('בשני המקרים העקביים המיוחדים כתבו את קבוצת הפתרונות המלאה בעזרת פרמטר חופשי.',
      'For each consistent exceptional case, give the entire solution set using a free parameter.',
      general([[1,0,0,-1],[0,0,1,2]],'(a,t) = (0,0)'),general([[1,3,0,2],[0,0,1,-1]],'(a,t) = (3,−3)'))]),
];
