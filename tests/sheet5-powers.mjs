import assert from 'node:assert/strict';
import { checkAnswer } from '../linear-algebra/game/workbook.js';
import { sheet5Powers } from '../linear-algebra/game/sheet5-powers.js';

const solutions = {
  'ex5-3a': [
    ['-1,0,0,-1','0,1,-1,0','1,0,0,1'], ['−180°','-90','720'],
  ],
  'ex5-3b': [
    ['1,2,0,1','1,3,0,1'], ['2/2,k+k-k,1-1,1'],
  ],
  'ex5-3c': [
    ['4,0,0,0,1,0,0,0,9','8,0,0,0,-1,0,0,0,27'], ['powers'],
  ],
  'ex5-3d': [
    ['2,3,-1,1/3','-3,0,2,1'], ['3','1'], ['5,1,-1,4'],
  ],
  'ex5-4a': [
    ['c,d,a,b','b,a,d,c'], ['rows','columns'],
  ],
  'ex5-4b': [
    ['a+a,4b/2,c+c+c,3*d','2a,b*3,c/.5,2d+d'], ['rows','columns'],
  ],
  'ex5-4c': [
    ['a,b+a,c,d+c','c+a,d+b,c,d'], ['s,t,0,2s-s','all'],
  ],
};

assert.deepEqual(sheet5Powers.map(q => q.id), Object.keys(solutions));
for (const q of sheet5Powers) {
  assert.equal(q.lesson,5);
  assert.equal(q.steps.length, solutions[q.id].length);
  for (const [i, step] of q.steps.entries()) {
    assert.equal(step.answers.length, solutions[q.id][i].length);
    for (const [j, answer] of step.answers.entries()) {
      const values = solutions[q.id][i][j].split(',');
      assert.deepEqual(checkAnswer(answer,values), null, q.id + ' ' + answer.label);
      assert.ok(checkAnswer(answer,[]), q.id);
      assert.ok(checkAnswer(answer,values.map(() => '42invalid')), q.id);
    }
  }
}

const answer = (id,i,j) => sheet5Powers.find(q => q.id === id).steps[i].answers[j];
assert.ok(checkAnswer(answer('ex5-3a',1,1), ['90']));
assert.notEqual(checkAnswer(answer('ex5-3b',1,0), ['1','k²','0','1']),null);
assert.ok(checkAnswer(answer('ex5-3c',1,0), ['negative']));
assert.equal(checkAnswer(answer('ex5-3d',0,0), ['0','2/2','1','1']).index,1);
assert.equal(checkAnswer(answer('ex5-4b',0,1), ['2a','2b','3c','3d']).index,1);
assert.equal(checkAnswer(answer('ex5-4c',1,0), ['s','t','0','t']).index,3);
assert.ok(checkAnswer(answer('ex5-4c',1,1), ['nonzero']));
