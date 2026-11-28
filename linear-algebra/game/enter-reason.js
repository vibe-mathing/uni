import { checkStep, inferAxioms, REASON } from './rules.js';

/** While typing, recognize a given before trying to justify it as an axiom. */
export function findTypingReason(q, claim, refs, givens, mode) {
  if (q.level < 2) return '';
  if (!refs.length && givens.length && q.allowed.includes('given')
      && checkStep(claim, 'given', [], givens, mode).ok) return 'given';
  return inferAxioms(q, claim, refs, mode);
}

// Only try signatures the row checker supports. It still decides every proposed match.
function acceptsInputs(rule, claim, refs) {
  const n = refs.length;
  if (claim.k === 'false') return rule.kind === 'contra' && n === 2;
  switch (rule.kind) {
    case 'given': case 'evalZn': return n === 0;
    case 'symm': case 'both': return n === 1 && claim.k === '=' && refs[0].claim.k === '=';
    case 'subst': return n === 2;
    case 'elim': return n === 2 && refs.some((r) => r.claim.k === 'or') && refs.some((r) => r.claim.k === '≠');
    case 'thm': return n === (Array.isArray(rule.thm) ? rule.thm[0] : rule.thm).premises.length;
    case 'law': case 'rearrange': return n <= 1;
    case 'trans': return n > 0 && claim.k === '=' && refs.every((r) => r.claim.k === '=');
    case 'calc': return !refs.some((r) => r.claim.k === '≠');
    default: return false;
  }
}

/** Earlier rows are already checked. Explicit citations must be honored as written. */
export function findEnterReason(q, claim, earlier, explicit, givens, mode) {
  if (q.level < 2) return null;
  const allowed = q.allowed.map((id) => REASON[id]);
  function tryRefs(refs) {
    const hit = (reason) => ({ reason, cited: refs.map((r) => r.number) });
    const passes = (id) => checkStep(claim, id, refs, givens, mode).ok;
    if (!refs.length) {
      for (const id of ['given', 'evalZn']) {
        if (q.allowed.includes(id) && passes(id)) return hit(id);
      }
    }
    if (claim.k !== 'false' && (refs.length < 2 || (refs.length === 2 && refs.some((r) => r.claim.k === '≠')))) {
      const axioms = inferAxioms(q, claim, refs, mode);
      if (axioms) return hit(axioms);
    }
    for (const r of allowed) {
      if (r.group === 'axiom' || r.kind === 'given' || r.kind === 'evalZn' || (r.id === 'rearrange' && !mode.free)) continue;
      if (acceptsInputs(r, claim, refs) && passes(r.id)) return hit(r.id);
    }
    return null;
  }
  if (explicit.length) {
    const refs = explicit.map((n) => earlier.find((r) => r.number === n));
    return refs.every(Boolean) ? tryRefs(refs) : null;
  }
  const direct = tryRefs([]);
  if (direct) return direct;
  // Prefer a short justification using the most recent accepted rows.
  for (let j = earlier.length - 1; j >= 0; j--) {
    const hit = tryRefs([earlier[j]]);
    if (hit) return hit;
  }
  for (let j = earlier.length - 1; j >= 1; j--) {
    for (let i = j - 1; i >= 0; i--) {
      const hit = tryRefs([earlier[i], earlier[j]]);
      if (hit) return hit;
    }
  }
  // A transitive chain may span more than two rows. Drop equations outside the chain.
  let chain = earlier.filter((r) => r.claim.k === '=');
  if (claim.k === '=' && chain.length > 2 && q.allowed.includes('trans')
      && checkStep(claim, 'trans', chain, givens, mode).ok) {
    for (const row of chain) {
      const without = chain.filter((r) => r !== row);
      if (checkStep(claim, 'trans', without, givens, mode).ok) chain = without;
    }
    return { reason: 'trans', cited: chain.map((r) => r.number) };
  }
  return null;
}
