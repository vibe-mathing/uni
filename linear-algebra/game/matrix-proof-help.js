import { checkMatrixRows, inferMatrixReason } from './matrix-proofs.js';

// The target counts as one of the three steps. A breadth-first search tries
// a single inserted row before any pair, regardless of worksheet rule order.
export function findMatrixHelp(question, rows, index) {
  const target = rows[index];
  if (!target?.claim) return null;
  const previous = rows.slice(0, index);
  function verify(intermediate, row) {
    if (!row) return null;
    const {states} = checkMatrixRows(question, [...previous, ...intermediate, row]);
    return states.slice(index).every(state => state === 'ok') ? {intermediate, row} : null;
  }
  const direct = verify([], inferMatrixReason(question, rows, index));
  if (direct || target.cited.trim()) return direct;

  const targetRules = question.rules.filter(([claim, reason]) =>
    claim === target.claim && (!target.reason || target.reason === reason));
  const parents = new Set(targetRules.flatMap(([, , premises]) => premises));
  if (!parents.size) return null;
  const needed = new Set(parents);
  for (const [claim, , premises] of question.rules) {
    if (parents.has(claim)) for (const premise of premises) needed.add(premise);
  }
  const candidates = question.rules.filter(([claim, , premises]) =>
    claim !== target.claim && needed.has(claim) && new Set(premises).size === premises.length);
  const prior = new Map();
  const {states} = checkMatrixRows(question, previous);
  previous.forEach(({claim}, i) => {
    if (states[i] === 'ok' && !prior.has(claim)) prior.set(claim, i + 1);
  });
  let frontier = [{refs:prior, intermediate:[]}];
  const seen = new Set();
  for (let depth = 1; depth <= 2; depth++) {
    const next = [];
    for (const {refs, intermediate} of frontier) {
      for (const [claim, reason, premises] of candidates) {
        if (refs.has(claim) || !premises.every(id => refs.has(id))) continue;
        const cited = premises.map(id => refs.get(id)).join(', ');
        const steps = [...intermediate, {claim, reason, cited}];
        // Further rules need the established claims, independently of how
        // those claims were derived or which independent claim came first.
        const key = JSON.stringify(steps.map(step => step.claim).sort());
        if (seen.has(key)) continue;
        seen.add(key);
        const attempt = [...previous, ...steps, target];
        const result = verify(steps, inferMatrixReason(question, attempt, attempt.length - 1));
        if (result) return result;
        if (depth === 1) {
          const extended = new Map(refs);
          extended.set(claim, index + steps.length);
          next.push({refs:extended, intermediate:steps});
        }
      }
    }
    frontier = next;
  }
  return null;
}
