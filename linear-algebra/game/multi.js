// Several laws in one row, with the bookkeeping free.
//
// The rule a row must meet: the student lists up to N laws (axioms or proved identities, N set
// per question, 3 by default). The claim must follow by applying each listed law exactly once,
// in any order; a law listed twice is applied twice. One application is one instance of the
// law, at one place or at every place where that instance appears.
//
// Bookkeeping is free and never counted: the order and brackets of sums and products
// (commutativity, associativity) and the neutral elements (0 in sums, 1 in products). The
// search works on a flat form, where sums and products are sorted lists without 0s and 1s, so
// a law matches inside b + (−a) + a + 0 as well as in a + (−a). It searches from both ends (the
// cited row or the left side, and the claim or the right side) and looks for a meeting point
// that uses each listed law exactly once.
//
// With the help switched off (`withStrict`), the flat form keeps every sum and product as it is
// written, so laws match only literally and no bookkeeping is free.
//
// Every accepted row gets an exact Lean proof: a chain of `congrArg` steps, one per law, joined
// by bookkeeping steps (`ac_rfl`, and `simp only` for the 0s and 1s). `collectHelp` reports
// which bookkeeping the accepted proof used, so the screen can tell the student.

import { lean, same, setAt, inst, abstractAt } from './expr.js';

const AC = new Set(['+', '*']);
const TERM = new Set(['var', '0', '1', 'num', '+', '*', 'neg', 'inv']);

// ---------- modes ----------

let STRICT = false;
let orderedOps = new Set();
let explicitUnits = new Set();
const ordered = op => STRICT || orderedOps.has(op);
/** Preserve the structure needed to witness a named law, even with tidy help on. */
export function withStrict(strict, fn, named = []) {
  const old = [STRICT, orderedOps, explicitUnits];
  STRICT = strict;
  orderedOps = new Set();
  explicitUnits = new Set();
  for (const id of named) {
    if (id === 'ax1' || id === 'ax2') orderedOps.add('+');
    if (id === 'ax5' || id === 'ax6') orderedOps.add('*');
    if (id === 'ax3' || id === 'zeroAdd') explicitUnits.add('+');
    if (id === 'ax7' || id === 'mulOne') explicitUnits.add('*');
  }
  try { return fn(); } finally { [STRICT, orderedOps, explicitUnits] = old; }
}

let MOD = 0;
/**
 * Run fn in ℤₙ (n ≥ 2): sums and products of numerals are then calculated mod n as part of the
 * bookkeeping (5·3·x = x in ℤ₇). n = 0: an ordinary field, numerals are not calculated.
 */
export function withMod(n, fn) {
  const old = MOD;
  MOD = n || 0;
  try { return fn(); } finally { MOD = old; }
}

let HELP = null;
/** Run fn and return [its result, the set of bookkeeping kinds its proofs used]. */
export function collectHelp(fn) {
  const old = HELP;
  HELP = new Set();
  try {
    const r = fn();
    return [r, HELP];
  } finally {
    HELP = old;
  }
}

// ---------- the flat form ----------

const KEYS = new WeakMap();
/** A string that is the same for two flat forms exactly when they are equal. */
export function fkey(f) {
  let k = KEYS.get(f);
  if (k) return k;
  switch (f.k) {
    case '+': case '*': k = `${f.k}[${f.items.map(fkey).join(',')}]`; break;
    case 'var': k = `v:${f.n}`; break;
    case 'num': k = `n:${f.v}`; break;
    case '0': case '1': case 'false': k = f.k; break;
    default: k = `${f.k}(${fkey(f.a)}${f.b ? `,${fkey(f.b)}` : ''})`;
  }
  KEYS.set(f, k);
  return k;
}
const cmp = (x, y) => (fkey(x) < fkey(y) ? -1 : fkey(x) > fkey(y) ? 1 : 0);

// A sum or product of these items (nested ones of the same kind are merged).
function node(op, items) {
  const out = [];
  for (const it of items) if (it.k === op) out.push(...it.items); else out.push(it);
  if (out.length === 1) return out[0];
  return { k: op, items: out.sort(cmp) };
}

/**
 * A term or claim in flat form: sums and products as sorted lists, with every 0 in a sum and
 * every 1 in a product left out. In strict mode, sums and products stay as written.
 */
