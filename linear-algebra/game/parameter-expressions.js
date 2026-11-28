import { number } from './gaussian.js';

// Exact rational functions in one variable. A polynomial stores integer coefficients
// in increasing powers. Every division is checked before any factors can cancel.
const one = [1n];
const variable = [0n, 1n];
const maxDegree = 64;
const coefficientLimit = 1n << 2048n;
class ExpressionError extends Error {}
function fail(code) { throw new ExpressionError(code); }

function trim(p) {
  while (p.length && p.at(-1) === 0n) p.pop();
  return p;
}
function bounded(p) {
  trim(p);
  if (p.length > maxDegree + 1 || p.some(c => c >= coefficientLimit || c <= -coefficientLimit)) fail('complexity');
  return p;
}
function add(p, q) {
  return bounded(Array.from({ length: Math.max(p.length, q.length) }, (_, i) => (p[i] ?? 0n) + (q[i] ?? 0n)));
}
function multiply(p, q) {
  if (!p.length || !q.length) return [];
  if (p.length + q.length - 2 > maxDegree) fail('complexity');
  const result = Array(p.length + q.length - 1).fill(0n);
  for (let i = 0; i < p.length; i++) for (let j = 0; j < q.length; j++) result[i+j] += p[i] * q[j];
  return bounded(result);
}
const neg = p => p.map(c => -c);
const constant = n => n === 0n ? [] : [n];
const times = (x, y) => ({ n: multiply(x.n, y.n), d: multiply(x.d, y.d) });
const sum = (x, y) => ({ n: add(multiply(x.n, y.d), multiply(y.n, x.d)), d: multiply(x.d, y.d) });
const asPoly = n => ({ n, d: one });
const equals = (x, y) => !add(multiply(x.n, y.d), neg(multiply(y.n, x.d))).length;

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}
function primitive(p) {
  trim(p);
  const divisor = p.reduce(gcd, 0n);
  return divisor > 1n ? p.map(c => c / divisor) : p;
}
// Polynomial long division up to a positive constant, preserving Sturm signs.
function remainder(p, q) {
  if (q.length === 1) return [];
  let r = p;
  const lead = q.at(-1);
  const magnitude = lead < 0n ? -lead : lead;
  while (r.length >= q.length) {
    const offset = r.length - q.length;
    const factor = lead < 0n ? -r.at(-1) : r.at(-1);
    r = bounded(primitive(r.map((c, i) => c * magnitude - (q[i-offset] ?? 0n) * factor)));
  }
  return r;
}
function stripRoot(p, root) {
  while (p.length > 1) {
    const quotient = Array(p.length - 1);
    let carry = p.at(-1);
    for (let i = quotient.length - 1; i >= 0; i--) {
      quotient[i] = carry;
      carry = p[i] + root * carry;
    }
    if (carry !== 0n) break;
    p = quotient;
  }
  return p;
}
function hasForbiddenRoot(p, part) {
  if (!p.length) return true;
  if (part === 'unique') p = stripRoot(stripRoot(p, -1n), 1n);
  if (p.length === 1) return false;
  if (p.length % 2 === 0) return true; // Odd degree has a real root.
  // Sturm's theorem counts distinct real roots, including even multiplicities.
  let previous = primitive(p.slice());
  let current = primitive(previous.slice(1).map((c, i) => BigInt(i + 1) * c));
  const signs = [previous, current];
  while (current.length > 1) {
    const next = neg(remainder(previous, current));
    if (!next.length) break;
    signs.push(next);
    previous = current;
    current = next;
  }
  function variations(atMinusInfinity) {
    const sign = poly => (poly.at(-1) < 0n) !== (atMinusInfinity && poly.length % 2 === 0);
    return signs.slice(1).filter((p, i) => sign(p) !== sign(signs[i])).length;
  }
  return variations(true) !== variations(false);
}

