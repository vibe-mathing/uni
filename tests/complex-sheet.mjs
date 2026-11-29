import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { complexSheet } from '../linear-algebra/game/complex-sheet.js';
import { checkAnswer, workbook } from '../linear-algebra/game/workbook.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { eliminations } from '../linear-algebra/game/elimination-view.js';

const samples = [
  [[['-3'],['4']], [['-1','-2','1','2']]],
  [[['1','-4']], [['-1','-2','-1','2']]],
  [[['-.5','3/4']], [['1','0','-.5','-.5','0','0','-.5','.50']]],
  [[['2','7/4'],['4','-7/6']]],
  [[['16','0'],['-64','0']]],
  [[['8','31/12']]],
  [[['2'],['-1/3','7/3','-1']], [['false','true','false','true','false','true']]],
];
for (const [i,q] of complexSheet.entries()) {
  assert.equal(q.steps.length, samples[i].length);
  for (const [s,step] of q.steps.entries()) {
    assert.equal(step.answers.length, samples[i][s].length);
    for (const [a,answer] of step.answers.entries()) {
      assert.equal(checkAnswer(answer,samples[i][s][a]),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
      assert.ok(checkAnswer(answer,['1234']),q.id);
    }
  }
}
const roots = complexSheet[0].steps[1].answers[0];
assert.ok(checkAnswer(roots,['1','2','1','2']));
assert.ok(checkAnswer(roots,['-1','2','1','-2']));
assert.ok(checkAnswer(complexSheet[3].steps[0].answers[0],['2','3/4']));
assert.ok(checkAnswer(complexSheet[6].steps[0].answers[1],['1','-1','1/3']));
assert.ok(checkAnswer(complexSheet[6].steps[1].answers[0],Array(6).fill('true')));

const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json',import.meta.url)));
const activities = [...QUESTIONS,...workbook,...eliminations];
assert.equal(new Set(activities.map(q => q.id)).size,activities.length);
for (const sheet of sheets.filter(s => ['ex1','ex2','ex3','ex4'].includes(s.id))) for (const part of sheet.parts) {
  const matches = activities.filter(q => q.sheet === sheet.id && q.part === part.id);
  const paired = sheet.id === 'ex1' && ({'1ד':['cancel-mul','ex1-1d-example'],'1ה':['linear','linear-exists']})[part.id];
  if (paired) assert.deepEqual(matches.map(q => q.id).sort(), paired);
  else assert.equal(matches.length,1,`${sheet.id} ${part.id} should have one playable activity`);
  for (const q of matches.filter(q => workbook.includes(q))) assert.equal('les'+q.lesson,part.stage);
}
const counterexample = workbook.find(q => q.id === 'ex1-1d-example').steps[0].answers[0];
for (const valid of [['0','-3/4','2'],['0.0','0','1']]) assert.equal(checkAnswer(counterexample,valid),null);
for (const invalid of [['2','0','1'],['0','2/4','.5'],['0','','1']]) assert.ok(checkAnswer(counterexample,invalid));