export function flat(e) {
  if (AC.has(e.k)) {
    const unit = e.k === '+' ? '0' : '1';
    const keepUnit = STRICT || explicitUnits.has(e.k);
    if (ordered(e.k)) {
      const a = flat(e.a), b = flat(e.b);
      if (!keepUnit && a.k === unit) return b;
      if (!keepUnit && b.k === unit) return a;
      return { k: e.k, items: [a, b] };
    }
    const items = [];
    const go = (x) => {
      if (x.k === e.k) { go(x.a); go(x.b); return; }
      const f = flat(x);
      if (f.k === e.k) items.push(...f.items);
      else if (keepUnit || f.k !== unit) items.push(f);
    };
    go(e);
    const kept = MOD && !keepUnit ? foldNumerals(e.k, items) : items;
    if (!kept.length) return { k: unit };
    if (kept.length === 1) return kept[0];
    return { k: e.k, items: kept.sort(cmp) };
  }
  const o = { ...e };
  if (e.a) o.a = flat(e.a);
  if (e.b) o.b = flat(e.b);
  return o;
}

// In ℤₙ: the numerals among the items of a sum (or product) become one numeral, their sum (or
// product) mod n; a sum's 0 and a product's 1 are left out, a product's 0 stays (0·x = 0 is a
// law, not arithmetic).
const numVal = (f) => (f.k === '0' ? 0 : f.k === '1' ? 1 : f.k === 'num' ? f.v : null);
const numeral = (v) => (v === 0 ? { k: '0' } : v === 1 ? { k: '1' } : { k: 'num', v });
function foldNumerals(op, items) {
  const nums = items.filter((x) => numVal(x) !== null);
  if (!nums.length) return items;
  const rest = items.filter((x) => numVal(x) === null);
  const v = nums.reduce((acc, x) => (op === '+' ? acc + numVal(x) : acc * numVal(x)) % MOD, op === '+' ? 0 : 1);
  const unit = op === '+' ? 0 : 1;
  return v === unit ? rest : [...rest, numeral(v)];
}

/** Back to an ordinary term, sums and products grouped to the left. */
export function unflat(f) {
  if (AC.has(f.k)) return f.items.map(unflat).reduce((acc, x) => ({ k: f.k, a: acc, b: x }));
  const o = { ...f };
  if (f.a) o.a = unflat(f.a);
  if (f.b) o.b = unflat(f.b);
  return o;
}

// Where item i of an n-item sum or product sits in its left-grouped form.
const itemPath = (n, i) => (i === 0 ? Array(n - 1).fill('a') : [...Array(n - 1 - i).fill('a'), 'b']);

// ---------- matching up to bookkeeping ----------

// Every way the law pattern p (with pattern variables) matches the flat term t. With `units`,
// a sum pattern may also take 0 for one part and a product pattern 1 (b = b + 0, b = 1·b):
// used for the premises of theorems, not for the law search, where it would only add detours.
function amatch(p, t, σ, out, units = false) {
  if (p.k === 'pv') {
    const b = σ.get(p.n);
    if (b) { if (fkey(b) === fkey(t)) out.push(σ); return; }
    const s2 = new Map(σ);
    s2.set(p.n, t);
    out.push(s2);
    return;
  }
  if (AC.has(p.k)) {
    if (ordered(p.k)) {
      if (t.k !== p.k) return;
      const mids = [];
      amatch(p.a, t.items[0], σ, mids);
      for (const s of mids) amatch(p.b, t.items[1], s, out);
      return;
    }
    const items = t.k === p.k ? t.items : [t];
    const n = items.length;
    const lo = units ? 0 : 1;
    const hi = units ? (1 << n) : (1 << n) - 1;
    if (t.k !== p.k && !units) return;
    for (let mask = lo; mask < hi; mask++) {
      const l = [];
      const r = [];
      items.forEach((x, i) => ((mask >> i) & 1 ? l : r).push(x));
      const unit = { k: p.k === '+' ? '0' : '1' };
      const mids = [];
      amatch(p.a, l.length ? node(p.k, l) : unit, σ, mids, units);
      for (const s of mids) amatch(p.b, r.length ? node(p.k, r) : unit, s, out, units);
    }
    return;
  }
  if (p.k !== t.k) return;
  if (p.k === 'var') { if (p.n === t.n) out.push(σ); return; }
  if (p.k === 'num') { if (p.v === t.v) out.push(σ); return; }
  if (p.k === '0' || p.k === '1') { out.push(σ); return; }
  const mids = [];
  amatch(p.a, t.a, σ, mids, units);
  if (!p.b) { out.push(...mids); return; }
  for (const s of mids) amatch(p.b, t.b, s, out, units);
}