function parseExpression(source, part) {
  if (typeof source !== 'string' || !source.trim()) fail('blank');
  if (source.length > 240) fail('complexity');
  const input = source.replaceAll('−', '-').replace(/[·⋅∙×]/g, '*').replaceAll('÷', '/')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, s => '^' + [...s].map(c => c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
  const tokens = input.match(/\d+(?:\.\d*)?|\.\d+|[^\s]/gu) || [];
  let i = 0;
  function take(token) {
    if (tokens[i] !== token) return false;
    i++;
    return true;
  }
  function reciprocal(x) {
    if (hasForbiddenRoot(x.n, part)) fail('domain');
    return { n: x.d, d: x.n };
  }
  function atom() {
    if (take('(')) {
      const x = expression();
      if (!take(')')) fail('syntax');
      return x;
    }
    if (take('a')) return asPoly(part === 'unique' ? variable : one);
    if (part === 'family' && take('t')) return asPoly(variable);
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(tokens[i] ?? '')) fail('syntax');
    const [n, d = '1'] = number(tokens[i++]).split('/');
    return { n: constant(BigInt(n)), d: [BigInt(d)] };
  }
  function power() {
    let base = atom();
    if (!take('^')) return base;
    const bracket = take('(');
    const negative = take('-');
    if (!negative) take('+');
    if (!/^\d+$/.test(tokens[i] ?? '')) fail('syntax');
    const exponent = Number(tokens[i++]);
    if (bracket && !take(')')) fail('syntax');
    if (exponent > 16) fail('complexity');
    if (negative && exponent !== 0) base = reciprocal(base);
    let result = asPoly(one);
    for (let k = 0; k < exponent; k++) result = times(result, base);
    return result;
  }
  function unary() {
    if (take('+')) return unary();
    if (take('-')) {
      const x = unary();
      return { n: neg(x.n), d: x.d };
    }
    return power();
  }
  function product() {
    let x = unary();
    for (;;) {
      if (take('/')) x = times(x, reciprocal(unary()));
      else if (take('*') || ['(', 'a', 't'].includes(tokens[i])) x = times(x, unary());
      else return x;
    }
  }
  function expression() {
    let x = product();
    while (tokens[i] === '+' || tokens[i] === '-') {
      const subtract = tokens[i++] === '-';
      const y = product();
      x = sum(x, subtract ? { n: neg(y.n), d: y.d } : y);
    }
    return x;
  }
  const result = expression();
  if (i !== tokens.length) fail('syntax');
  return result;
}

// LinAlg.Ex4.q4_d_other, with each expression defined for every permitted real a.
export function checkUniqueSolution(unique) {
  const denominator = [1n, 1n];
  let index = 0;
  try {
    for (index = 0; index < 3; index++) {
      const expected = { n: index === 1 ? [-1n, 1n] : one, d: denominator };
      if (!equals(parseExpression(unique[index], 'unique'), expected)) fail('coordinate');
    }
    return null;
  } catch (error) {
    if (!(error instanceof ExpressionError)) throw error;
    return { part: 'unique', index, code: error.message };
  }
}

// LinAlg.Ex4.q4_d_one. The freely chosen affine coordinate x₃(t) must cover the whole line.
export function checkParameterExpressions(unique, family) {
  const error = checkUniqueSolution(unique);
  if (error) return error;
  const x = [];
  let index = 0;
  try {
    for (index = 0; index < 3; index++) x.push(parseExpression(family[index], 'family'));
    index = 2;
    if (x[2].n.length !== x[2].d.length + 1 || remainder(x[2].n, x[2].d).length) fail('line');
    index = 0;
    if (!equals(x[0], x[2])) fail('coordinate');
    index = 1;
    if (!equals(sum(x[1], times(asPoly([2n]), x[2])), asPoly(one))) fail('coordinate');
    return null;
  } catch (error) {
    if (!(error instanceof ExpressionError)) throw error;
    return { part: 'family', index, code: error.message };
  }
}
