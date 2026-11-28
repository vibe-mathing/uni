import { same, show, positions, setAt, match, inst } from './expr.js';
import { withMod } from './multi.js';
import { missingInverseCondition } from './inverse-conditions.js';
import { checkStep, inferAxioms, inferLaws, REASON, transPath, dropCase } from './rules.js';

/** While typing, recognize a given before trying to justify it as an axiom. */
export function findTypingReason(q, claim, refs, givens, mode) {
  if (q.level < 2) return '';
  if (!refs.length && givens.length && q.allowed.includes('given')
      && checkStep(claim, 'given', [], givens, mode).ok) return 'given';
  if (claim.k === 'inField') return q.allowed.includes('fieldMember') && checkStep(claim, 'fieldMember', refs, givens, mode).ok ? 'fieldMember' : '';
  return inferAxioms(q, claim, refs, { ...mode, givens });
}

// Only try signatures the row checker supports. It still decides every proposed match.
function acceptsInputs(rule, claim, refs) {
  const n = refs.length;
  if (claim.k === 'false') return rule.kind === 'contra' && n === 2;
  switch (rule.kind) {
    case 'given': case 'evalZn': return n === 0;
    case 'symm': return n === 1 && claim.k === '=' && refs[0].claim.k === '=';
    case 'both': return claim.k === '=' && refs.filter(r => r.claim.k === '=').length === 1;
    case 'subst': return n === 2;
    case 'elim': return n === 2 && refs.some((r) => r.claim.k === 'or') && refs.some((r) => r.claim.k === '≠' || r.certifiedInverse);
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
  mode = { ...mode, verified: mode.verified ?? earlier, givens, explicitInverse: true };
  if (claim.k !== 'inField' && missingInverseCondition(claim, mode.verified, givens, mode)) return null;
  const allowed = q.allowed.map((id) => REASON[id]);
  function tryRefs(refs) {
    const hit = (reason) => ({ reason, cited: refs.map((r) => r.number) });
    const passes = (id) => checkStep(claim, id, refs, givens, mode).ok;
    if (!refs.length) {
      for (const id of ['given', 'evalZn']) {
        if (q.allowed.includes(id) && passes(id)) return hit(id);
      }
    }
    if (claim.k === 'inField') return q.allowed.includes('fieldMember') && passes('fieldMember') ? hit('fieldMember') : null;
    if (refs.length === 1 && q.allowed.includes('symm') && passes('symm')) return hit('symm');
    if (claim.k !== 'false' && (refs.length < 2 || (refs.length === 2 && refs.some((r) => r.claim.k === '≠' || r.claim.k === 'inField')))) {
      const laws = inferLaws(q, claim, refs, mode);
      if (laws) return hit(laws);
    }
    for (const r of allowed) {
      if (r.group === 'axiom' || r.kind === 'given' || r.kind === 'evalZn' || (r.id === 'rearrange' && !mode.free)) continue;
      if (acceptsInputs(r, claim, refs) && passes(r.id)) return hit(r.id);
    }
    return null;
  }
  const chainThrough = refs => {
    if (claim.k !== '=' || !q.allowed.includes('trans')) return null;
    const path = withMod(mode.mod, () => transPath(claim, refs.filter(r => r.claim.k === '='), mode.free));
    if (!path || path.length < 2 || path.length > 5) return null;
    const used = path.map(s => s.row);
    return checkStep(claim, 'trans', used, givens, mode).ok ? {reason: 'trans', cited: used.map(r => r.number)} : null;
  };
  if (explicit.length) {
    const refs = explicit.map((n) => earlier.find((r) => r.number === n));
    return refs.every(Boolean) ? tryRefs(refs) : null;
  }
  const direct = tryRefs([]);
  if (direct) return direct;
  const chain = chainThrough(earlier);
  if (chain) return chain;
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
  if (q.allowed.includes('calc') && claim.k === '=') {
    const eqs = earlier.filter(r => r.claim.k === '=');
    for (let k = 2; k < eqs.length; k++) for (let j = 1; j < k; j++) for (let i = 0; i < j; i++) {
      const refs = [eqs[i], eqs[j], eqs[k]];
      if (checkStep(claim, 'calc', refs, givens, mode).ok) return {reason: 'calc', cited: refs.map(r => r.number)};
    }
  }
  return null;
}

// Work backwards from the student's claim. Each edge is an ordinary checker step,
// and any direct reason (including a theorem or a transitive chain) can start it.
function* predecessors(q, goal, earlier) {
  if (goal.k === '=' && goal.a.k === goal.b.k) {
    const op = goal.a.k, id = op === '+' ? 'addBoth' : op === '*' ? 'mulBoth' : null;
    if (id && q.allowed.includes(id)) {
      for (const [sameSide, changed] of [['a','b'], ['b','a']]) {
        if (same(goal.a[sameSide], goal.b[sameSide])) {
          yield {claim: {k:'=', a:goal.a[changed], b:goal.b[changed]}, reason:id, extra:[]};
        }
      }
    }
  }
  if (q.allowed.includes('subst')) {
    const terms = positions(goal);
    for (const row of earlier) {
      if (row.claim.k !== '=' || same(row.claim.a, row.claim.b)) continue;
      for (const [from,to] of [[row.claim.a,row.claim.b],[row.claim.b,row.claim.a]]) {
        const sites = terms.filter(([,term]) => same(term, from));
        let all = goal;
        for (const [path] of sites) {
          yield {claim:setAt(goal,path,to), reason:'subst', extra:[row.number]};
          all = setAt(all,path,to);
        }
        if (sites.length > 1) yield {claim:all, reason:'subst', extra:[row.number]};
      }
    }
  }
}

// Conditional theorems and case elimination can generate intermediate facts that
// do not appear as subexpressions of the goal. Keep their premises in the proof.
function forwardPlan(q, goal, refs, explicit, givens, mode, rowNumber, limit) {
  const theorems = q.allowed.map(id => REASON[id]).filter(r => r.kind === 'thm');
  const queue = refs.map(row => ({row, plan:[]}));
  const seen = new Set(refs.map(row => show(row.claim)));
  for (let i = 0; i < queue.length; i++) {
    const {row, plan} = queue[i];
    if (plan.length === limit) continue;
    const candidates = [];
    for (const rule of theorems) {
      for (const form of [].concat(rule.thm)) {
        const [first, second] = form.premises;
        if (!first || form.premises.length > 2) continue;
        const pairs = second ? refs.flatMap(other => [[row,other],[other,row]]) : [[row]];
        for (const inputs of pairs) {
          let bindings = match(first,inputs[0].claim);
          if (bindings && second) bindings = match(second,inputs[1].claim,bindings);
          if (bindings) candidates.push({claim:inst(form.concl,bindings), id:rule.id, inputs});
        }
      }
    }
    if (q.allowed.includes('elim') && row.claim.k === 'or') {
      for (const ne of refs.filter(r => r.claim.k === '≠')) {
        for (const next of dropCase(row.claim,row.name,ne.claim,ne.name))
          candidates.push({claim:next.claim,id:'elim',inputs:[row,ne]});
      }
    }
    for (const {claim,id,inputs} of candidates) {
      const text = show(claim);
      if (seen.has(text) || !checkStep(claim,id,inputs,givens,mode).ok) continue;
      const steps = [...plan,{reason:id, claim:text, cited:inputs.map(r => r.number)}];
      if (same(claim,goal) && explicit.every(n => steps.some(step => step.cited.includes(n)))) return steps;
      seen.add(text);
      if (steps.length < limit && queue.length < refs.length+64) {
        const n = rowNumber+steps.length-1;
        queue.push({row:{claim,name:'r'+n,number:n},plan:steps});
      }
    }
  }
  return null;
}

export function findReasonPlan(q, goal, earlier, explicit, givens, mode, rowNumber) {
  if (q.level < 2) return null;
  mode = { ...mode, verified: earlier, givens };
  if (goal.k !== 'inField' && missingInverseCondition(goal, earlier, givens, mode)) return null;
  const hit = findEnterReason(q, goal, earlier, explicit, givens, mode);
  const direct = hit ? [{...hit, claim:show(goal)}] : null;
  if (goal.k === 'inField') return direct;
  if (direct && hit.reason !== 'calc') return direct;
  if (!mode.multi || mode.perRow < 2 || positions(goal).length > 48) return direct;
  const refs = explicit.length ? explicit.map(n => earlier.find(r => r.number === n)) : earlier;
  if (refs.some(r => !r)) return null;
  const limit = Math.min(3, mode.perRow);
  // Prefer the actual operations on both sides when the student's notation shows them.
  function unwrap(target, depth) {
    const base = refs.find(r => same(target,r.claim));
    if (base) return {plan:[], row:base};
    if (!depth || target.k !== '=' || target.a.k !== target.b.k) return null;
    const op = target.a.k;
    const id = op === '+' ? 'addBoth' : op === '*' ? 'mulBoth' : '';
    if (!id || !q.allowed.includes(id)) return null;
    for (const [fixed,changed] of [['a','b'],['b','a']]) {
      if (!same(target.a[fixed],target.b[fixed])) continue;
      const prev = unwrap({k:'=', a:target.a[changed], b:target.b[changed]}, depth-1);
      if (!prev || !checkStep(target,id,[prev.row],givens,mode).ok) continue;
      const plan = [...prev.plan, {claim:show(target), reason:id, cited:[prev.row.number]}];
      const n = rowNumber+plan.length-1;
      return {plan, row:{claim:target,number:n,name:'r'+n}};
    }
    return null;
  }
  const wrapped = unwrap(goal,limit);
  if (wrapped?.plan.length && explicit.every(n => wrapped.plan[0].cited.includes(n))) return wrapped.plan;
  if (direct) return direct;
  const forward = forwardPlan(q,goal,refs,explicit,givens,mode,rowNumber,limit);
  if (forward) return forward;
  const seen = new Set([show(goal)]), queue = [{claim:goal, suffix:[]}];
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    if (current.suffix.length >= limit) continue;
    for (const edge of predecessors(q, current.claim, refs)) {
      const text = show(edge.claim);
      if (seen.has(text) || positions(edge.claim).length > 48) continue;
      seen.add(text);
      const suffix = [{...edge, result:current.claim}, ...current.suffix];
      const source = refs.find(r => same(r.claim,edge.claim));
      const prefix = !source && suffix.length < limit
        ? findEnterReason(q, edge.claim, refs, [], givens, mode) : null;
      if (source || prefix) {
        const plan = prefix ? [{...prefix, claim:text}] : [];
        let prev = source || {claim:edge.claim, number:rowNumber, name:'r'+rowNumber};
        let ok = true;
        for (const step of suffix) {
          const inputs = [prev,...step.extra.map(n => refs.find(r => r.number === n))];
          if (!checkStep(step.result, step.reason, inputs, givens, mode).ok) { ok = false; break; }
          plan.push({claim:show(step.result), reason:step.reason, cited:inputs.map(r => r.number)});
          const n = rowNumber + plan.length - 1;
          prev = {claim:step.result, number:n, name:'r'+n};
        }
        if (ok && explicit.every(n => plan.some(step => step.cited.includes(n)))) return plan;
      }
      if (queue.length < 48 && suffix.length < limit) queue.push({claim:edge.claim,suffix});
      if (seen.size >= 96) break;
    }
  }
  return null;
}
