// Expressions and claims in a field: parsing, printing (Unicode and Lean), matching, rewriting.
//
// Terms:  { k: 'var', n }  { k: '0' }  { k: '1' }  { k: '+', a, b }  { k: '*', a, b }
//         { k: "neg", a }  { k: "inv", a }  { k: "num", v } (a numeral 2, 3, …)
// Claims: { k: '=', a, b }  { k: '≠', a, b }  { k: 'or', a, b }  { k: 'false' } (⊥)
//         { k: 'inField', a } (membership of a single term in the field F)
// Pattern variables (in laws): { k: 'pv', n }.
//
// Notation follows the course: a − b means a + (−b), a² means a·a, ab means a·b,
// 0 and 1 may be written 0_F and 1_F. Sums and products group to the left, as in Lean.

const TERM_KINDS = new Set(["var", "0", "1", "num", "+", "*", "neg", "inv", "pv"]);
export const isTerm = (t) => TERM_KINDS.has(t.k);

// ---------- tokens ----------

// A v at position i reads as "or" when it stands alone between spaces, an equation (or ≠)
// ends just before it, and another one follows.
function loneV(s, i, out) {
  if (!/[vV]/.test(s[i]) || !/\s/.test(s[i - 1] || '') || !/^\s/.test(s.slice(i + 1))) return false;
  const lastOr = out.map((t) => t.t).lastIndexOf('or');
  const since = out.slice(lastOr + 1);
  const ends = since.length && ['var', 'num', '0', '1', ')', 'inv', 'sq', 'cube', 'pow'].includes(since[since.length - 1].t);
  return Boolean(ends && since.some((t) => t.t === 'eq' || t.t === 'ne') && /=|≠|!=/.test(s.slice(i + 1)));
}

