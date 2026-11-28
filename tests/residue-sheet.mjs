import assert from 'node:assert/strict';
import { residueSheet } from '../linear-algebra/game/residue-sheet.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';

const routes = {
  'ex2-4b': [[['q'], ['positive']], [['0'], ['unique']]],
  'ex2-4c': [[['sum']], [['carry'], ['unique']]],
  'ex2-4d': [[['0','1','0','1']], [['3'], ['false']]],
  'ex2-5f': [
    [['0','1','4','1','0','1','4','1']],
    [['odd'], ['2'], ['4'], ['0']],
    [['zero-divisors']],
  ],
};

assert.deepEqual(residueSheet.map(q => q.id), Object.keys(routes));
for (const question of residueSheet) {
  const route = routes[question.id];
  assert.equal(question.sheet, 'ex2');
  assert.equal(question.lesson, 2);
  assert.equal(question.steps.length, route.length);
  question.steps.forEach((step, i) => {
    assert.equal(step.answers.length, route[i].length);
    step.answers.forEach((answer, j) => {
      const correct = route[i][j];
      assert.equal(checkAnswer(answer, correct), null, question.id);
      assert.ok(checkAnswer(answer, []), question.id);
      if (answer.options) {
        const values = answer.options.map(o => o.value);
        assert.equal(new Set(values).size, values.length);
        assert.ok(values.includes(correct[0]));
        for (const value of values.filter(value => value !== correct[0])) {
          assert.ok(checkAnswer(answer, [value]), question.id + ' accepted ' + value);
        }
      } else {
        correct.forEach((value, index) => {
          const wrong = [...correct];
          wrong[index] = value === 'false' ? 'true' : String(Number(value) + 1);
          assert.equal(checkAnswer(answer, wrong)?.index, index, question.id);
        });
      }
    });
  });
}
