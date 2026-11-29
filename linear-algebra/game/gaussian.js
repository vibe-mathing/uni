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
  enterAugmented: true,
  equations: ['x₁ + x₂ + 2x₃ = 3', '2x₁ + 3x₂ + 3x₃ = 4', 'x₁ + 2x₂ + 2x₃ = 2'],
  matrix: [['1', '1', '2', '3'], ['2', '3', '3', '4'], ['1', '2', '2', '2']],
};

// Sheet 4, 4ב (LinAlg.Ex4.q4_b_rowEquiv, q4_b_particular and q4_b_basic).
export const basicSystem = {
  enterAugmented: true,
  basicSolutions: true,
  equations: ['x₁ + 2x₂ − x₃ + x₄ = 1', '2x₁ + 4x₂ − x₃ + 3x₄ = 4', 'x₁ + 2x₂ + x₃ + 3x₄ = 5'],
  matrix: [['1','2','-1','1','1'], ['2','4','-1','3','4'], ['1','2','1','3','5']],
};

// Lesson 3, Sheet 4, 4ג (LinAlg.Ex4.q4_c_rowEquiv and LinAlg.Ex4.q4_c).
export const contradictionSystem = {
  enterAugmented: true,
  selectContradiction: true,
  equations: ['x₁ + x₂ + x₃ = 1', 'x₁ + 2x₂ + 3x₃ = 2', '2x₁ + 3x₂ + 4x₃ = 4'],
  matrix: [['1', '1', '1', '1'], ['1', '2', '3', '2'], ['2', '3', '4', '4']],
};

// Lesson 3, Quiz 2, 1א (LinAlg.Quiz2.q1_a_rowEquiv and LinAlg.Quiz2.q1_a).
export const planeSystem = {
  equations: ['x₁ + x₃ + x₅ = 4', 'x₂ + x₄ = 7', 'x₁ + 2x₂ − x₅ = 18'],
  matrix: [['1','0','1','0','1','4'], ['0','1','0','1','0','7'], ['1','2','0','0','-1','18']],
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

export function add(a, b) {
  const [n, d] = parts(a), [m, e] = parts(b);
  return fraction(n * e + m * d, d * e);
}

export function times(a, b) {
  const [n, d] = parts(a), [m, e] = parts(b);
  return fraction(n * m, d * e);
}

export function reciprocal(value) {
  const [n, d] = parts(value);
  return fraction(d, n);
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

export function echelon(matrix) {
  let lastPivot = -1;
  for (const row of matrix) {
    const pivot = row.findIndex(v => v !== '0');
    if (pivot === -1) { lastPivot = row.length; continue; }
    if (pivot <= lastPivot) return false;
    lastPivot = pivot;
  }
  return true;
}

export function reduced(matrix) {
  return echelon(matrix) && matrix.every(row => {
    const pivot = row.findIndex(v => v !== '0');
    return pivot === -1 || (row[pivot] === '1' &&
      matrix.every(other => other === row || other[pivot] === '0'));
  });
}

export function isContradictionRow(row) {
  return Array.isArray(row) && row.length > 1 &&
    row.slice(0, -1).every(value => number(value) === '0') && number(row.at(-1)) !== '0';
}

export function satisfies(matrix, vector, homogeneous) {
  return matrix.every(row => row.slice(0, -1).reduce((sum, a, i) =>
    add(sum, times(a, vector[i])), '0') === (homogeneous ? '0' : row.at(-1)));
}

// In echelon form each basic solution has a single 1 among its free
// coordinates, with 0 in all the other free positions (the course's basicSol).
export function checkBasicSolutions(matrix, point, first, second) {
  const variables = matrix[0].length - 1;
  const pivots = new Set(matrix.map(row => row.findIndex(a => a !== '0')));
  const free = matrix[0].slice(0, -1).map((_, i) => i).filter(i => !pivots.has(i));
  let firstFree;
  for (const [part, entries] of Object.entries({ point, first, second })) {
    const vector = [];
    if (entries?.length > variables) return { part, code: 'number' };
    for (let index = 0; index < variables; index++) {
      try { vector.push(number(entries?.[index])); }
      catch { return { part, index, code: 'number' }; }
    }
    if (part === 'point') {
      if (!satisfies(matrix, vector, false)) return { part, code: 'point' };
      continue;
    }
    if (!satisfies(matrix, vector, true)) return { part, code: 'homogeneous' };
    const unit = free.find(col => free.every(i => vector[i] === (i === col ? '1' : '0')));
    if (unit === undefined) return { part, code: 'basic' };
    if (unit === firstFree) return { part, code: 'duplicate' };
    firstFree = unit;
  }
  return null;
}

// A consistent echelon system has n − rank free variables. Its solution set is
// any particular solution plus the span of a basis of its kernel.
export function checkSet(matrix, kind, point = [], direction = [], secondDirection = []) {
  if (matrix.some(isContradictionRow)) return kind === 'empty' ? '' : 'setKind';
  const variables = matrix[0].length - 1;
  const rank = matrix.filter(row => row.some(v => v !== '0')).length;
  const free = variables - rank;
  if (free > 2 || kind !== ['one', 'line', 'plane'][free]) return 'setKind';
  if (point.length !== variables || !satisfies(matrix, point.map(number), false)) return 'point';
  if (kind === 'one') return '';
  const v = direction.map(number);
  const pivot = v.findIndex(x => x !== '0');
  if (v.length !== variables || pivot === -1 || !satisfies(matrix, v, true)) return 'direction';
  if (kind === 'line') return '';
  const w = secondDirection.map(number);
  if (w.length !== variables || w.every(x => x === '0') || !satisfies(matrix, w, true)) return 'secondDirection';
  // With v[pivot] nonzero, one nonzero 2×2 minor proves independence over ℝ.
  const independent = v.some((x,i) => times(v[pivot], w[i]) !== times(w[pivot], x));
  return independent ? '' : 'dependentDirections';
}
