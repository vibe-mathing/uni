import { ex, grid, step, words, selection, choice } from './workbook-items.js';
import { planeSystem } from './gaussian.js';

const option = (value, he, en) => ({value, label:en ? words(he,en) : he});
const M = [[5,3,0],[2,1,0],[0,0,1]];
const P = [[0,0,1],[0,1,0],[1,0,0]];
const C = [[0,1,1],[1,0,1],[0,0,1]];
const identity = [[1,0,0],[0,1,0],[0,0,1]];
const augmented = M.map((row,i) => [...row,...identity[i]]);
const equations = planeSystem.equations.join(', ');

export const quiz2Practice = [
  {
    ...ex('quiz2-1b',3,'1ב',[
      step('הציבו x₄ = 0 ו־x₅ = 1 במערכת. הזינו את חמש הקואורדינטות של וקטור הפתרון.',
        'Set x₄ = 0 and x₅ = 1 in the system. Enter the five coordinates of the solution vector.',
        grid('x',[[5],[7],[-2],[0],[1]],undefined,['x₁','x₂','x₃','x₄','x₅'])),
    ],{},words('נתונה המערכת מעל ℝ מסעיף א׳. ' + equations, 'Use the system over ℝ from part (a). ' + equations)),
    concept:'Les3.B₁_system', section:'solution-set',
  },
  {
    ...ex('quiz2-2',5,'2',[
      step('מצאו את ההופכית של M. התחילו במטריצה המורחבת [M | I₃] ובצעו פעולות שורה עד שתתקבל I₃ בחלק השמאלי.',
        'Find the inverse of M. Apply row operations to [M | I₃] until its left block is I₃.',
        {label:'[M | I₃]',reduction:{matrix:augmented}}),
      step('P מחליפה את השורה הראשונה והשלישית בכפל משמאל. חשבו איזו מטריצה מתקבלת משתי החלפות, וקבעו מהי ההופכית.',
        'Left multiplication by P swaps rows 1 and 3. Identify the result of swapping twice and the inverse of P.',
        selection('P²','identity',[option('p','P'),option('identity','I₃'),option('zero','0')]),
        selection('P⁻¹','p',[option('neg','−P'),option('p','P'),option('identity','I₃')])),
      step('בודדו את X במשוואה MXP = C. באיזה סדר צריך לכפול בהופכיות?',
        'Isolate X in MXP = C. In which order must the inverses be applied?',
        selection('X','correct',[option('reverse','P⁻¹CM⁻¹'), option('correct','M⁻¹CP⁻¹'), option('right','CM⁻¹P⁻¹')])),
      step('חשבו את המכפלה הראשונה בעזרת ההופכית שקיבלתם בדירוג, ואז השלימו את X.',
        'Use the inverse from your reduction to compute the first product, then complete X.',
        grid('M⁻¹C',[[3,-1,2],[-5,2,-3],[0,0,1]]), grid('X',[[2,-1,3],[-3,2,-5],[1,0,0]])),
    ],{M,P,C},words('מעל ℝ נתונה המשוואה MXP = C. מצאו את המטריצה X ונמקו את שלבי הפתרון.',
      'Over ℝ, the matrices satisfy MXP = C. Find X and justify the steps.')),
    concept:'hcat', section:'algorithm',
  },
  {
    ...ex('quiz2-3a',3,'3א',[
      step('השלימו את ההגדרה של שקילות שורה. באילו פעולות מותר לעבור ממטריצה אחת לבאה אחריה?',
        'Complete the definition of row equivalence. Which steps may connect consecutive matrices?',
        selection(words('A שקולת שורה ל־B כאשר','A is row equivalent to B when'),'chain',[
          option('size','לשתיהן אותו מספר שורות','They have the same number of rows'),
          option('chain','אפשר לקבל את B מ־A בסדרה סופית של פעולות שורה אלמנטריות','A finite sequence of elementary row operations takes A to B'),
          option('columns','אפשר לקבל את B מ־A בפעולות עמודה','Column operations take A to B')]),
        choice('R₁ ↔ R₂',true), choice('R₂ → 0·R₂',false)),
      step('מהו המספר המינימלי של פעולות שורה הדרושות כדי לעבור מ־A לעצמה?',
        'What is the minimum number of elementary row operations needed to take A to itself?',grid('k',[[0]])),
    ],{},words('יהיו A ו־B שתי מטריצות מאותו סדר מעל שדה F.', 'Let A and B be matrices of the same size over a field F.')),
    concept:'rowEquiv_iff_seq', section:'row-operations',
  },
  {
    ...ex('quiz2-3b',5,'3ב',[
      step('בכל פעם הפעילו על I₃ רק את הפעולה המתאימה. השלימו את שלוש המטריצות האלמנטריות.',
        'Apply each operation separately to I₃ and enter the three elementary matrices.',
        grid('E₁',P), grid('E₂',[[1,0,0],[0,2,0],[0,0,1]]), grid('E₃',[[1,0,0],[1,1,0],[0,0,1]])),
      step('איזו מכפלה מתארת את ביצוע הפעולות על A בסדר הנתון? חשבו את המטריצה E שעבורה B = EA.',
        'Which product applies the operations to A in the given order? Compute the matrix E satisfying B = EA.',
        selection('E','reverse',[option('forward','E₁E₂E₃'),option('reverse','E₃E₂E₁'),option('mix','E₂E₃E₁')]),
        grid('E',[[0,0,1],[0,2,1],[1,0,0]])),
      step('נמקו מדוע המטריצה שקיבלתם הפיכה.', 'Justify why your matrix E is invertible.',
        selection(words('נימוק','Reason'),'invertible',[
          option('square','כל מטריצה ריבועית הפיכה','Every square matrix is invertible'),
          option('invertible','כל מטריצה אלמנטרית הפיכה, ומכפלה של מטריצות הפיכות הפיכה','Elementary matrices are invertible, and a product of invertible matrices is invertible')])),
    ],{},words('למטריצה A מעל ℝ שלוש שורות. כדי לקבל את B מבצעים לפי הסדר R₁ ↔ R₃, אחר כך R₂ → 2R₂ ולבסוף R₂ → R₂ + R₁. מצאו מטריצה הפיכה E המקיימת B = EA.',
      'A real matrix A has three rows. To obtain B, first swap rows 1 and 3, then double row 2, then add row 1 to row 2. Find an invertible matrix E satisfying B = EA.')),
    concept:'RowOp.applyAll', section:'elementary',
  },
];
