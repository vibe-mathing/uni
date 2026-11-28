// Sheet 3, 5ג (LinAlg.Ex3.q5_c and q5_c_modified). Only the introductory
// system asks for calculated entries. Later systems apply the chosen operation.
export const systems = [
  { manualEntries: true,
    equations: ['x₁ − x₂ + 2x₃ = 1', '2x₁ + x₂ + x₃ = 5', '3x₁ + 3x₃ = 6'],
    matrix: [['1', '-1', '2', '1'], ['2', '1', '1', '5'], ['3', '0', '3', '6']] },
  { equations: ['x₁ − x₂ + 2x₃ = 1', '2x₁ + x₂ + x₃ = 5', 'x₁ + 2x₂ − x₃ = 3'],
    matrix: [['1', '-1', '2', '1'], ['2', '1', '1', '5'], ['1', '2', '-1', '3']] },
];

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

// These systems have either an affine line of solutions or none. For a line,
// any point on it and any nonzero vector in its one-dimensional kernel work.
export function checkSet(matrix, kind, point = [], direction = []) {
  const inconsistent = matrix.some(row => row.slice(0, -1).every(v => v === '0') && row.at(-1) !== '0');
  if (inconsistent) return kind === 'empty' ? '' : 'setKind';
  if (kind !== 'line') return 'setKind';
  const p = point.map(number), v = direction.map(number);
  const satisfies = (vector, homogeneous) => matrix.every(row =>
    row.slice(0, -1).reduce((sum, a, i) => add(sum, times(a, vector[i])), '0') === (homogeneous ? '0' : row.at(-1)));
  if (!satisfies(p, false)) return 'point';
  if (v.every(x => x === '0') || !satisfies(v, true)) return 'direction';
  return '';
}
