import assert from 'node:assert/strict';
import { checkAnswer } from '../linear-algebra/game/workbook.js';
import { fieldSheetWorkbook } from '../linear-algebra/game/field-sheets.js';

const submissions = {
  'ex1-3a': [['.5'], ['false','inv','false']],
  'ex1-3b': [['-2a+1','rational'], ['2/4','false','false']],
  'ex1-3c': [['c+a,d+b','ca-db,da+cb','0-a,0-b'], ['a,-b,b*b+a*a'], ['restrict','true']],
  'ex1-3d': [['2(2ab)c','4cba','2a(c+b)'], ['2/4','0.25'], ['false','true']],
  'ex2-1a': [['c+a,d+b','a+c,-b-d'], ['a+c,-(b+d)','true']],
  'ex2-1b': [['ca-db,da+cb','ca-bd,-ad-cb'], ['ac+(-d)b,-(cb+ad)','true']],
  'ex2-1c': [['a+a,0','0,b+b'], ['2','2']],
  'ex2-1d': [['b,0-b','0'], ['0,0','true']],
  'ex2-1e': [['product'], ['b*b+a*a','d²+c²','a²c²+b²d²+a²d²+b²c²'], ['nonnegative']],
};

assert.deepEqual(fieldSheetWorkbook.map(q=>q.id), Object.keys(submissions));
for (const q of fieldSheetWorkbook) {
  assert.equal(q.lesson, 1, q.id + ' follows the complex-number material of Lesson 1');
  const solutions = submissions[q.id];
  assert.equal(q.steps.length, solutions.length, q.id);
  q.steps.forEach((s,i) => {
    assert.equal(s.answers.length, solutions[i].length);
    s.answers.forEach((a,j) => {
      const values = solutions[i][j].split(',');
      assert.equal(checkAnswer(a,values), null, q.id + ' ' + values.join(','));
      assert.ok(checkAnswer(a,[]), q.id);
      assert.ok(checkAnswer(a,values.map(()=>'99')), q.id);
    });
  });
}
const sum = fieldSheetWorkbook.find(q=>q.id === 'ex2-1a').steps[0].answers[0];
assert.equal(checkAnswer(sum,['(2a+2c)/2','0.5(2b+2d)']), null);
assert.equal(checkAnswer(sum,['a+b','b+d']).code, 'value');
assert.equal(checkAnswer(sum,['a+c','d-b']).index, 1);
for (const invalid of ['a+c+e-e','a+c+0/0','a+c+(1/a-1/a)','(a+b)^12^12^12','a+c+']) {
  assert.equal(checkAnswer(sum,[invalid,'b+d']).code,'formula',invalid);
}
