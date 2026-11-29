import { words, grid, step } from './workbook-items.js';
import { tutorial, general, select, scalar } from './tutorial-items.js';
import { rootTable, turns } from './complex-sheet.js';
import { expression } from './field-sheets.js';

const ex = (n,he,en,context,steps) => tutorial(2,n,he,en,context,steps);
const angle = (label,value) => rootTable(label,[[value]],['θ / π'],turns);
const geometry = (label,answer) => select(label,answer,[
  ['parallel','ישרים מקבילים שונים','Distinct parallel lines'],['point','ישרים הנחתכים בנקודה אחת','Intersecting at one point'],
  ['same','ישרים מתלכדים','Coincident lines']]);
export const tutorial2 = [
  ex(1,'הצגה קוטבית ברביע הראשון','Polar form in the first quadrant',words('כתבו 1 + √3·i בצורה r·exp(iθ).','Write 1 + √3·i as r·exp(iθ).'),[
    step('מצאו את הרדיוס החיובי ואת הזווית בכפולות של π.','Give the positive radius and the angle as a multiple of π.',scalar('r',2),angle('θ','1/3'))]),
  ex(2,'הצגה קוטבית ברביע השלישי','Polar form in the third quadrant',words('כתבו z = −3 − 4i בצורה קוטבית.','Write z = −3 − 4i in polar form.'),[
    step('מצאו r ואת שני היחסים שקובעים את הזווית. בחרו נציג של θ בתחום [0,2π).',
      'Give r and the two ratios determining the angle. Select its representative in [0,2π).',
      scalar('r',5),grid('θ',[['-3/5','-4/5']],['cos θ','sin θ']),
      select('θ','third',[['first','arctan(4/3)'],['third','π + arctan(4/3)'],['second','π − arctan(4/3)'],['fourth','2π − arctan(4/3)']]))]),
  ex(3,'חזקה מסדר 2024','A power of order 2024',words('חשבו (1 + √3·i)²⁰²⁴ בעזרת דה־מואבר.','Evaluate (1 + √3·i)²⁰²⁴ using de Moivre’s formula.'),[
    step('כתבו את הרדיוס בצורה 2ᵐ ואת הזווית בכפולות של π. כתבו את התוצאה גם בצורה 2²⁰²⁴(u + v√3·i).',
      'Give the exponent in the radius 2ᵐ and the argument as a multiple of π. Also give u and v in the Cartesian form 2²⁰²⁴(u + v√3·i).',
      scalar('m',2024),angle('θ','2/3'),grid('u, v',[['-1/2','1/2']],['u','v']))]),
  ex(4,'חמשת השורשים של 3 + 4i','The five fifth roots of 3 + 4i',
    words('פתרו z⁵ = 3 + 4i. נסמן ב־α את הזווית של 3 + 4i ברביע הראשון.', 'Solve z⁵ = 3 + 4i. Let α be the first-quadrant argument of 3 + 4i.'),[
    step('מצאו את α באמצעות השיפוע ואת הרדיוס המשותף r באמצעות r⁵.','Find α via its tangent and give r⁵ for the common root radius.',
      scalar('tan α','4/3'),scalar('r⁵',5)),
    step('כתבו את הזוויות בצורה θ = α/5 + cπ. הזינו את חמשת ערכי c, בכל סדר.','Write the arguments as θ = α/5 + cπ. Enter all five values of c in any order.',
      rootTable('c',[[0],['2/5'],['4/5'],['6/5'],['8/5']],['c'],turns))]),
  ex(5,'שורשי היחידה מסדר שש','Sixth roots of unity',words('מצאו את כל הפתרונות של z⁶ = 1.','Find all solutions of z⁶ = 1.'),[
    step('מצאו את הרדיוס ואת כל שש הזוויות בכפולות של π, בכל סדר.','Give the radius and all six arguments in multiples of π, in any order.',
      scalar('r',1),rootTable('θ',[[0],['1/3'],['2/3'],[1],['4/3'],['5/3']],['θ / π'],turns)),
    step('כתבו את שש הנקודות גם בצורה z = u + v√3·i.','Write the same six points in Cartesian form z = u + v√3·i.',
      rootTable('z',[[1,0],['1/2','1/2'],['-1/2','1/2'],[-1,0],['-1/2','-1/2'],['1/2','-1/2']],['u','v']))]),
  ex(6,'מכפלת כל שורשי היחידה','The product of all roots of unity',
    words('לכל n ≥ 1, הוכיחו שמכפלת כל שורשי היחידה מסדר n היא (−1)ⁿ⁻¹.', 'For every n ≥ 1 prove that the product of all nth roots of unity is (−1)ⁿ⁻¹.'),[
    step('חברו את הזוויות 2πk/n לכל k מ־0 עד n−1. מה סכום ה־k, ומה מקדם π בזווית הכוללת? השתמשו ב־exp(iπ) = −1 ובדקו את שתי הזוגיויות.',
      'Sum the arguments 2πk/n for k from 0 to n−1. Give the sum of k and the coefficient of π in the total angle. Use exp(iπ) = −1 and evaluate both parities.',
      expression('Σ k','n',['n(n-1)/2']),expression('Σ θₖ / π','n',['n-1']),
      scalar(words('המכפלה עבור n זוגי','Product for even n'),-1),scalar(words('המכפלה עבור n אי־זוגי','Product for odd n'),1))]),
  ex(7,'שלוש מערכות ושני ישרים','Three systems of two lines',
    words('בכל סעיף פתרו את המערכת מעל ℝ וקבעו את המצב הגאומטרי של שני הישרים.', 'In each part solve the real system and describe the geometry of the two lines.'),[
    step('א. עבור x + y = 5, 2x − y = 1 הזינו את הפתרון וקבעו מה מתרחש במישור.',
      'A. Solve x + y = 5, 2x − y = 1 and describe the lines.',grid('(x,y)',[[2,3]],['x','y']),geometry('A','point')),
    step('ב. עבור x + 2y = 4, 2x + 4y = 5 השוו את אגפי ימין לאחר הכפלת המשוואה הראשונה ב־2. כמה פתרונות יש?',
      'B. For x + 2y = 4, 2x + 4y = 5 compare the right-hand sides after doubling the first equation. How many solutions are there?',
      grid('2x + 4y',[[8,5]],['2·R₁','R₂']),scalar('|S|',0),geometry('B','parallel')),
    step('ג. עבור x − y = 4, 2x − 2y = 8 כתבו איבר כללי של קבוצת הפתרונות ותארו את הישרים.',
      'C. For x − y = 4, 2x − 2y = 8 give the general solution and describe the lines.',
      general([[1,-1,4]],'(x,y)'),geometry('C','same'))]),
];