const popcount = (m) => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };

// Every place where pattern p matches inside the flat state f: { path, U, σ }, with U the items
// of a sum or product that form the match (null: the whole node).
function redexes(f, p, path = [], out = []) {
  if (TERM.has(f.k)) {
    if (AC.has(f.k) && p.k === f.k && !ordered(f.k)) {
      const n = f.items.length;
      for (let mask = 3; mask < (1 << n); mask++) {
        if (popcount(mask) < 2) continue;
        const U = [];
        f.items.forEach((_, i) => { if ((mask >> i) & 1) U.push(i); });
        const whole = U.length === n;
        const σs = [];
        amatch(p, whole ? f : node(f.k, U.map((i) => f.items[i])), new Map(), σs);
        for (const σ of σs) out.push({ path, U: whole ? null : U, σ });
      }
    } else if (!AC.has(f.k) || ordered(f.k)) {
      const σs = [];
      amatch(p, f, new Map(), σs);
      for (const σ of σs) out.push({ path, U: null, σ });
    }
  }
  if (AC.has(f.k)) f.items.forEach((x, i) => redexes(x, p, [...path, i], out));
  else for (const key of ['a', 'b']) if (f[key]) redexes(f[key], p, [...path, key], out);
  return out;
}

// The ordinary form of the flat state f with the match at (fpath, U) written out as the given
// term, so that a law can be applied there by congrArg. Returns { term, at }.
function writeOut(f, fpath, U, redex, bpath = []) {
  if (!fpath.length) {
    if (!U) return { term: redex, at: bpath };
    const rest = f.items.filter((_, i) => !U.includes(i));
    return { term: { k: f.k, a: redex, b: unflat(node(f.k, rest)) }, at: [...bpath, 'a'] };
  }
  const [step, ...more] = fpath;
  if (AC.has(f.k)) {
    const n = f.items.length;
    const inner = writeOut(f.items[step], more, U, redex, [...bpath, ...itemPath(n, step)]);
    const bins = f.items.map((x, i) => (i === step ? inner.term : unflat(x)));
    return { term: bins.reduce((acc, x) => ({ k: f.k, a: acc, b: x })), at: inner.at };
  }
  const o = { ...f };
  for (const key of ['a', 'b']) if (f[key] && key !== step) o[key] = unflat(f[key]);
  const inner = writeOut(f[step], more, U, redex, [...bpath, step]);
  o[step] = inner.term;
  return { term: o, at: inner.at };
}

// ---------- what bookkeeping a step used ----------

// How many 0s stand directly in a sum, and 1s directly in a product.
const units = (e, u, op) => {
  let n = 0;
  if (e.k === op && (e.a.k === u || e.b.k === u)) n += (e.a.k === u) + (e.b.k === u);
  for (const key of ['a', 'b']) if (e[key]) n += units(e[key], u, op);
  return n;
};
// e without the 0s of its sums and the 1s of its products, keeping the order as written.
const dropUnits = (e) => {
  const o = { ...e };
  for (const key of ['a', 'b']) if (e[key]) o[key] = dropUnits(e[key]);
  if (o.k === '+') { if (o.a.k === '0') return o.b; if (o.b.k === '0') return o.a; }
  if (o.k === '*') { if (o.a.k === '1') return o.b; if (o.b.k === '1') return o.a; }
  return o;
};
/** The kinds of bookkeeping that turn x into y: 'order', 'zero', 'one'. */
export function helpKinds(x, y) {
  const out = [];
  if (units(x, '0', '+') !== units(y, '0', '+')) out.push('zero');
  if (units(x, '1', '*') !== units(y, '1', '*')) out.push('one');
  if (!same(dropUnits(x), dropUnits(y)) || !out.length) out.push('order');
  return out;
}

// ---------- Lean ----------

