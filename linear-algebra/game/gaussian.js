// Sheet 3, 5ג (LinAlg.Ex3.q5_c and q5_c_modified). Only the introductory
// system asks for calculated entries. Later systems apply the chosen operation.
export const systems = [
  { manualEntries: true,
    equations: ['x₁ − x₂ + 2x₃ = 1', '2x₁ + x₂ + x₃ = 5', '3x₁ + 3x₃ = 6'],
    matrix: [['1', '-1', '2', '1'], ['2', '1', '1', '5'], ['3', '0', '3', '6']] },
  { equations: ['x₁ − x₂ + 2x₃ = 1', '2x₁ + x₂ + x₃ = 5', 'x₁ + 2x₂ − x₃ = 3'],
    matrix: [['1', '-1', '2', '1'], ['2', '1', '1', '5'], ['1', '2', '-1', '3']] },
];

// Lesson 3, Sheet 4, 4א (LinAlg.Ex4.q4_a_rowEquiv and LinAlg.Ex4.q4_a).
export const uniqueSystem = {
  equations: ['x₁ + x₂ + 2x₃ = 3', '2x₁ + 3x₂ + 3x₃ = 4', 'x₁ + 2x₂ + 2x₃ = 2'],
  matrix: [['1', '1', '2', '3'], ['2', '3', '3', '4'], ['1', '2', '2', '2']],
};

// Store exact rational numbers in lowest terms as strings, including in saved drafts.
function fraction(n, d) {
  if (!d) throw new Error('number');
  if (d < 0n) { n = -n; d = -d; }
  let a = n < 0n ? -n : n, b = d;
  while (b) [a, b] = [b, a % b];
  return d === a ? String(n / a) : `${n / a}/${d / a}`;
}

export function number(value) {
  const s = String(value).trim().replaceAll('−', '-');
  const ratio = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(s);
  if (ratio) return fraction(BigInt(ratio[1]), BigInt(ratio[2]));
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) throw new Error('number');
  const [whole, decimals = ''] = s.split('.');
  return fraction(BigInt((whole + decimals) || '0'), 10n ** BigInt(decimals.length));
}

function parts(s) {
  const [n, d = '1'] = s.split('/');
  return [BigInt(n), BigInt(d)];
}

function add(a, b) {
  const [n, d] = parts(a), [m, e] = parts(b);
  return fraction(n * e + m * d, d * e);
}

function times(a, b) {
  const [n, d] = parts(a), [m, e] = parts(b);
  return fraction(n * m, d * e);
}

export function operated(matrix, { kind, target, source, factor }) {
  const row = matrix[target], other = matrix[source];
  if (!row || !['swap', 'scale', 'add'].includes(kind)) throw new Error('operation');
  if (kind !== 'scale' && (!other || source === target)) throw new Error('distinct');
  const next = matrix.slice();
  if (kind === 'swap') [next[target], next[source]] = [other, row];
  else {
    const k = number(factor);
    if (kind === 'scale' && k === '0') throw new Error('zero');
    next[target] = row.map((v, c) => kind === 'scale' ? times(k, v) : add(v, times(k, other[c])));
  }
  return next;
}

export function reduced(matrix) {
  let lastPivot = -1;
  for (const row of matrix) {
    const pivot = row.findIndex(v => v !== '0');
    if (pivot === -1) { lastPivot = row.length; continue; }
    if (pivot <= lastPivot || row[pivot] !== '1' ||
        matrix.some(other => other !== row && other[pivot] !== '0')) return false;
    lastPivot = pivot;
  }
  return true;
}

// In reduced form the nonzero coefficient rows give the rank. A singleton
// needs its point; a line needs a point and a nonzero vector in the kernel.
export function checkSet(matrix, kind, point = [], direction = []) {
  const inconsistent = matrix.some(row => row.slice(0, -1).every(v => v === '0') && row.at(-1) !== '0');
  if (inconsistent) return kind === 'empty' ? '' : 'setKind';
  const variables = matrix[0].length - 1;
  const rank = matrix.filter(row => row.some(v => v !== '0')).length;
  const free = variables - rank;
  if (free > 1 || kind !== (free === 0 ? 'one' : 'line')) return 'setKind';
  const satisfies = (vector, homogeneous) => matrix.every(row =>
    row.slice(0, -1).reduce((sum, a, i) => add(sum, times(a, vector[i])), '0') === (homogeneous ? '0' : row.at(-1)));
  if (point.length !== variables || !satisfies(point.map(number), false)) return 'point';
  if (kind === 'one') return '';
  const v = direction.map(number);
  if (v.length !== variables || v.every(x => x === '0') || !satisfies(v, true)) return 'direction';
  return '';
}
