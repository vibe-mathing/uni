import assert from 'node:assert/strict';
import { sheet5Examples } from '../linear-algebra/game/sheet5-examples.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';

const [nilpotent,zeroProduct,involution,binomial] = sheet5Examples;
const answer = (question,s = 0) => question.steps[s].answers[0];
const accept = (q, values, s) => assert.equal(checkAnswer(answer(q,s),values),null,q.id);
const reject = (q, values, s) => assert.ok(checkAnswer(answer(q,s),values),q.id);

accept(nilpotent,['1/2 1/2\n−1/2 −1/2']);
accept(nilpotent,['[[0, 0, 0],[2/7, 0, 0],[1, 0, 0]]']);
reject(nilpotent,['0 0; 0 0']);
reject(nilpotent,['0 1; 1 0']);
reject(nilpotent,['0,1,0;0,0,1']);
reject(nilpotent,['0 1/0;0 0']);
reject(nilpotent,[]);

const a = ['0','0','0','-.25'], b = ['0','2/7','0','0'];
accept(zeroProduct,[...a,...b]);
reject(zeroProduct,[...b,...a]);
reject(zeroProduct,[...b,...b]);
assert.deepEqual(checkAnswer(answer(zeroProduct),[...a,'1','1','bad','0']),{index:6,code:'number'});

accept(involution,['1','7/3','0','−1']);
accept(involution,['0','.125','8','0']);
reject(involution,['-1','0','0','-1']);
reject(involution,['1','0','0','1']);
reject(involution,['0','1/2','3','0']);
reject(involution,['1','0','0','1.000000000000000000001']);

accept(binomial,[...a,...b],3);
accept(binomial,['1','1/17','0','1','1','0','1/19','1'],3);
reject(binomial,[...a,...a],3);
reject(binomial,['1','0','0','1',...b],3);
for (const q of sheet5Examples) {
  for (const {answers} of q.steps) for (const entry of answers.filter(a => a.options)) {
    for (const {value} of entry.options) {
      assert.equal(checkAnswer(entry,[value]) === null,value === entry.correct);
    }
    assert.ok(checkAnswer(entry,[]));
  }
}
