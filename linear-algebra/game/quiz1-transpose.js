import { choice, ex, grid, selection, step, words } from './workbook-items.js';
import { quiz1Matrix, quiz1Inverse } from '../lesson-5-practice.js';
const transpose = matrix => matrix[0].map((_, j) => matrix.map(row => row[j]));

export const quiz1Transpose = {
  ...ex('quiz1-2b', 6, '2ב', [
    step('השוו את העמודות של A לשורות של B. איזה קשר מתקיים בין שתי המטריצות?',
      'Compare the columns of A with the rows of B. How are the two matrices related?',
      selection('B = ?', 'transpose', [
        {value:'inverse', label:'A⁻¹'}, {value:'transpose', label:'Aᵀ'}, {value:'same', label:'A'},
      ])),
    step('שחלפו את השוויון AA⁻¹ = I₃. בחרו את חוק השחלוף לכל מכפלה XY מסדרים מתאימים ואת התוצאה שמתקבלת כאן.',
      'Transpose the equality AA⁻¹ = I₃. Choose the transpose law for a product XY of compatible matrices and the result it gives here.',
      selection('(XY)ᵀ = ?', 'reverse', [
        {value:'same-order', label:'XᵀYᵀ'}, {value:'one-factor', label:'YᵀX'}, {value:'reverse', label:'YᵀXᵀ'},
      ]),
      selection('(A⁻¹)ᵀB = ?', 'identity', [
        {value:'identity', label:'I₃'}, {value:'transpose', label:'Aᵀ'}, {value:'zero', label:'0'},
      ])),
    step('מה נובע מקיומה של ההופכית משמאל שמצאתם? קבעו אם B הפיכה ובחרו את הנימוק.',
      'What follows from the left inverse you found? Decide whether B is invertible and give the reason.',
      choice(words('B הפיכה', 'B is invertible'), true),
      selection(words('נימוק', 'Reason'), 'square', [
        {value:'size', label:words('כל מטריצה ריבועית הפיכה', 'Every square matrix is invertible')},
        {value:'square', label:words('למטריצה ריבועית מספיקה הופכית מצד אחד', 'A one-sided inverse suffices for a square matrix')},
        {value:'symmetric', label:words('כל מטריצה סימטרית הפיכה', 'Every symmetric matrix is invertible')},
      ])),
    step('קראו את איברי B⁻¹ מתוך A⁻¹ בעזרת הקשר שהוכחתם והזינו אותם לפי שורות.',
      'Use the relation you proved to read the entries of B⁻¹ from A⁻¹. Enter them row by row.',
      grid('B⁻¹', transpose(quiz1Inverse))),
  ], {A:quiz1Matrix, B:transpose(quiz1Matrix), 'A⁻¹':quiz1Inverse},
  words('המטריצות מעל ℝ. בסעיף א׳ נמצאה ההופכית של A, והיא נתונה כאן. היעזרו בה כדי לקבוע ללא דירוג אם B הפיכה ולמצוא את ההופכית שלה.',
    'The matrices are over ℝ. The inverse of A from part (a) is given here. Use it to decide whether B is invertible and find its inverse without row reduction.')),
  concept:'transpose_inv',
  section:'invertibility',
};