// x = y when they differ only by bookkeeping (order, brackets, 0 in sums, 1 in products; in
// ℤₙ also the arithmetic of numerals, which `reduce_mod_char` does).
const TIDY = 'first | ac_rfl | (simp only [h.add_zero, h.zero_add, h.one_mul, h.mul_one] <;> ac_rfl)';
const TIDY_MOD = `${TIDY} | (ring_nf <;> reduce_mod_char)`;
export function bridge(x, y) {
  if (same(x, y)) return null;
  if (HELP) {
    // Did the step need ℤₙ arithmetic? Then that is the help to name.
    const arith = MOD && withMod(0, () => nkey(x) !== nkey(y));
    for (const k of arith ? ['arith'] : helpKinds(x, y)) HELP.add(k);
  }
  return `(by ${MOD ? TIDY_MOD : TIDY} : ${lean({ k: '=', a: x, b: y })})`;
}
/** A key that is the same for two terms or claims exactly when they differ only by bookkeeping. */
export const nkey = (e) => fkey(flat(e));
/**
 * Every way the pattern p (with pattern variables) matches e up to bookkeeping: Maps to terms.
 * The arithmetic of ℤₙ is left out here, so that 2 + 3 = 0 in ℤ₅ still reads as x + y = 0.
 */
export function matchAll(p, e, σ = new Map()) {
  return withMod(0, () => {
    const out = [];
    const σf = new Map([...σ].map(([k, v]) => [k, flat(v)]));
    amatch(p, flat(e), σf, out, true);
    return out.map((s) => new Map([...s].map(([k, v]) => [k, unflat(v)])));
  });
}
// Links are law steps (Lean text) or bookkeeping steps ({ x, y }), turned into Lean only for
// the chain that is finally used.
const compose = (links) => {
  const ls = links.map((l) => (l && typeof l === 'object' ? bridge(l.x, l.y) : l)).filter(Boolean);
  if (!ls.length) return null;
  return ls.slice(1).reduce((acc, l) => `(${acc}).trans (${l})`, ls[0]);
};
const varsOf = (p, out = new Set()) => {
  if (p.k === 'pv') out.add(p.n);
  for (const key of ['a', 'b']) if (p[key]) varsOf(p[key], out);
  return out;
};

// ---------- the search ----------

/**
 * The ways a law (from REASONS: { l, r, lean, cond }) can be used, in the directions that are
 * allowed: the side we match must contain every pattern variable of the other side, and must
 * not be a lone variable (x → x + 0 is the other side's x + 0 → x).
 */
function directions(lw) {
  const out = [];
  for (const fwd of [true, false]) {
    const from = fwd ? lw.l : lw.r;
    const to = fwd ? lw.r : lw.l;
    if (from.k === 'pv') continue;
    const fv = varsOf(from);
    if ([...varsOf(to)].some((v) => !fv.has(v))) continue;
    out.push({ from, to, fwd, lw });
  }
  return out;
}

// All states one use of `uses` (the directions of one listed law) away from `st`.
function step(st, uses, ctx) {
  const out = [];
  const seen = new Set();
  for (const d of uses) {
    for (const rdx of redexes(st.flat, d.from)) {
      const σBin = new Map([...rdx.σ].map(([k, v]) => [k, unflat(v)]));
      let s0;
      let t0;
      try { s0 = inst(d.from, σBin); t0 = inst(d.to, σBin); } catch { continue; }
      let hx = null;
      if (d.lw.cond) {
        const c = rdx.σ.get(d.lw.cond);
        const row = ctx.neRows.find((r) => r.claim.k === '≠' && r.claim.b.k === '0' && fkey(flat(r.claim.a)) === fkey(c));
        if (!row) { ctx.missingCond = c; continue; }
        hx = row.name;
      }
      const sym = (S) => Object.fromEntries([...S].map(([k, v]) => [k, lean(v)]));
      const e0 = d.lw.lean(sym(σBin), hx);
      const e = d.fwd ? `(${e0})` : `(${e0}).symm`;
      const instKey = fkey(flat(s0));
      // Apply at this place; then, as a variant, also at every other place with the same instance.
      let cur = { bin: st.bin, flat: st.flat };
      let links = [];
      let fpath = rdx.path;
      let U = rdx.U;
      for (let round = 0; round < 8; round++) {
        const w = writeOut(cur.flat, fpath, U, s0);
        const after = setAt(w.term, w.at, t0);
        const motive = w.at.length ? `congrArg (fun (ξ : F) => ${lean(abstractAt(w.term, [w.at]))}) ${e}` : e;
        links = [...links, { x: cur.bin, y: w.term }, motive];
        cur = { bin: after, flat: flat(after) };
        const k = fkey(cur.flat);
        if (k === fkey(st.flat)) break;
        if (!seen.has(k)) { seen.add(k); out.push({ ...cur, links }); }
        const again = redexes(cur.flat, d.from).find((r) => {
          const σb = new Map([...r.σ].map(([kk, v]) => [kk, unflat(v)]));
          try { return fkey(flat(inst(d.from, σb))) === instKey; } catch { return false; }
        });
        if (!again) break;
        fpath = again.path;
        U = again.U;
      }
    }
  }
  return out;
}

