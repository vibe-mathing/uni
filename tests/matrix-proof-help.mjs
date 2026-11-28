import assert from 'node:assert/strict';
import { findMatrixHelp } from '../linear-algebra/game/matrix-proof-help.js';
import { checkMatrixRows, MATRIX_PROOFS } from '../linear-algebra/game/matrix-proofs.js';

const row = (claim, reason = '', cited = '') => ({claim, reason, cited});
const exercise = MATRIX_PROOFS.find(q => q.id === 'proof-ex5-1a');
const given = row('matrices', 'given');
const target = row('different', 'compareEntries');
const first = row('ab11', 'productEntry', '1');
const second = row('ba11', 'productEntry', '1');
const answer = row('different', 'compareEntries', '2, 3');
assert.deepEqual(findMatrixHelp(exercise, [given, target], 1), {intermediate:[first, second], row:answer});
assert.deepEqual(findMatrixHelp(exercise, [given, first, target], 2), {intermediate:[second], row:answer});
const explicit = row('different', '', '3; 2');
assert.deepEqual(findMatrixHelp(exercise, [given, first, second, explicit], 3), {
  intermediate:[], row:{...explicit, reason:'compareEntries'},
});
assert.equal(findMatrixHelp(exercise, [given, row('different', 'given')], 1), null);
assert.equal(findMatrixHelp(exercise, [given, row('different', '', '1')], 1), null);
assert.equal(findMatrixHelp(exercise, [given, first, row('different', '', '2,2')], 2), null);
assert.equal(findMatrixHelp(exercise, [target, given, first, second], 0), null);
assert.equal(findMatrixHelp(exercise, [row('matrices', 'compareEntries'), target], 1), null);

// The longer route comes first. The short route uses one established claim
// twice in different steps, with citations numbered in the actual table.
const graph = {goal:'y', rules:[
  ['a','given',[]], ['b','fromA',['a']], ['c','fromB',['b']], ['y','long',['a','c']],
  ['y','short',['a','b']], ['cycle','loop',['missing']], ['missing','loop',['cycle']],
  ['bad','loop',['missing']], ['repeated','badRule',['a','a']],
]};
const start = [row('a','given'), row('a','given'), row('y')];
const original = structuredClone(start);
const short = findMatrixHelp(graph, start, 2);
assert.deepEqual(start, original);
assert.deepEqual(short, {intermediate:[row('b','fromA','1')], row:row('y','short','1, 3')});
const long = findMatrixHelp(graph, [...start.slice(0,2), row('y','long')], 2);
assert.deepEqual(long, {
  intermediate:[row('b','fromA','1'), row('c','fromB','3')], row:row('y','long','1, 4'),
});
assert.equal(checkMatrixRows(graph,[...start.slice(0,2), ...long.intermediate, long.row]).solved, true);
assert.equal(findMatrixHelp(graph, [row('bad')], 0), null);
assert.equal(findMatrixHelp(graph, [row('a','given'), row('repeated')], 1), null);
assert.equal(findMatrixHelp(graph, [row('y','long')], 0), null);
assert.equal(findMatrixHelp(graph, [row('a','given'), row('y','short','1')], 1), null);
console.log('Matrix proof help: direct, two-step and three-step support, manual choices and rejection cases passed.');
