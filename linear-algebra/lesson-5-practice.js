import { lesson5Matrices } from './lesson-5.js';
import { sheet5ProductMatrices as worksheetMatrices } from './game/sheet5-products.js';

const text = (he, en) => ({ he, en });
const real = text('המטריצות בתרגיל הן מעל ℝ.', 'The matrices in this exercise are over ℝ.');
export const quiz1Matrix = [[-1,1,3],[1,-1,1],[2,2,2]];
export const quiz1Inverse = [['-1/4','1/4','1/4'],[0,'-1/2','1/4'],['1/4','1/4',0]];
const grid = (label, entries) => ({ label, entries });
const step = (he, en, ...answers) => ({ prompt: text(he, en), answers });
// Concept links for worksheet activities defined in the course-wide workbook.
export const productConcepts = {
  'ex5-1a': 'Les5.A', 'ex5-1b': 'mat_mul_apply_eq_dot',
  'ex5-1c': 'row', 'ex5-1d': 'theorem (1)/mat_mul_assoc',
  'ex5-3a': 'remark/mat_mul_assoc', 'ex5-3b': 'remark/mat_mul_assoc',
  'ex5-3c': 'remark/mat_mul_assoc', 'ex5-3d': 'remark/mat_mul_assoc',
  'ex5-4a': 'RowOp.apply_eq_mul', 'ex5-4b': 'RowOp.apply_eq_mul', 'ex5-4c': 'Les5.A',
  'ex5-5a': 'Les5.N', 'ex5-5b': 'Les5.A', 'ex5-5c': 'mat_one_mul', 'ex5-5d': 'mat_mul_add',
};
export const lesson5Practice = [
  ...[['les5-inverse-2','Les5.inv_ex1_rowEquiv',2],['les5-inverse-3','Les5.A₂',3]].map(([id,concept,n]) => {
    const {A,'A⁻¹':inverse} = lesson5Matrices[concept];
    const augmented = A.map((row,i) => [...row,...row.map((_,j) => Number(i === j))]);
    return {id,concept,section:'algorithm',matrices:{A},
      title:text('מציאת ההופכית של מטריצה מסדר '+n+'×'+n,'Finding the inverse of a '+n+'×'+n+' matrix'),
      steps:[step('בחרו פעולות שורה על המטריצה המורחבת עד לקבלת מטריצת היחידה משמאל.',
        'Choose row operations on the augmented matrix until its left block is the identity.',
        {label:'[A | I]',reduction:{matrix:augmented},example:inverse.map((row,i) => [...row.map((_,j) => Number(i === j)),...row])}),
        step('הזינו את ההופכית של A.','Enter the inverse of A.',grid('A⁻¹',inverse))]};
  }),
  {
    id: 'ex5-2b', sheet: 'ex5', part: '2ב', concept: 'mat_mul_apply', matrices: worksheetMatrices,
    steps: [step('חשבו את האיבר בשורה 2 ובעמודה 3 של AB בעזרת שורה אחת ועמודה אחת.',
      'Use one row and one column to find the entry in row 2, column 3 of AB.', grid('(AB)₂₃', [[4]]))],
  },
  {
    id: 'ex5-2c', sheet: 'ex5', part: '2ג', concept: 'row_mul', matrices: worksheetMatrices,
    steps: [step('כתבו את השורה השנייה של AB כצירוף של שורות B והזינו את שלושת איבריה.',
      'Combine rows of B to find row 2 of AB and enter its three entries.', grid('R₂(AB)', [[-2,3,4]]))],
  },
  {
    id: 'ex5-2d', sheet: 'ex5', part: '2ד', concept: 'col_mul', matrices: worksheetMatrices,
    steps: [step('חשבו את העמודה הראשונה של AB בעזרת העמודה המתאימה של B.',
      'Use the corresponding column of B to find the first column of AB.', grid('C₁(AB)', [[8],[-2],[13]]))],
  },
  {
    id: 'les5-elementary', concept: 'RowOp.apply_eq_mul', section: 'elementary',
    title: text('מפעולת שורה למטריצה אלמנטרית', 'From a row operation to an elementary matrix'),
    matrices: { A: lesson5Matrices['Les5.C'].A },
    steps: [
      step('בנו את המטריצה האלמנטרית E של הפעולה R₃ → R₃ + 2R₁ באמצעות ביצוע הפעולה על I₃.',
        'Form the elementary matrix E for R₃ → R₃ + 2R₁ by applying the operation to I₃.',
        grid('E', lesson5Matrices['Les5.C'].E)),
      step('כפלו את A משמאל ב־E והזינו את המטריצה המתקבלת.',
        'Multiply A on the left by E and enter the resulting matrix.', grid('EA', lesson5Matrices['Les5.C'].EA)),
      step('איזו מטריצה אלמנטרית מבטלת את הפעולה? הזינו את ההופכית של E.',
        'Which elementary matrix undoes the operation? Enter the inverse of E.',
        grid('E⁻¹', [[1,0,0],[0,1,0],[-2,0,1]])),
    ],
  },
  {
    id: 'les5-right-inverse', concept: 'IsRightInverse', section: 'inverses',
    title: text('איזו מכפלה נותנת את מטריצת היחידה?', 'Which product gives the identity?'),
    matrices: { A: [[1,0]], B: [[1],[2]] },
    steps: [
      step('חשבו את שתי המכפלות ושימו לב לסדר של כל תוצאה.', 'Compute both products. Pay attention to the dimensions of each result.',
        grid('AB', [[1]]), grid('BA', [[1,0],[2,0]])),
      step('השתמשו בתוצאות כדי לקבוע באיזה צד B היא הופכית של A.',
        'Use your products to decide on which side B is an inverse of A.',
        { label: text('B הופכית מימין ל־A', 'B is a right inverse of A'), choice: true },
        { label: text('B הופכית משמאל ל־A', 'B is a left inverse of A'), choice: false }),
    ],
  },
  {
    id: 'les5-kernel-test', concept: 'homSolutions_eq_zero_of_isInvertible', relatedConcepts:['Les5.A₃'], section: 'criteria',
    title: text('בדיקת הפיכות בעזרת המערכת ההומוגנית', 'Testing invertibility with a homogeneous system'),
    matrices: { A: lesson5Matrices['Les5.A₃'].A },
    steps: [
      step('פתרו את Ax = 0 עבור x₃ = −1. הזינו את וקטור הפתרון כעמודה.',
        'Solve Ax = 0 with x₃ = −1. Enter the solution as a column.', grid('x', lesson5Matrices['Les5.A₃'].x)),
      step('היעזרו בפתרון שמצאתם כדי לקבוע אם A הפיכה.',
        'Use your solution to decide whether A is invertible.',
        { label: text('A הפיכה', 'A is invertible'), choice: false }),
    ],
  },
  {
    id: 'quiz1-2a', sheet: 'quiz1', part: '2א', concept: 'hcat',
    matrices: { A: quiz1Matrix },
    steps: [
      step('דרגו את [A | I₃] בפעולות שורה לבחירתכם. הזינו את הצורה המדורגת הקנונית של החלק השמאלי.',
        'Reduce [A | I₃] using row operations of your choice. Enter the reduced row echelon form of the left block.',
        grid('rref(A)', [[1,0,0],[0,1,0],[0,0,1]]),
        {label:'[A | I₃]',reduction:{matrix:quiz1Matrix.map((row,i) => [...row,...row.map((_,j) => Number(i === j))])},
          example:quiz1Inverse.map((row,i) => [...row.map((_,j) => Number(i === j)),...row])}),
      step('מה מראה החלק השמאלי על הפיכות A?', 'What does the left block tell you about invertibility?',
        { label: text('A הפיכה', 'A is invertible'), choice: true }),
      step('הזינו את ההופכית שמצאתם בחלק הימני.', 'Enter the inverse you found in the right block.',
        grid('A⁻¹', quiz1Inverse)),
    ],
  },
].map((exercise) => ({ ...exercise, lesson: 5, context: real }));
