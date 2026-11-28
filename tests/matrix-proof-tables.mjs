import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MATRIX_PROOFS, checkMatrixRows, inferMatrixReason, matrixModel } from '../linear-algebra/game/matrix-proofs.js';
import { matrixProofCard, matrixProofPage } from '../linear-algebra/game/matrix-proof-view.js';
import { store, rowsKey, solvedKey, modelLoadedKey, proofProgress } from '../linear-algebra/game/proof-progress.js';
import { earlyKey } from '../linear-algebra/early-lessons.js';
import { lesson4Key } from '../linear-algebra/lesson-4.js';
import { lesson5Key } from '../linear-algebra/lesson-5.js';
import { lesson6Key } from '../linear-algebra/lesson-6.js';

const row = (claim = '', reason = '', cited = '') => ({claim, reason, cited});
const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json', import.meta.url)));
const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url)));
const lessonKeys = {3:earlyKey, 4:lesson4Key, 5:lesson5Key, 6:lesson6Key};
const questions = new Map(MATRIX_PROOFS.map(q => [q.id, q]));
assert.equal(questions.size, MATRIX_PROOFS.length);
const expected = [
  [3, ['proof-ex3-1c-smul-add', 'proof-ex3-1c-add-smul', 'proof-ex3-1c-mul-smul', 'proof-ex3-1d',
    'proof-ex3-2c-columns', 'proof-ex3-2c-unit', 'proof-ex3-2d-add', 'proof-ex3-2d-smul',
    'proof-ex3-3c-no-combination', 'proof-ex4-4c', 'proof-ex4-4d-cases']],
  [4, ['proof-ex4-1b', 'proof-ex4-1c', 'proof-ex4-2a', 'proof-ex4-2b-1', 'proof-ex4-2b-2',
    'proof-ex4-2c', 'proof-ex4-2c-cor', 'proof-ex4-2d-forms', 'proof-ex4-2d-classes',
    'proof-ex4-3b-primes', 'proof-ex4-3c', 'proof-ex4-3c-pivot']],
  [5, ['proof-ex5-1a', 'proof-ex5-1d', 'proof-ex5-3a', 'proof-ex5-3b', 'proof-ex5-3c', 'proof-ex5-3d',
    'proof-ex5-4a-rows', 'proof-ex5-4b-rows', 'proof-ex5-4c', 'proof-ex5-4c-family',
    'proof-ex5-5a', 'proof-ex5-5b', 'proof-ex5-5c', 'proof-ex5-5d', 'proof-ex5-5d-iff', 'proof-ex5-5d-example']],
  [6, ['proof-quiz1-2b', 'proof-ex5-4a-columns', 'proof-ex5-4b-columns']],
];
for (const [lesson, ids] of expected) {
  const ordered = MATRIX_PROOFS.filter(q => q.lesson === lesson && ids.includes(q.id)).map(q => q.id);
  assert.deepEqual(ordered, ids, 'Worksheet proofs in teaching order for lesson ' + lesson);
}

// Construct only the supporting rows for a particular rule, including intermediate
// claims which need not occur in the default solution. The tested rule itself comes last.
function attemptRule(q, [claim, reason, premises]) {
  const rows = [];
  const earlier = new Map();
  const visiting = new Set();
  function establish(id) {
    if (earlier.has(id)) return earlier.get(id);
    assert(!visiting.has(id), q.id + ': circular dependency on ' + id);
    visiting.add(id);
    const rule = q.rules.find(([target]) => target === id);
    assert.ok(rule, q.id + ': missing premise ' + id);
    const cited = rule[2].map(establish).join(', ');
    const n = rows.push(row(id, rule[1], cited));
    visiting.delete(id);
    earlier.set(id, n);
    return n;
  }
  const cited = premises.map(establish).reverse().join(', ');
  rows.push(row(claim, reason, cited));
  return rows;
}

