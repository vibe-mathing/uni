import { parseGeneralElement } from './general-element.js';
import { add, times } from './gaussian.js';

const exercise = (id, part, he, en, systems) => ({
  id: 'ex3-' + id, sheet: 'ex3', part, title: {he, en}, systems,
  source: {he: 'תרגיל 3 · שאלה ' + part, en: 'Sheet 3 · Question ' + id},
});
const read = rows => ({ readSystem: true, matrix: rows.map(row => row.map(String)) });
const reduce = rows => ({ matrixOnly: true, matrix: rows.map(row => row.map(String)) });

// LinAlg.Ex3.q4_a through q4_d and q5_a/q5_b. In 4c only b changes.
export const sheetThree = [
  exercise('4a','4א','כתיבת משוואות ממטריצה מדורגת','Equations from an echelon matrix',
    [read([[1,0,2,3], [0,1,-1,1]])]),
  exercise('4b','4ב','קריאת מערכת בארבעה נעלמים','Reading a system with four unknowns',
    [read([[1,3,0,0,2], [0,0,1,0,-1], [0,0,0,1,5]])]),
  exercise('4c','4ג','אותה מטריצה, שני אגפי ימין','One matrix, two right-hand sides',
    [read([[0,1,0,2,1], [0,0,1,-1,4], [0,0,0,0,0]]),
     read([[0,1,0,2,1], [0,0,1,-1,4], [0,0,0,0,2]])]),
  exercise('4d','4ד','מערכת עם מטריצת היחידה','A system with the identity matrix',
    [read([[1,0,0,5], [0,1,0,0], [0,0,1,-2]])]),
  exercise('5a','5א','דירוג מטריצה בשתי שורות','Reducing a two-row matrix',
    [reduce([[2,4,-2],[1,3,1]])]),
  exercise('5b','5ב','דירוג מטריצה בשלוש שורות','Reducing a three-row matrix',
    [reduce([[0,1,2,1],[1,2,3,4],[2,3,4,7]])]),
];

// Compare both linear sides exactly, including constants. The student can put
// either side first, move terms across the equality or reorder summands.
export function matchesSystemRow(source, row) {
  const normalized = String(source ?? '').replace(/x_\{(\d+)\}|x_(\d+)/g, (_, a, b) => 'x' + (a || b))
    .replace(/[₀-₉]/g, c => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)));
  const sides = normalized.split('=');
  if (sides.length !== 2 || sides.some(s => !s.trim() || s.includes(','))) return false;
  try {
    const {point, directions} = parseGeneralElement('(' + sides.join(',') + ')');
    const difference = ([l, r]) => add(l, times('-1',r));
    const coefficients = row.slice(0,-1).map(() => '0');
    for (const {name, vector} of directions) {
      if (!/^x[1-9]\d*$/.test(name)) return false;
      const index = Number(name.slice(1)) - 1;
      if (index >= coefficients.length) return false;
      coefficients[index] = difference(vector);
    }
    const actual = [...coefficients, times('-1', difference(point))];
    return ['1', '-1'].some(sign => row.every((v, i) => actual[i] === times(v, sign)));
  } catch { return false; }
}
