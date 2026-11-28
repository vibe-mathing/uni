import { LESSON3_PROOFS } from './matrix-proofs-3.js';
import { LESSON4_PROOFS } from './matrix-proofs-4.js';
import { LESSON56_PROOFS } from './matrix-proofs-56.js';
import { citationTokens } from './proof-rows.js';

export const MATRIX_PROOFS = [...LESSON3_PROOFS, ...LESSON4_PROOFS, ...LESSON56_PROOFS];

export function matrixProofsInLesson(lesson) {
  const position = question => {
    const name = question.concept.split('/').at(-1);
    const rank = lesson.items.findIndex(item => item.lean.includes('`' + name + '`'));
    return rank < 0 ? Infinity : rank;
  };
  return MATRIX_PROOFS.filter(q => q.lesson === lesson.n).sort((a,b) => position(a) - position(b));
}

// A worksheet rule licenses a particular inference. Only proved earlier rows
// enter its premises. The order of the citations and of independent steps is free.
export function checkMatrixRows(question, rows) {
  const states = [];
  for (const {claim, reason, cited} of rows) {
    let state = 'empty';
    if (claim && reason) {
      const candidates = question.rules.filter(([conclusion, law]) => conclusion === claim && law === reason);
      const references = citationTokens(cited).map(token => /^\d+$/.test(token) ? Number(token) - 1 : -1);
      const valid = references.every(i => states[i] === 'ok') && new Set(references).size === references.length;
      const premises = references.map(i => rows[i]?.claim);
      state = !candidates.length ? 'reason' : valid && candidates.some(([, , from]) =>
        from.length === premises.length && from.every(id => premises.includes(id))) ? 'ok' : 'citations';
    } else if (claim || reason || cited) state = 'incomplete';
    states.push(state);
  }
  const last = states.findLastIndex(state => state !== 'empty');
  const solved = last >= 0 && rows[last].claim === question.goal &&
    states.slice(0, last + 1).every(state => state === 'ok');
  return {states, solved};
}

export function inferMatrixReason(question, rows, index) {
  const row = rows[index];
  const previous = rows.slice(0, index);
  const {states} = checkMatrixRows(question, previous);
  for (const [claim, reason, from] of question.rules) {
    if (claim !== row.claim || (row.reason && row.reason !== reason)) continue;
    if (row.cited.trim()) {
      const candidate = {...row, reason};
      if (checkMatrixRows(question, [...previous, candidate]).states.at(-1) === 'ok') return candidate;
      continue;
    }
    const refs = from.map(id => previous.findIndex((r,i) => r.claim === id && states[i] === 'ok'));
    if (refs.every(i => i >= 0)) return {...row, reason, cited:refs.map(i => i + 1).join(', ')};
  }
  return null;
}

export function matrixModel(question) {
  const rows = [];
  const visit = claim => {
    const found = rows.findIndex(row => row.claim === claim);
    if (found >= 0) return found + 1;
    const [,reason,from] = question.rules.find(([id]) => id === claim);
    const cited = from.map(visit).join(', ');
    return rows.push({claim, reason, cited});
  };
  visit(question.goal);
  return rows;
}