const LIMIT = 6000;

// Breadth-first from `start`, using any listed laws not used yet. Returns the visited nodes.
// A law listed twice: one end takes its copies from the front of the list, the other end from
// the back, so the two ends never take the same copy and no state is found twice.
function grow(start, laws, ctx, front) {
  const n = laws.length;
  const root = { bin: start, flat: flat(start), mask: 0, parent: null, links: [] };
  const all = [root];
  const seen = new Set([`0|${fkey(root.flat)}`]);
  let frontier = [root];
  for (let depth = 0; depth < n && all.length < LIMIT; depth++) {
    const next = [];
    for (const nd of frontier) {
      for (let i = 0; i < n; i++) {
        if ((nd.mask >> i) & 1) continue;
        const skipped = (j) => laws[j].id === laws[i].id && !((nd.mask >> j) & 1);
        if (front ? laws.some((_, j) => j < i && skipped(j)) : laws.some((_, j) => j > i && skipped(j))) continue;
        for (const s of step(nd, laws[i].uses, ctx)) {
          const mask = nd.mask | (1 << i);
          const k = `${mask}|${fkey(s.flat)}`;
          if (seen.has(k)) continue;
          seen.add(k);
          const child = { bin: s.bin, flat: s.flat, mask, parent: nd, links: s.links };
          all.push(child);
          next.push(child);
          if (all.length >= LIMIT) break;
        }
      }
    }
    frontier = next;
  }
  return all;
}

const chainTo = (nd) => {
  const links = [];
  for (let x = nd; x.parent; x = x.parent) links.unshift(...x.links);
  return links;
};

/**
 * Find a proof that `from` equals `to` (two terms, or two claims) using each law in `laws`
 * exactly once, with the bookkeeping free (unless in strict mode). `laws` are { id, uses }
 * (uses: its directions). Returns the Lean proof of from = to, or null.
 */
export function connect(from, to, laws, ctx) {
  const full = (1 << laws.length) - 1;
  const A = grow(from, laws, ctx, true);
  const B = grow(to, laws, ctx, false);
  const byKey = new Map();
  for (const b of B) {
    const k = fkey(b.flat);
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(b);
  }
  for (const a of A) {
    for (const b of byKey.get(fkey(a.flat)) || []) {
      if ((a.mask & b.mask) || (a.mask | b.mask) !== full) continue;
      const back = compose(chainTo(b));
      return compose([...chainTo(a), { x: a.bin, y: b.bin }, back ? `(${back}).symm` : null]) || 'rfl';
    }
  }
  return null;
}

/** The directions in which each law of a reason can be used. */
export const usesOf = (reason) => reason.laws.flatMap(directions);

// Suggest short axiom chains while typing. Search both ends with the same rewrites used
// by connect(). These limits apply only to discovery; manually entered reasons use connect().
export function discoverLaws(from, to, reasons, neRows, limit) {
  const choices = reasons.map((r) => ({ id: r.id, uses: usesOf(r) }));
  const side = (bin) => {
    const first = { bin, flat: flat(bin), ids: [] };
    return { frontier: [first], seen: new Map([[fkey(first.flat), []]]) };
  };
  let left = side(from), right = side(to);
  const ctx = { neRows };
  let depth = 0;
  while (depth < limit && left.frontier.length) {
    const next = [];
    for (const current of left.frontier) {
      for (const rule of choices) {
        for (const state of step(current, rule.uses, ctx)) {
          const key = fkey(state.flat);
          if (left.seen.has(key)) continue;
          const ids = [...current.ids, rule.id];
          const other = right.seen.get(key);
          if (other) return [...ids, ...other].join(',');
          if (next.length >= 32) continue;
          left.seen.set(key, ids);
          next.push({ ...state, ids });
        }
      }
    }
    left.frontier = next;
    // A side with no new rewrites used no proof step. The other side can still
    // reach it within the limit, e.g. by pulling out two signs and cancelling them.
    if (next.length) depth++;
    if (right.frontier.length) [left, right] = [right, left];
  }
  return '';
}
