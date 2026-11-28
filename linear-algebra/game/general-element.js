import { add, times, number, reciprocal, satisfies } from './gaussian.js';

// A scalar is stored as a constant and the exact coefficients of its parameters.
// A vector is an array of these affine scalars, one per coordinate.
const scalar = (key, coefficient) => new Map(coefficient === '0' ? [] : [[key, coefficient]]);
const constant = value => scalar('', value);
const scale = (map, factor) => new Map([...map].map(([key, c]) => [key, times(c, factor)]).filter(([, c]) => c !== '0'));
function fail(code) { throw new Error(code); }
function plus(x, y) {
  if (Array.isArray(x) || Array.isArray(y)) {
    if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) fail('dimension');
    return x.map((v, i) => plus(v, y[i]));
  }
  const sum = new Map(x);
  for (const [key, c] of y) {
    const coefficient = add(sum.get(key) || '0', c);
    if (coefficient === '0') sum.delete(key);
    else sum.set(key, coefficient);
  }
  return sum;
}
const isConstant = x => !Array.isArray(x) && (x.size === 0 || (x.size === 1 && x.has('')));
function product(x, y) {
  if (Array.isArray(y) && Array.isArray(x)) fail('syntax');
  if (Array.isArray(y)) return y.map(v => product(x, v));
  if (Array.isArray(x)) return x.map(v => product(v, y));
  if (isConstant(x)) return scale(y, x.get('') || '0');
  if (isConstant(y)) return scale(x, y.get('') || '0');
  fail('affine');
}

export function parseGeneralElement(input, constants = {}) {
  if (typeof input !== 'string' || !input.trim() || input.length > 480) fail('syntax');
  const src = input.replaceAll('−','-').replace(/[·⋅×]/gu,'*').replaceAll('÷','/');
  const tokens = src.match(/\d+(?:\.\d*)?|\.\d+|\p{L}[\p{L}\d₀-₉_]*|[^\s]/gu) || [];
  let pos = 0;
  function take(token) {
    if (tokens[pos] !== token) return false;
    pos++;
    return true;
  }
  const startsGroup = () => tokens[pos] === '(' || tokens[pos] === '[';
  const startsName = () => /^\p{L}/u.test(tokens[pos] ?? '');
  function atom() {
    if (take('+')) return atom();
    if (take('-')) return product(constant('-1'), atom());
    if (startsGroup()) {
      const close = tokens[pos++] === '(' ? ')' : ']';
      const first = expression();
      if (take(close)) return first;
      const vector = [first];
      while (take(',')) vector.push(expression());
      if (!take(close) || vector.some(Array.isArray)) fail('syntax');
      return vector;
    }
    if (startsName()) {
      const name = tokens[pos++];
      return Object.hasOwn(constants, name) ? constant(number(constants[name])) : scalar(name, '1');
    }
    if (!/^[\d.]/u.test(tokens[pos] ?? '')) fail('syntax');
    return constant(number(tokens[pos++]));
  }
  function term() {
    let x = atom();
    for (;;) {
      if (take('/')) {
        const denominator = atom();
        if (!isConstant(denominator) || !denominator.size) fail('denominator');
        x = product(x, constant(reciprocal(denominator.get(''))));
      } else if (take('*') || startsGroup() || startsName()) x = product(x, atom());
      else return x;
    }
  }
  function expression() {
    let x = term();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const sign = tokens[pos++] === '-' ? '-1' : '1';
      x = plus(x, product(constant(sign), term()));
    }
    return x;
  }
  const vector = expression();
  if (pos !== tokens.length || !Array.isArray(vector)) fail('syntax');
  const names = new Set(vector.flatMap(coord => [...coord.keys()].filter(Boolean)));
  const coefficients = key => vector.map(coord => coord.get(key) || '0');
  return {point: coefficients(''), directions: [...names].map(name => ({name, vector: coefficients(name)}))};
}

export function rank(vectors) {
  const rows = vectors.map(row => row.slice());
  let pivots = 0;
  for (let col = 0; pivots < rows.length && col < rows[0].length; col++) {
    const pivot = rows.findIndex((row, i) => i >= pivots && row[col] !== '0');
    if (pivot < 0) continue;
    [rows[pivots], rows[pivot]] = [rows[pivot], rows[pivots]];
    const divisor = reciprocal(rows[pivots][col]);
    for (let i = pivots + 1; i < rows.length; i++) {
      if (rows[i][col] === '0') continue;
      const factor = times('-1', times(rows[i][col], divisor));
      rows[i] = rows[i].map((x, j) => add(x, times(factor, rows[pivots][j])));
    }
    pivots++;
  }
  return pivots;
}

// On echelon matrices the nonzero coefficient rows give the rank of the system.
export function checkGeneralElement(matrix, input, constants = {}) {
  let answer;
  try { answer = parseGeneralElement(input, constants); }
  catch (error) { return error.message; }
  const n = matrix[0].length - 1;
  if (answer.point.length !== n) return 'dimension';
  if (!satisfies(matrix, answer.point, false)) return 'point';
  const vectors = answer.directions.map(d => d.vector);
  if (vectors.some(v => !satisfies(matrix, v, true))) return 'homogeneous';
  const constraints = matrix.filter(row => row.slice(0,-1).some(c => c !== '0')).length;
  return rank(vectors) === n - constraints ? '' : 'span';
}