function tokenize(src) {
  const s = src.replace(/−/g, '-').replace(/[⋅×∙]/g, '·');
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const rest = s.slice(i);
    let m;
    if (rest.startsWith('⁻¹')) { out.push({ t: 'inv', i }); i += 2; continue; }
    if (c === '²' || c === '³') { out.push({ t: c === '²' ? 'sq' : 'cube', i }); i++; continue; }
    if (c === '^') {
      m = rest.match(/^\^\s*(?:\(\s*(-?\s*\d+)\s*\)|\{\s*(-?\s*\d+)\s*\}|(-?\s*\d+))/);
      if (!m) throw new ParseError('expected an exponent', i, 'power');
      const k = Number((m[1] ?? m[2] ?? m[3]).replace(/\s/g, ''));
      if (k !== -1 && (k < 1 || k > 12)) throw new ParseError('unsupported power', i, 'power');
      out.push({ t: k === -1 ? 'inv' : 'pow', k, i }); i += m[0].length; continue;
    }
    if ((m = rest.match(/^[⁴⁵⁶⁷⁸⁹]/))) { out.push({ t: 'pow', k: '⁴⁵⁶⁷⁸⁹'.indexOf(m[0]) + 4, i }); i++; continue; }
    // A contradiction: ⊥, סתירה, or "false".
    if ((m = rest.match(/^(⊥|סתירה|false(?![a-z])|contradiction)/i))) { out.push({ t: 'false', i }); i += m[0].length; continue; }
    if ((m = rest.match(/^(≠|!=|=\/=|\/=|<>|=!)/))) { out.push({ t: 'ne', i }); i += m[0].length; continue; }
    if (c === '∈' || (/^in\b/i.test(rest) && !/[a-zA-Z\d]/.test(s[i - 1] || ''))) {
      out.push({ t: 'member', i }); i += c === '∈' ? 1 : 2; continue;
    }
    // "or": ∨, או, or, ||, |, \/, and a lone v or V between two equations (a = 1 v a = −1).
    if ((m = rest.match(/^(∨|או|\|\||\||\\\/|or(?=[\s(]|$))/i)) || (loneV(s, i, out) && (m = [c]))) {
      out.push({ t: 'or', i }); i += m[0].length; continue;
    }
    if ((m = rest.match(/^(\d+)(_F|_\{F\}|F)?/))) {
      const v = Number(m[1]);
      if (!Number.isSafeInteger(v)) throw new ParseError('numeral too large', i, 'numeral');
      out.push(v <= 1 ? { t: String(v), i } : { t: "num", v, i });
      i += m[0].length;
      continue;
    }
    if (c === 'F') { out.push({ t: 'field', i }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) { out.push({ t: 'var', n: c, i }); i++; continue; }
    if (c === '=') { out.push({ t: 'eq', i }); i++; continue; }
    if (c === '+') { out.push({ t: '+', i }); i++; continue; }
    if (c === '-') { out.push({ t: '-', i }); i++; continue; }
    if (c === '·' || c === '*') { out.push({ t: '*', i }); i++; continue; }
    if (c === '/' || c === '÷') { out.push({ t: '/', i }); i++; continue; }
    if (c === '(' || c === ')') { out.push({ t: c, i }); i++; continue; }
    throw new ParseError(`unexpected "${c}"`, i, 'symbol');
  }
  out.push({ t: 'end', i: s.length });
  return out;
}

export class ParseError extends Error {
  constructor(msg, pos, code = 'trailing') { super(msg); this.pos = pos; this.code = code; }
}

// ---------- parser ----------

const V = (n) => ({ k: 'var', n });
export const C0 = { k: '0' };
export const C1 = { k: '1' };
export const add = (a, b) => ({ k: '+', a, b });
export const mul = (a, b) => ({ k: '*', a, b });
export const neg = (a) => ({ k: 'neg', a });
export const inv = (a) => ({ k: 'inv', a });
// a^k as a·(a·(…·a)), as the course defines a² := a·a and a³ := a·a².
const power = (e, k) => (k === 1 ? e : mul(e, power(e, k - 1)));

function parser(tokens) {
  let p = 0;
  const peek = () => tokens[p];
  const next = () => tokens[p++];
  const expect = (t) => {
    if (peek().t !== t) throw new ParseError(`expected "${t}"`, peek().i, 'parenthesis');
    return next();
  };
  const startsAtom = (tk) => ["var", "0", "1", "num", "("].includes(tk.t);

  function atom() {
    const tk = next();
    if (tk.t === 'var') return V(tk.n);
    if (tk.t === '0') return C0;
    if (tk.t === "1") return C1;
    if (tk.t === "num") return { k: "num", v: tk.v };
    if (tk.t === '(') { const e = sum(); expect(')'); return e; }
    throw new ParseError('expected a term', tk.i, 'term');
  }
  function postfix() {
    let e = atom();
    for (;;) {
      const t = peek().t;
      if (t === 'inv') { next(); e = inv(e); }
      else if (t === 'sq') { next(); e = mul(e, e); }
      else if (t === 'cube') { next(); e = mul(e, mul(e, e)); }
      else if (t === 'pow') { const { k } = next(); e = power(e, k); }
      else return e;
    }
  }
  function unary() {
    if (peek().t === '-') { next(); return neg(unary()); }
    return postfix();
  }
  function prod() {
    let e = unary();
    for (;;) {
      if (peek().t === '*') { next(); e = mul(e, unary()); }
      else if (peek().t === '/') {
        next();
        const inverse = inv(unary());
        e = e.k === '1' ? inverse : mul(e, inverse);
      }
      else if (startsAtom(peek())) e = mul(e, postfix());
      else return e;
    }
  }
  function sum() {
    let e = prod();
    for (;;) {
      if (peek().t === '+') { next(); e = add(e, prod()); }
      else if (peek().t === '-') { next(); e = add(e, neg(prod())); }
      else return e;
    }
  }
  function rel(allowMembership = false) {
    const a = sum();
    const t = peek().t;
    if (t === 'eq') { next(); return { k: '=', a, b: sum() }; }
    if (t === 'ne') { next(); return { k: '≠', a, b: sum() }; }
    if (allowMembership && t === 'member') {
      next();
      if (peek().t !== 'field') throw new ParseError('expected the field F', peek().i, 'field');
      next();
      return { k: 'inField', a };
    }
    throw new ParseError('expected a relation', peek().i, 'relation');
  }
  function claim() {
    if (peek().t === 'false') { next(); return { k: 'false' }; }
    let e = rel(true);
    if (e.k === 'inField') return e;
    while (peek().t === 'or') { next(); e = { k: 'or', a: e, b: rel() }; }
    return e;
  }
  return { claim, sum, done: () => peek().t === 'end', pos: () => peek().i };
}

/** Parse an equation, inequation, disjunction, contradiction or field membership claim. */
export function parseClaim(src) {
  const ps = parser(tokenize(src));
  const e = ps.claim();
  if (!ps.done()) throw new ParseError('unexpected text', ps.pos());
  return e;
}

/** Parse a term. Throws ParseError. */
export function parseTerm(src) {
  const ps = parser(tokenize(src));
  const e = ps.sum();
  if (!ps.done()) throw new ParseError('unexpected text', ps.pos());
  return e;
}

/** Parse a law: every letter becomes a pattern variable. */
export function parseLaw(src) {
  const toPv = (e) => {
    if (e.k === 'var') return { k: 'pv', n: e.n };
    const o = { ...e };
    for (const key of ['a', 'b']) if (o[key]) o[key] = toPv(o[key]);
    return o;
  };
  return toPv(parseClaimOrTerm(src));
}

function parseClaimOrTerm(src) {
  try { return parseClaim(src); } catch { return parseTerm(src); }
}

// ---------- printing ----------

const isAtomic = (e) => ["var", "pv", "0", "1", "num"].includes(e.k);

const SUP = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
// k when e is a·(a·(…·a)) with k factors a (k ≥ 2), else 0.
function powerOf(e) {
  if (e.k !== '*') return 0;
  if (same(e.a, e.b)) return 2;
  const k = powerOf(e.b);
  return k && same(e.a, e.b.a) ? k + 1 : 0;
}

/** Unicode, the way the course writes it. */
export function show(e) {
  switch (e.k) {
    case 'var': case 'pv': return e.n;
    case "num": return String(e.v);
    case '0': return '0';
    case '1': return '1';
    case 'neg': return `−${isAtomic(e.a) ? show(e.a) : `(${show(e.a)})`}`;
    case 'inv': return `${isAtomic(e.a) ? show(e.a) : `(${show(e.a)})`}⁻¹`;
    case '+': {
      const l = e.a.k === 'neg' ? `(${show(e.a)})` : show(e.a);
      // a + (−b) is written a − b, as in the course (a − b := a + (−b)).
      if (e.b.k === 'neg') {
        const t = e.b.a;
        return `${l} − ${t.k === '+' || t.k === 'neg' ? `(${show(t)})` : show(t)}`;
      }
      const r = e.b.k === '+' ? `(${show(e.b)})` : show(e.b);
      return `${l} + ${r}`;
    }
    case '*': {
      // a·(a·(…·a)) is the power aᵏ (a² := a·a, a³ := a·a², as in the course).
      const k = powerOf(e);
      if (k > 1) {
        const base = isAtomic(e.a) ? show(e.a) : `(${show(e.a)})`;
        return `${base}${k <= 9 ? SUP[k] : `^${k}`}`;
      }
      const l = e.a.k === '+' || e.a.k === 'neg' ? `(${show(e.a)})` : show(e.a);
      const r = e.b.k === '+' || e.b.k === '*' || e.b.k === 'neg' ? `(${show(e.b)})` : show(e.b);
      return `${l}·${r}`;
    }
    case '=': return `${show(e.a)} = ${show(e.b)}`;
    case '≠': return `${show(e.a)} ≠ ${show(e.b)}`;
    case 'or': return `${show(e.a)} ∨ ${show(e.b)}`;
    case 'false': return '⊥';
    case 'inField': return `${show(e.a)} ∈ F`;
    default: throw new Error(`show: ${e.k}`);
  }
}

/** Lean 4, fully parenthesized, for a context with `F` the field. */
export function lean(e) {
  switch (e.k) {
    case 'var': case 'pv': return e.n;
    case "num": return `(${e.v} : F)`;
    case '0': return '(0 : F)';
    case '1': return '(1 : F)';
    case 'neg': return `(-${lean(e.a)})`;
    case 'inv': return `(${lean(e.a)})⁻¹`;
    case '+': return `(${lean(e.a)} + ${lean(e.b)})`;
    case '*': return `(${lean(e.a)} * ${lean(e.b)})`;
    case '=': return `(${lean(e.a)} = ${lean(e.b)})`;
    case '≠': return `(${lean(e.a)} ≠ ${lean(e.b)})`;
    case 'or': return `(${lean(e.a)} ∨ ${lean(e.b)})`;
    case 'false': return 'False';
    case 'inField': {
      // In the course, existence of the multiplicative inverse includes the nonzero
      // condition and the inverse law. Lean has a total inverse even at zero.
      if (e.a.k === 'inv') {
        const x = lean(e.a.a);
        return `(${x} ≠ (0 : F) ∧ ${x} * ${lean(e.a)} = (1 : F))`;
      }
      return `(${lean(e.a)} ∈ (Set.univ : Set F))`;
    }
    default: throw new Error(`lean: ${e.k}`);
  }
}

// ---------- structure ----------

export function same(x, y) {
  if (x.k !== y.k) return false;
  if (x.k === "var" || x.k === "pv") return x.n === y.n;
  if (x.k === "num") return x.v === y.v;
  if (x.a && !same(x.a, y.a)) return false;
  if (x.b && !same(x.b, y.b)) return false;
  return true;
}

export const childKeys = (e) => (e.b ? ['a', 'b'] : e.a ? ['a'] : []);

/** Every term-position inside `e` (a term or a claim), with the subterm there. */
export function positions(e, path = [], out = []) {
  if (isTerm(e)) out.push([path, e]);
  for (const key of childKeys(e)) positions(e[key], [...path, key], out);
  return out;
}

export function getAt(e, path) {
  return path.reduce((x, key) => x[key], e);
}

export function setAt(e, path, v) {
  if (!path.length) return v;
  const [key, ...rest] = path;
  return { ...e, [key]: setAt(e[key], rest, v) };
}

export function vars(e, out = new Set()) {
  if (e.k === 'var') out.add(e.n);
  for (const key of childKeys(e)) vars(e[key], out);
  return out;
}

/** Match pattern `p` against `e`, extending the substitution `s` (a Map). Returns it or null. */
export function match(p, e, s = new Map()) {
  if (p.k === 'pv') {
    const bound = s.get(p.n);
    if (bound) return same(bound, e) ? s : null;
    const s2 = new Map(s);
    s2.set(p.n, e);
    return s2;
  }
  if (p.k !== e.k) return null;
  if (p.k === "var") return p.n === e.n ? s : null;
  if (p.k === "num") return p.v === e.v ? s : null;
  let cur = s;
  for (const key of childKeys(p)) {
    cur = match(p[key], e[key], cur);
    if (!cur) return null;
  }
  return cur;
}

/** Fill the pattern variables of `p` from `s`. */
export function inst(p, s) {
  if (p.k === 'pv') {
    if (!s.has(p.n)) throw new Error(`unbound ${p.n}`);
    return s.get(p.n);
  }
  const o = { ...p };
  for (const key of childKeys(p)) o[key] = inst(p[key], s);
  return o;
}

/**
 * If `x` and `y` differ only at positions where `x` has `s` and `y` has `t`, return those
 * positions (possibly none if x and y are the same); otherwise null.
 */
export function diffPositions(x, y, s, t, path = [], out = []) {
  if (same(x, y)) return out;
  if (same(x, s) && same(y, t)) { out.push(path); return out; }
  if (x.k !== y.k || (x.k === 'var' && x.n !== y.n)) return null;
  const keys = childKeys(x);
  if (!keys.length) return null;
  for (const key of keys) {
    if (!diffPositions(x[key], y[key], s, t, [...path, key], out)) return null;
  }
  return out;
}

/** `e` with the term at each path replaced by the hole variable `ξ` (for Lean motives). */
export function abstractAt(e, paths) {
  let r = e;
  for (const path of paths) r = setAt(r, path, { k: 'var', n: 'ξ' });
  return r;
}

/** Does `e` contain a numeral 2, 3, …? (Numerals belong to the computation stage.) */
export function hasNum(e) {
  if (e.k === 'num') return true;
  return childKeys(e).some((key) => hasNum(e[key]));
}
