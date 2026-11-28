// Polynomials with integer coefficients, for the "computation" reason.
//
// A term becomes a polynomial in atoms: the variables, and each inverse x⁻¹ (an atom of its own,
// as in Lean's `ring`). A claim t = s follows by computation from cited equations uᵢ = vᵢ when
//   t − s = Σ cⱼ · mⱼ · (uᵢⱼ − vᵢⱼ)
// for integers cⱼ and monomials mⱼ. Only integer coefficients are allowed: in a field like ℤ₂,
// 2 = 0, so dividing by a number is not a valid step. Lean checks the same identity with
// `linear_combination Σ cⱼ * mⱼ * hᵢⱼ`.

import { lean } from './expr.js';

// ---------- rationals (BigInt) ----------

const babs = (x) => (x < 0n ? -x : x);
const gcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
const Q = (n, d = 1n) => {
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d) || 1n;
  return { n: n / g, d: d / g };
};
const qadd = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
const qsub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
const qmul = (x, y) => Q(x.n * y.n, x.d * y.d);
const qdiv = (x, y) => Q(x.n * y.d, x.d * y.n);
const qzero = (x) => x.n === 0n;

// ---------- polynomials: Map(monomial key → BigInt) ----------
// A monomial key is its atom keys, sorted, joined by '*'; '' is the constant monomial.

const monoMul = (a, b) => [...(a ? a.split('*') : []), ...(b ? b.split('*') : [])].sort().join('*');

function padd(p, q, s = 1n) {
  const r = new Map(p);
  for (const [m, c] of q) {
    const v = (r.get(m) || 0n) + s * c;
    if (v) r.set(m, v); else r.delete(m);
  }
  return r;
}
function pmul(p, q) {
  let r = new Map();
  for (const [m1, c1] of p) for (const [m2, c2] of q) r = padd(r, new Map([[monoMul(m1, m2), c1 * c2]]));
  return r;
}
const pkey = (p) => [...p].map(([m, c]) => `${c}:${m}`).sort().join('|');

/**
 * Turn a term into a polynomial. `atoms` (a Map) collects each atom's Lean text, so that the
 * multipliers of a linear combination can be printed for Lean.
 */
export function toPoly(e, atoms) {
  switch (e.k) {
    case 'var': atoms.set(e.n, e.n); return new Map([[e.n, 1n]]);
    case '0': return new Map();
    case '1': return new Map([['', 1n]]);
    case 'num': return new Map([['', BigInt(e.v)]]);
    case '+': return padd(toPoly(e.a, atoms), toPoly(e.b, atoms));
    case '*': return pmul(toPoly(e.a, atoms), toPoly(e.b, atoms));
    case 'neg': return padd(new Map(), toPoly(e.a, atoms), -1n);
    case 'inv': {
      const key = `inv[${pkey(toPoly(e.a, atoms))}]`;
      atoms.set(key, `(${lean(e.a)})⁻¹`);
      return new Map([[key, 1n]]);
    }
    default: throw new Error(`toPoly: ${e.k}`);
  }
}

/** The polynomial of an equation t = s, that is t − s. */
export const eqPoly = (claim, atoms) => padd(toPoly(claim.a, atoms), toPoly(claim.b, atoms), -1n);

// All monomials of degree ≤ d in the given atoms.
function monomials(atomKeys, d) {
  let layer = [''];
  const all = [''];
  for (let k = 1; k <= d; k++) {
    const next = new Set();
    for (const m of layer) for (const a of atomKeys) next.add(monoMul(m, a));
    layer = [...next];
    all.push(...layer);
  }
  return [...new Set(all)];
}

/**
 * Find integers cⱼ and monomials mⱼ with target = Σ cⱼ mⱼ hyps[iⱼ]. Tries multipliers of degree
 * 0, then 1, 2 and 3. Returns { terms: [{ c, mono, hyp }] }, or { rational: true } if only a
 * solution with fractions exists (division by a number), or null.
 */
export function combination(target, hyps, atomKeys) {
  if (!target.size) return { terms: [] };
  let rationalOnly = false;
  for (const d of [0, 1, 2, 3]) {
    const monos = monomials(atomKeys, d);
    const cols = [];
    hyps.forEach((h, i) => { for (const m of monos) cols.push({ hyp: i, mono: m, poly: pmul(h, new Map([[m, 1n]])) }); });
    const rowKeys = [...new Set([...target.keys(), ...cols.flatMap((c) => [...c.poly.keys()])])];
    // Augmented matrix over ℚ.
    const M = rowKeys.map((rk) => [...cols.map((c) => Q(c.poly.get(rk) || 0n)), Q(target.get(rk) || 0n)]);
    const n = cols.length;
    const pivots = [];
    let r = 0;
    for (let c = 0; c < n && r < M.length; c++) {
      let p = r;
      while (p < M.length && qzero(M[p][c])) p++;
      if (p === M.length) continue;
      [M[r], M[p]] = [M[p], M[r]];
      const pv = M[r][c];
      M[r] = M[r].map((x) => qdiv(x, pv));
      for (let i = 0; i < M.length; i++) {
        if (i !== r && !qzero(M[i][c])) {
          const f = M[i][c];
          M[i] = M[i].map((x, j) => qsub(x, qmul(f, M[r][j])));
        }
      }
      pivots.push(c);
      r++;
    }
    const consistent = M.every((row) => !row.slice(0, n).every(qzero) || qzero(row[n]));
    if (!consistent) continue;
    const sol = new Array(n).fill(Q(0n));
    pivots.forEach((c, i) => { sol[c] = M[i][n]; });
    if (sol.some((q) => q.d !== 1n)) { rationalOnly = true; continue; }
    return { terms: sol.map((q, j) => ({ c: q.n, mono: cols[j].mono, hyp: cols[j].hyp })).filter((t) => t.c !== 0n) };
  }
  return rationalOnly ? { rational: true } : null;
}

/** Lean text of a linear combination, for `linear_combination`. */
export function leanCombination(terms, hypNames, atoms) {
  if (!terms.length) return null;
  return terms.map(({ c, mono, hyp }) => {
    const factors = mono ? mono.split('*').map((a) => atoms.get(a)) : [];
    return [`(${c} : F)`, ...factors, hypNames[hyp]].join(' * ');
  }).join(' + ');
}

// Check that a found combination is right (used by the tests).
export function verifyCombination(target, hyps, terms) {
  let sum = new Map();
  for (const { c, mono, hyp } of terms) sum = padd(sum, pmul(hyps[hyp], new Map([[mono, c]])));
  return pkey(sum) === pkey(target);
}
