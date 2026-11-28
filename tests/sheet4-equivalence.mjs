import assert from 'node:assert/strict';
import { sheet4Equivalence } from '../linear-algebra/game/sheet4-equivalence.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';
import { operated, reduced } from '../linear-algebra/game/gaussian.js';

const addRow = (target,source,factor) => ({kind:'add',target,source,factor});
const subtractTwice = addRow(1,0,'-2');
const routeA = [subtractTwice,addRow(0,1,'-2')];
const routeB = [addRow(0,1,'-1')];
const routeC = [subtractTwice,addRow(0,1,'-3')];
const shortRoute = [subtractTwice,addRow(0,1,'-1')];
const longRoute = [...routeA,addRow(0,1,'1')];

const answers = {
  'ex4-2a': [
    [[routeA]], [[routeB]], [[routeC]], [['true'],['false'],['same-rref']], [[shortRoute]],
  ],
  'ex4-2c': [
    [['x'],['zero']], [['1'],['nonzero-solution']], [['i'],['unit']], [['preserve'],['unique']],
  ],
  'ex4-2d': [
    [['0','0','0','0'],['1','0','0','1']], [['0','1','0','0'],['free-top-right']],
    [['p'],['1','3'],['one-per-class']], [['infinite']],
  ],
};
assert.deepEqual(sheet4Equivalence.map(q => q.id),Object.keys(answers));
for (const q of sheet4Equivalence) {
  assert.equal(q.sheet,'ex4');
  assert.equal(q.lesson,4);
  assert.equal(q.steps.length,answers[q.id].length);
  for (const [s,step] of q.steps.entries()) {
    const expected = answers[q.id][s];
    assert.equal(step.answers.length,expected.length);
    for (const [a,answer] of step.answers.entries()) {
      const values = expected[a];
      assert.equal(checkAnswer(answer,values),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
      if (answer.options) {
        for (const {value} of answer.options.filter(o => o.value !== values[0])) {
          assert.ok(checkAnswer(answer,[value]),q.id);
        }
      } else if (answer.entries) {
        assert.ok(checkAnswer(answer,['9',...values.slice(1)]),q.id);
      } else if ('choice' in answer) {
        assert.ok(checkAnswer(answer,[String(values[0] !== 'true')]),q.id);
      }
    }
  }
}

const compare = sheet4Equivalence[0];
const forms = [routeA,routeB,routeC].map((route,i) => {
  const initial = compare.steps[i].answers[0].reduction.matrix.map(row => row.map(String));
  return route.reduce(operated,initial);
});
assert.deepEqual(forms[0],[['1','0','1'],['0','1','1']]);
assert.deepEqual(forms[1],forms[0]);
assert.deepEqual(forms[2],[['1','2','0'],['0','0','1']]);
const goal = compare.steps[4].answers[0];
assert.equal(checkAnswer(goal,[longRoute]),null);
assert.ok(checkAnswer(goal,[routeA])); // RREF(A) is not B.
assert.ok(checkAnswer(compare.steps[0].answers[0],[[subtractTwice]])); // echelon only.

// Independently enumerate the reduced forms over three small prime fields.
for (const p of [2,3,5]) {
  let forms = 0;
  for (let code = 0; code < p ** 4; code++) {
    const entries = [0,1,2,3].map(i => String(Math.floor(code / p ** i) % p));
    if (reduced([entries.slice(0,2),entries.slice(2)])) forms++;
  }
  assert.equal(forms,p + 3);
}
