import { ex, grid, step, words } from './workbook-items.js';

export const sheet5ProductMatrices = {
  A: [[2, 1, 0, 3], [1, -1, 2, 0], [0, 4, 1, 1]],
  B: [[1, 0, 2], [3, 1, 0], [0, 2, 1], [1, 1, 1]],
};
const real = words('המטריצות A ו־B מעל השדה ℝ.', 'The matrices A and B are over ℝ.');
const dimensions = [words('שורות', 'Rows'), words('עמודות', 'Columns')];

export const sheet5Products = [
  {
    ...ex('ex5-2a', 5, '2א', [
      step('קבעו כמה שורות וכמה עמודות יש בכל אחת מהמכפלות AB ו־BA.',
        'Determine the numbers of rows and columns in each of the products AB and BA.',
        grid('AB', [[3, 3]], dimensions), grid('BA', [[4, 4]], dimensions)),
    ], sheet5ProductMatrices, real),
    concept: 'mat_mul_apply_eq_dot',
  },
  {
    ...ex('ex5-2e', 5, '2ה', [
      step('חשבו את השורה האחרונה של BA בעזרת השורה האחרונה של B והמטריצה A.',
        'Use the last row of B and the matrix A to find the last row of BA.',
        grid('R₄(BA)', [[3, 4, 3, 4]])),
    ], sheet5ProductMatrices, real),
    concept: 'row_mul',
  },
];
