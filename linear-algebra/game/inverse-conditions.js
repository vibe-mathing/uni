import { C0, childKeys, hasNum, lean, same, show } from './expr.js';

const no = (he, en) => ({ ok: false, msg: { he, en } });

// Only checked rows belong here. A raw given about membership alone is not
// evidence that a division is defined. An inverse-membership row certified
// by fieldMember carries its denominator's nonzero proof as its first conjunct.
export function inverseNonzeroRows(verified) {
  const rows = [];
  for (const row of verified) {
    const c = row.claim;
    if (c.k === '≠') {
      if (c.b.k === '0') rows.push(row);
      else if (c.a.k === '0') rows.push({ name: `(${row.name}).symm`, claim: { k: '≠', a: c.b, b: C0 } });
    } else if (c.k === 'inField' && c.a.k === 'inv' && row.certifiedInverse) {
      rows.push({ name: `(${row.name}).1`, claim: { k: '≠', a: c.a.a, b: C0 } });
    }
  }
  return rows;
}

export function inverseBases(expr, found = []) {
  for (const key of childKeys(expr)) inverseBases(expr[key], found);
  if (expr.k === 'inv' && !found.some(term => same(term, expr.a))) found.push(expr.a);
  return found;
}

// Evaluate only closed integer expressions in the question's explicit Z/nZ.
// An abstract field can have positive characteristic even when no n is named.
function residue(e, n) {
  if (e.k === '0' || e.k === '1') return BigInt(e.k) % n;
  if (e.k === 'num') return BigInt(e.v) % n;
  if (!['neg', '+', '*'].includes(e.k)) return null;
  const a = residue(e.a, n);
  if (a === null) return null;
  if (e.k === 'neg') return (n - a) % n;
  const b = residue(e.b, n);
  if (b === null) return null;
  return (e.k === '+' ? a + b : a * b) % n;
}

function impossibleInverse(term, opts) {
  const n = opts.mod ? BigInt(opts.mod) : null;
  const value = n ? residue(term, n) : null;
  if (term.k === '0' || value === 0n) {
    return no('אין הופכי כפלי לאפס.', 'Zero has no multiplicative inverse.');
  }
  if (value !== null && opts.assume) {
    let a = value, b = n;
    while (b) [a, b] = [b, a % b];
    if (a !== 1n) return no('האיבר הזה אינו הפיך בחוג הנתון.', 'This element is not a unit in the given ring.');
  }
  return null;
}

function missing(term) {
  const x = show(term);
  return { ...no(`לפני השימוש בהופכי הוכיחו ש־⁦${x} ≠ 0⁩ או שההופכי הכפלי שלו קיים בשדה.`,
    `Before using the inverse, establish ${x} ≠ 0 or establish that its multiplicative inverse exists in the field.`),
    issue: 'citation', nonzero: term, inverseUse: true };
}

export function missingInverseCondition(claim, verified = [], givens = [], opts = {}) {
  const bases = inverseBases(claim);
  if (!bases.length) return null;
  const proofs = inverseNonzeroRows(verified);
  for (const term of bases) {
    const impossible = impossibleInverse(term, opts);
    if (impossible) return impossible;
    if (term.k !== '1' && !proofs.some(r => same(r.claim.a, term))) return missing(term);
  }
  return null;
}

export function checkFieldMember(claim, cited = [], verified = [], givens = [], opts = {}) {
  if (claim.k !== 'inField') return no('כתבו טענת שייכות לשדה.', 'Enter a claim of field membership.');
  if (opts.ctx === 'axioms' && hasNum(claim)) return no('מספרים החל מ־2 שייכים לשלב החשבון.', 'Numerals from 2 are introduced at the computation stage.');
  const bases = inverseBases(claim);
  const explicit = inverseNonzeroRows(cited);
  if (cited.length && (explicit.length !== cited.length || explicit.some(r => !bases.some(t => same(t, r.claim.a))))) {
    return { ...no('הפנו לשורה המוכיחה את תנאי הקיום של ההופכי הזה.', 'Cite a row establishing the condition for this inverse.'), issue: 'citation' };
  }
  const evidence = [...explicit, ...inverseNonzeroRows(verified)];
  const givenNonzero = inverseNonzeroRows(givens.filter(g => g.claim.k === '≠'));
  let proof;
  for (const term of bases) {
    const impossible = impossibleInverse(term, opts);
    if (impossible) return impossible;
    proof = evidence.find(r => same(r.claim.a, term))?.name;
    if (!proof && claim.a.k === 'inv' && same(claim.a.a, term)) {
      proof = givenNonzero.find(r => same(r.claim.a, term))?.name;
    }
    if (!proof && term.k === '1') proof = 'h.zero_ne_one.symm';
    if (!proof) return missing(term);
  }
  if (claim.a.k !== 'inv') return { ok: true, lean: 'Set.mem_univ _' };
  const term = claim.a.a;
  const identity = `hinv ${lean(term)} ${proof}`;
  return { ok: true, lean: `⟨${proof}, ${identity}⟩`, certifiedInverse: true };
}