globalThis.document = {documentElement:{lang:'he'}};
const memory = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {getItem:key => memory.get(key), setItem:(key,value) => memory.set(key,value)},
});
let ruleCount = 0;
for (const q of MATRIX_PROOFS) {
  const sheet = sheets.find(s => s.id === q.sheet);
  assert(sheet?.parts.some(part => part.id === q.part), q.id + ': worksheet source');
  const lesson = lessons.find(l => l.n === q.lesson);
  assert(lesson.items.some(item => lessonKeys[q.lesson](item) === q.concept || item.lean.includes('`' + q.concept + '`')),
    q.id + ': proof must be linked from a concept in its lesson');
  for (const language of ['he', 'en']) {
    document.documentElement.lang = language;
    assert.match(matrixProofCard(q, sheet), new RegExp('href="#/play/' + q.id + '"'));
    const page = matrixProofPage(q, sheet);
    assert(page.includes('#/sheet/' + q.sheet + '?part=' + encodeURIComponent(q.part)), q.id + ': worksheet link');
    assert(page.includes('#/play?lesson=' + q.lesson), q.id + ': lesson link');
  }
  const model = matrixModel(q);
  assert(model.length >= 2, q.id);
  assert.equal(model.at(-1).claim, q.goal);
  assert.deepEqual(checkMatrixRows(q, model), {states:model.map(() => 'ok'), solved:true}, q.id);
  assert.equal(checkMatrixRows(q, model.slice(0,-1)).solved, false, q.id);
  assert.equal(checkMatrixRows(q, [...model, row()]).solved, true, q.id);
  for (const rule of q.rules) {
    const [target, reason, premises] = rule;
    assert(Object.hasOwn(q.claims, target), q.id + ': missing claim label ' + target);
    assert(reason === 'given' || Object.hasOwn(q.reasons, reason), q.id + ': missing reason label ' + reason);
    assert.equal(new Set(premises).size, premises.length, q.id + ': repeated premise');
    const attempt = attemptRule(q, rule);
    const expectedStates = attempt.map(() => 'ok');
    assert.deepEqual(checkMatrixRows(q, attempt).states, expectedStates, q.id + ': ' + JSON.stringify(rule));
    const index = attempt.length - 1;
    const selected = {...attempt[index], reason:''};
    const inferred = inferMatrixReason(q, [...attempt.slice(0,index), selected], index);
    assert(inferred, q.id + ': automatic reason for ' + target);
    assert.equal(inferred.cited, selected.cited, q.id + ': preserve selected references');
    assert.deepEqual(checkMatrixRows(q, [...attempt.slice(0,index), inferred]).states, expectedStates);
    ruleCount++;
  }
}

