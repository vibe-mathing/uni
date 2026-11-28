import { insertIntermediateRows } from '../linear-algebra/game/proof-rows.js';
import assert from 'node:assert/strict';
import { blankRow, citationTokens, deleteRow, undoDeletion, hasDraftWork } from '../linear-algebra/game/proof-rows.js';

// Only the student's current table counts, including an unfinished claim or a reason alone.
assert.equal(hasDraftWork(null), false);
assert.equal(hasDraftWork([blankRow(), { ...blankRow(), claim: '   ' }]), false);
assert.equal(hasDraftWork({ rows: [blankRow()], deletions: [{ row: { claim: 'a = b' } }] }), false);
for (const field of ['claim', 'reason', 'cited']) {
  const draft = [{ ...blankRow(), [field]: '1' }];
  assert.equal(hasDraftWork(draft), true);
  assert.equal(hasDraftWork({ rows: draft, deletions: [] }), true);
}

const row = (claim, cited = '') => ({ claim, reason: 'given', cited });
const rows = [row('a'), row('b'), row('c', '1'), row('d', '1, 2; 3  2, unfinished')];
const original = structuredClone(rows);
const history = [];
deleteRow(rows, history, 1);
assert.equal(rows[2].cited, '1, ×2; 2  ×2, unfinished');
deleteRow(rows, history, 1);
assert.deepEqual(citationTokens(rows[1].cited), ['1', '×2', '×2.2', '×2', 'unfinished']);
undoDeletion(rows, history);
undoDeletion(rows, history);
assert.deepEqual(rows, original);

// Keep repairs and newly added rows when undoing a deletion, including after a reload.
deleteRow(rows, history, 1);
rows[2].cited = '1, 2';
rows.push(row('e', '2, 3'));
const resumed = JSON.parse(JSON.stringify({ rows, history }));
assert.equal(undoDeletion(resumed.rows, resumed.history), 1);
assert.equal(resumed.rows[3].cited, '1, 3');
assert.equal(resumed.rows[4].cited, '3, 4');
assert.equal(resumed.rows[4].claim, 'e');

// Undo a final-row deletion with either a pristine or a newly edited placeholder.
const only = [row('original')];
const last = [];
deleteRow(only, last, 0);
assert.deepEqual(only, [blankRow()]);
undoDeletion(only, last);
assert.deepEqual(only, [row('original')]);
deleteRow(only, last, 0);
only[0].claim = 'new work';
undoDeletion(only, last);
assert.deepEqual(only, [row('original'), { ...blankRow(), claim: 'new work' }]);

{
  const rows = ['a','b','c','d'].map((claim,i) => ({claim,reason:'',cited:i === 3 ? '2,3' : ''}));
  const deleted = [];
  deleteRow(rows,deleted,1);
  insertIntermediateRows(rows,deleted,1,[{claim:'intermediate',reason:'',cited:'1'}]);
  undoDeletion(rows,deleted);
  assert.deepEqual(rows.map(r => r.claim),['a','intermediate','b','c','d']);
  assert.equal(rows.at(-1).cited,'3,4');
}
