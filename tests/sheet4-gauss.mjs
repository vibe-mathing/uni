import assert from 'node:assert/strict';
import { sheet4Gauss } from '../linear-algebra/game/sheet4-gauss.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';

const swap = (target,source) => ({kind:'swap',target,source});
const scale = (target,factor) => ({kind:'scale',target,factor});
const add = (target,source,factor) => ({kind:'add',target,source,factor});

const over3 = [swap(0,1),scale(0,'2'),add(2,0,'-1'),scale(1,'2'),add(0,1,'-2'),add(2,1,'-2')];
const over3Alternate = [swap(0,2),add(1,0,'-2'),scale(1,'2'),add(2,1,'-2'),add(0,1,'-1')];
const first = add(1,0,'-3');
const overR = [first,scale(1,'-1/5'),add(0,1,'-2')];
const over5 = [first];
const over7 = [first,scale(1,'4'),add(0,1,'-2')];
const solutions = [
  [[[over3]],[['0','1','1','1','1','2','2','2']],[['1','3']]],
  [[[overR]],[[over5]],[[over7]],[['0','-5']],[['nonzero'],['except-five'],['different']]],
  [[['swap-zero'],['scale-zero'],['add-zero']],[['iterate'],['reverse']],[['nonzero'],['first'],['1']]],
];
assert.deepEqual(sheet4Gauss.map(q => [q.id,q.sheet,q.lesson]),[
  ['ex4-3a','ex4',3],['ex4-3b','ex4',4],['ex4-3c','ex4',4],
]);
for (const [i,q] of sheet4Gauss.entries()) {
  assert.equal(q.steps.length,solutions[i].length);
  for (const [s,step] of q.steps.entries()) {
    assert.equal(step.answers.length,solutions[i][s].length);
    for (const [a,answer] of step.answers.entries()) {
      const values = solutions[i][s][a];
      assert.equal(checkAnswer(answer,values),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
      if (answer.options) for (const {value} of answer.options) {
        if (value !== values[0]) assert.ok(checkAnswer(answer,[value]),q.id);
      }
      if (answer.entries) for (const index of values.keys()) {
        const wrong = [...values];
        wrong[index] = String(Number(wrong[index]) + 1);
        assert.equal(checkAnswer(answer,wrong)?.index,index,q.id);
      }
    }
  }
}

const gauss = sheet4Gauss[0].steps[0].answers[0];
assert.equal(checkAnswer(gauss,[over3Alternate]),null); // Different pivot and elimination order.
assert.equal(checkAnswer(gauss,[[...over3.slice(0,4),over3[5],over3[4]]]),null);
assert.ok(checkAnswer(gauss,[over3.slice(0,-1)])); // The last column operation is still needed.
assert.ok(checkAnswer(gauss,[[swap(0,1),swap(0,1),...over3]])); // Elementary, but not the course algorithm.
assert.ok(checkAnswer(gauss,[[scale(2,'2'),scale(2,'2'),...over3]]));
assert.equal(gauss.reduction.columnOf([['1','2','2','2'],['0','0','2','1'],['0','0','2','1']]),3);
assert.equal(gauss.reduction.columnOf([['1','2','0','1'],['0','0','1','2'],['0','0','0','0']]),null);
const fields = sheet4Gauss[1].steps.slice(0,3).map(s => s.answers[0]);
assert.ok(checkAnswer(fields[0],[over5])); // −5 does not vanish in ℝ.
assert.ok(checkAnswer(fields[2],[over5])); // Nor in ℤ₇.
assert.ok(checkAnswer(fields[1],[[...over5,scale(1,'5')]])); // 5 represents zero in ℤ₅.