const matrices = questions.get('proof-ex5-1a');
// Sheet 5, 5d: knowing the expansion, or establishing just one implication,
// cannot earn credit for the equivalence. The two claims may be cited in either order.
const binomial = questions.get('proof-ex5-5d-iff');
const implications = matrixModel(binomial).slice(0, -1);
assert.equal(checkMatrixRows(binomial, implications).solved, false);
const necessity = implications.findIndex(r => r.claim === 'commute') + 1;
const sufficiency = implications.findIndex(r => r.claim === 'formula') + 1;
assert.ok(necessity && sufficiency);
for (const n of [necessity, sufficiency]) {
  assert.equal(checkMatrixRows(binomial, [...implications, row(binomial.goal, 'iff', String(n))]).solved, false);
}
assert.equal(checkMatrixRows(binomial, [...implications, row(binomial.goal, 'iff', [sufficiency, necessity].join(','))]).solved, true);
const data = row('matrices', 'given');
// Start with BA instead of AB and use the second diagonal entry instead of the model's first.
const diagonal = [data, row('ba22', 'productEntry', '1'), row('ab22', 'productEntry', '1')];
const goal = row('different', 'compareEntries', '3, 2');
assert.deepEqual(checkMatrixRows(matrices, [...diagonal, goal]), {states:['ok','ok','ok','ok'], solved:true});
assert.equal(inferMatrixReason(matrices, [row('different')], 0), null);
assert.deepEqual(inferMatrixReason(matrices, [row('matrices')], 0), data);
const inferred = inferMatrixReason(matrices, [...diagonal, row('different')], 3);
assert.equal(inferred.reason, 'compareEntries');
assert.equal(checkMatrixRows(matrices, [...diagonal, inferred]).solved, true);
for (const refs of ['', '2', '1,2', '2,2', '1,2,3', '3,4', '0,3', '-1,3', '×2,3', 'one,3']) {
  const attempt = [...diagonal, {...goal, cited:refs}];
  const verdict = checkMatrixRows(matrices, attempt);
  assert.equal(verdict.states.at(-1), 'citations', refs);
  assert.equal(verdict.solved, false, refs);
  if (refs) assert.equal(inferMatrixReason(matrices, attempt, 3), null, refs);
}
assert.equal(checkMatrixRows(matrices, [...diagonal, row('different', 'compareEntries', '7,2')]).states.at(-1), 'citations');
const forward = [data, row('different', 'compareEntries', '3,4'), ...diagonal.slice(1)];
assert.deepEqual(checkMatrixRows(matrices, forward).states, ['ok', 'citations', 'ok', 'ok']);
assert.equal(inferMatrixReason(matrices, forward, 1), null);
const wrongLaw = [...diagonal, row('different', 'productEntry', '2,3')];
assert.equal(checkMatrixRows(matrices, wrongLaw).states.at(-1), 'reason');
assert.equal(inferMatrixReason(matrices, wrongLaw, 3), null);
const unknown = [...diagonal, row('does-not-exist', 'given')];
assert.equal(checkMatrixRows(matrices, unknown).states.at(-1), 'reason');
assert.equal(inferMatrixReason(matrices, unknown, 3), null);
const unproved = [row('matrices', 'productEntry'), row('ab22', 'productEntry', '1')];
assert.deepEqual(checkMatrixRows(matrices, unproved).states, ['reason','citations']);
assert.equal(inferMatrixReason(matrices, [unproved[0], row('ab22')], 1), null);
const mixed = [...diagonal, row('ab11', 'productEntry', '1'), row('different', 'compareEntries', '4,2')];
assert.equal(checkMatrixRows(matrices, mixed).states.at(-1), 'citations');
assert.deepEqual(checkMatrixRows(matrices, [row(), row('ab11'), row('', 'given'), row('', '', '1')]),
  {states:['empty','incomplete','incomplete','incomplete'], solved:false});
assert.equal(checkMatrixRows(matrices, [row('ab22', 'given'), ...diagonal.map((r,i) =>
  i ? {...r, cited:'2'} : r), {...goal, cited:'3,4'}]).solved, false, 'an invalid earlier row blocks completion');

const square = questions.get('proof-ex5-5d');
const leftExpansion = matrixModel(square).slice(0,-1);
const chosenLaw = row('expanded', 'reorder');
const before = structuredClone(chosenLaw);
const withLaw = inferMatrixReason(square, [...leftExpansion, chosenLaw], leftExpansion.length);
assert.equal(withLaw.reason, 'reorder', 'preserve a valid manual alternative to the default reason');
assert.equal(checkMatrixRows(square, [...leftExpansion, withLaw]).solved, true);
assert.deepEqual(chosenLaw, before, 'inference leaves the original row available to the editor');

// Opening the model, starting a student table and earning credit have separate storage records.
const id = matrices.id;
const emptyProgress = {solved:false, inProgress:false, modelLoaded:false};
assert.deepEqual(proofProgress(id), emptyProgress);
store.set(modelLoadedKey(id), true);
assert.deepEqual(proofProgress(id), {...emptyProgress, modelLoaded:true});
store.set(rowsKey(id), {rows:diagonal});
assert.deepEqual(proofProgress(id), {solved:false, inProgress:true, modelLoaded:true});
const model = matrixModel(matrices);
model[0].reason = 'changed in the preview';
assert.equal(matrixModel(matrices)[0].reason, 'given');
assert.deepEqual(store.get(rowsKey(id)), {rows:diagonal});
store.set(solvedKey(id), true);
assert.deepEqual(proofProgress(id), {solved:true, inProgress:false, modelLoaded:true});
assert.deepEqual(proofProgress(square.id), emptyProgress);
console.log('Matrix proof tables:', questions.size, 'proofs and', ruleCount, 'licensed rule variants passed.');
