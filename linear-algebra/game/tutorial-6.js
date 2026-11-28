import { words, choice, grid, step } from './workbook-items.js';
import { tutorial, select } from './tutorial-items.js';
import { rank } from './general-element.js';
import { number } from './gaussian.js';

function systemExample(uniqueKernel) {
  return {label:'[A | b]',longText:true,check:([input = '']) => {
    const error = (he,en) => ({index:0,code:'value',detail:words(he,en)});
    const rows = input.trim().replace(/\s*\/\s*/g,'/').split(/\s*;\s*|\r?\n/).map(row => row.trim().split(/[\s,|]+/));
    if (rows[0].length < 2 || rows.some(row => row.length !== rows[0].length)) {
      return error('כתבו שורות באותו אורך, כולל אגף ימין בכל שורה.','Give equally long rows, each including its right-hand side.');
    }
    let matrix;
    try { matrix = rows.map(row => row.map(number)); } catch { return {index:0,code:'number'}; }
    const n = matrix[0].length - 1, r = rank(matrix.map(row => row.slice(0,n)));
    if (rank(matrix) === r) return error('במערכת שבחרתם יש פתרון ל־Ax = b.', 'Your system Ax = b is consistent.');
    return (r === n) === uniqueKernel ? null : error('בדקו כמה משתנים חופשיים יש ב־Ax = 0.', 'Check the number of free variables in Ax = 0.');
  }};
}
export const tutorial6 = [
  tutorial(6,1,'כפל שורה בעמודה','Row-by-column multiplication',words('חשבו את AB מעל ℝ.','Calculate AB over ℝ.'),[
    step('הזינו את אברי המכפלה לפי סדר השורות והעמודות.','Enter the entries of the product in row and column order.',grid('AB',[[4,11],[5,4],[-10,-11]]))],
    {A:[[1,5],[-2,3],[3,-7]],B:[[-1,1],[1,2]]}),
  tutorial(6,2,'פתרון פרטי והמערכת ההומוגנית','A particular solution and the associated homogeneous system',
    words('יהיו H = {v | Av = 0} ו־L = {x | Ax = b}. כאשר L אינה ריקה, בחרו v₁ ∈ L.',
      'Let H = {v | Av = 0} and L = {x | Ax = b}. When L is nonempty, choose v₁ ∈ L.'),[
    step('הוכיחו L = v₁ + H בשתי הכלות. אם v ∈ H חשבו A(v₁+v). אם w ∈ L בחרו וקטור ב־H שיש להוסיף ל־v₁ כדי לקבל w.',
      'Prove L = v₁ + H in both directions. For v ∈ H evaluate A(v₁+v). For w ∈ L identify the vector in H that adds to v₁ to give w.',
      select('A(v₁+v)','b',[['b','b'],['0','0'],['2b','2b']]),select('w = v₁ + □','difference',[['sum','w + v₁'],['difference','w − v₁'],['reverse','v₁ − w']])),
    step('בנו מטריצה מורחבת עם מקדמים רציונליים שעבורה Ax = b חסרת פתרון ול־Ax = 0 פתרון יחיד. כתבו כל שורה בשורה נפרדת, כולל אגף ימין.',
      'Build a rational augmented matrix with inconsistent Ax = b and a unique homogeneous solution. Enter one row per line, including its right-hand side.',systemExample(true)),
    step('בנו דוגמה נוספת שבה Ax = b חסרת פתרון ול־Ax = 0 אינסוף פתרונות מעל ℝ.',
      'Build another inconsistent system whose homogeneous system has infinitely many real solutions.',systemExample(false)),
    step('אם A ריבועית ו־Ax = b חסרת פתרון מעל ℚ, ℝ או ℂ, מה נובע על A ועל H? נמקו באמצעות צירים ומשתנים חופשיים.',
      'If A is square and Ax = b is inconsistent over ℚ, ℝ or ℂ, what follows about A and H? Justify using pivots and free variables.',
      choice(words('A הפיכה','A is invertible'),false),
      select(words('מספר הפתרונות ב־H','Number of solutions in H'),'infinite',[['one','אחד','One'],['zero','אפס','Zero'],['infinite','אינסוף','Infinitely many']]),
      select(words('נימוק','Reason'),'free',[['pivot','בכל עמודה ציר','Every column is a pivot column'],['free','חסר ציר ולכן כפל של פתרון יסודי בסקלר נותן אינסוף פתרונות','A missing pivot gives a basic solution with infinitely many scalar multiples']]))]),
  tutorial(6,3,'חמש עמודות של מכפלה','Five columns of a product',
    words('נתון Av = b, Aw = 0. העמודות של B הן v, w, v+w, v−w, w−v, בסדר הזה.',
      'Suppose Av = b and Aw = 0. In order, the columns of B are v, w, v+w, v−w and w−v.'),[
    step('בטאו כל עמודה של AB כמכפלה של b בסקלר. כתבו את המקדמים התקפים לכל b.',
      'Write each column of AB as a scalar multiple of b. Enter the coefficients valid for every b.',
      grid('AB',[[1,0,1,1,-1]],['C₁','C₂','C₃','C₄','C₅']))]),
];
