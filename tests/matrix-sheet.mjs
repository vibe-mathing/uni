import assert from 'node:assert/strict';
import { matrixSheet } from '../linear-algebra/game/matrix-sheet.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';

// Answer keys transcribed separately from the exercise sheet, in the order of its parts.
const keys = {
  'ex3-1a':[['3,-1,-1,3','3,-6,0,9'],['-4,-7,3,6']],
  'ex3-1b':[['3,4,4,3'],['0,0,1,1']],
  'ex3-1c':[['both','dist'],['split','dist'],['nested','assoc','all']],
  'ex3-1d':[['product'],['zero','no-divisors'],['zero','all']],
  'ex3-2a':[['3,1,2,0,4,0','0,-1,4,-3,5,3'],['false']],
  'ex3-2b':[['3,3','1,-1','2,1'],['0,-1,7','false']],
  'ex3-2c':[['weighted'],['dot','comm','all'],['1','0','column']],
  'ex3-2d':[['both','dist'],['sums','regroup'],['factor','reorder','dist','all']],
  'ex3-3a':[['3','4'],['2,0,-1,4,1,0,1,1,0,0,1,-3,0,1,-2'],['-1','1'],['1,0,-2','true','2,0,1','false']],
  'ex3-3b':[['5 + 2x3 = x1','-1 = x₃ + 3x₂']],
  'ex3-3c':[['1','2'],['1','2'],['1','2','false']],
};
assert.deepEqual(matrixSheet.map(q => q.id),Object.keys(keys));
for (const q of matrixSheet) {
  assert.equal(q.lesson,3);
  assert.equal(q.sheet,'ex3');
  assert.equal(q.steps.length,keys[q.id].length);
  for (const [s,step] of q.steps.entries()) {
    assert.equal(step.answers.length,keys[q.id][s].length,q.id);
    for (const [a,answer] of step.answers.entries()) {
      const submitted = keys[q.id][s][a].split(',');
      assert.equal(checkAnswer(answer,submitted),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
      if (answer.options) {
        assert.equal(new Set(answer.options.map(o => o.value)).size,answer.options.length);
        for (const o of answer.options.filter(o => o.value !== submitted[0])) assert.ok(checkAnswer(answer,[o.value]),q.id);
      } else if (answer.entries) {
        const invalid = [...submitted];
        invalid[invalid.length-1] = '99';
        assert.ok(checkAnswer(answer,invalid),q.id);
      }
    }
  }
}
const [first, second] = matrixSheet.find(q => q.id === 'ex3-3b').steps[0].answers;
assert.equal(checkAnswer(first,['x1 + 2x3 = 5']).code,'equation');
assert.equal(checkAnswer(second,['3x₂ = -1 - x_{3}']),null);
assert.equal(checkAnswer(second,['3x₂ + x₄ = -1']).code,'equation');
