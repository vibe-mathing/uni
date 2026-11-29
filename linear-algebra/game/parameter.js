import { number, operated } from './gaussian.js';

// Sheet 4, 4ד (LinAlg.Ex4.q4_d_rowEquiv and q4_d_summary).
// The first four columns store the constant terms of [A | b]. The last tracks
// the multiple of the original third row, which contributes a² to A₃ and a to b.
// Constant row operations act on all five columns by the same rational arithmetic.
const coefficients = [
  ['1', '1', '1', '1', '0'],
  ['1', '2', '3', '2', '0'],
  ['1', '3', '4', '2', '1'],
];

function polynomial(coefficient, power, constant) {
  if (coefficient === '0') return constant;
  const magnitude = coefficient.replace(/^-/, '');
  const sign = coefficient.startsWith('-') ? '−' : '';
  const term = sign + (magnitude === '1' ? '' : magnitude + '·') + power;
  if (constant === '0') return term;
  return term + (constant.startsWith('-') ? ' − ' + constant.slice(1) : ' + ' + constant);
}

export function parameterMatrix(steps) {
  return steps.reduce(operated, coefficients).map(([x1, x2, x3, rhs, multiple]) =>
    [x1, x2, polynomial(multiple, 'a²', x3), polynomial(multiple, 'a', rhs)]);
}

export const parameterSystem = {
  enterAugmented: true,
  parameter: 'a',
  equations: ['x₁ + x₂ + x₃ = 1', 'x₁ + 2x₂ + 3x₃ = 2', 'x₁ + 3x₂ + (a² + 4)x₃ = a + 2'],
  matrix: parameterMatrix([]),
};

// For this system the first two columns have rank two for every a. Once they
// have pivots in echelon order, the last row alone determines the three cases.
export function readyForCases(matrix) {
  return matrix[0][0] !== '0' && matrix[1][0] === '0' && matrix[1][1] !== '0' &&
    matrix[2][0] === '0' && matrix[2][1] === '0';
}

const cases = {
  one: { mode: 'except', values: ['-1', '1'] },
  none: { mode: 'only', values: ['-1'] },
  infinite: { mode: 'only', values: ['1'] },
};

export function parameterValues(rawValues) {
  const list = String(rawValues ?? '').trim().replace(/\s*\/\s*/g, '/');
  const tokens = list.split(/[\s,;،]+/u).filter(Boolean);
  if (!tokens.length) throw new Error('number');
  return [...new Set(tokens.map(number))];
}

export function checkParameterCase(kind, mode, rawValues) {
  if (!['only', 'except', 'all', 'never'].includes(mode)) return 'mode';
  if (mode === 'all' || mode === 'never') return 'case';
  let values;
  try { values = parameterValues(rawValues); } catch { return 'number'; }
  const expected = cases[kind];
  if (!expected || mode !== expected.mode || values.length !== expected.values.length) return 'case';
  return expected.values.every(value => values.includes(value)) ? '' : 'case';
}
