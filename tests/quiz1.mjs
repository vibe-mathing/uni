import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { quiz1Constraints } from '../linear-algebra/game/quiz1-constraints.js';
import { answerShape, checkAnswer, workbook } from '../linear-algebra/game/workbook.js';
import { eliminations } from '../linear-algebra/game/elimination-view.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { operated } from '../linear-algebra/game/gaussian.js';
import { checkGeneralElement } from '../linear-algebra/game/general-element.js';

const inverseQuiz = workbook.find(q => q.id === 'quiz1-2a');
const [identity,workspace] = inverseQuiz.steps[0].answers;
const ops = [
  {kind:'scale',target:0,factor:'-1'}, {kind:'add',target:1,source:0,factor:'-1'},
  {kind:'add',target:2,source:0,factor:'-2'}, {kind:'swap',target:1,source:2},
  {kind:'scale',target:1,factor:'1/4'}, {kind:'add',target:0,source:1,factor:'1'},
  {kind:'scale',target:2,factor:'1/4'}, {kind:'add',target:0,source:2,factor:'1'},
  {kind:'add',target:1,source:2,factor:'-2'},
];
assert.equal(checkAnswer(identity,'1,0,0,0,1,0,0,0,1'.split(',')),null);
assert.equal(checkAnswer(workspace,[ops]),null);
assert.ok(checkAnswer(workspace,[ops.slice(0,-1)]));
assert.equal(checkAnswer(inverseQuiz.steps[1].answers[0],['true']),null);
assert.equal(checkAnswer(inverseQuiz.steps[2].answers[0],'-2/8,.25,1/4,0,-1/2,.25,1/4,.25,0'.split(',')),null);

const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json', import.meta.url)));
const quiz = sheets.find(s => s.id === 'quiz1');
const quiz2 = sheets.find(s => s.id === 'quiz2');
for (const sheet of [quiz, quiz2]) {
  for (const language of ['he', 'en']) assert.match(sheet.instructions[language], /120/);
  for (const part of sheet.parts) {
    if (!/^\d+ נקודות$/.test(part.points)) assert.ok(part.pointsEn, sheet.id + '/' + part.id);
  }
}
assert.match(quiz.parts.find(p => p.id === '3ב(5)').pointsEn, /30 points shared across part/);
assert.match(quiz2.parts.find(p => p.id === '1ב').pointsEn, /40 points shared across question 1/);
const routes = [...QUESTIONS, ...workbook, ...eliminations].filter(q => q.sheet === quiz.id);
assert.equal(routes.length, quiz.parts.length);
for (const part of quiz.parts) {
  const matches = routes.filter(q => q.part === part.id);
  assert.equal(matches.length, 1, part.id);
  assert.equal('les' + (matches[0].lesson ?? 3), part.stage, part.id);
}

const [system] = eliminations.find(q => q.id === 'quiz1-1a').systems;
const ref = operated(system.matrix, {kind:'add', target:1, source:0, factor:'-1'});
assert.equal(checkGeneralElement(ref, '(2,3,1) + s*(-4,-2,2)'), '');
assert.equal(checkGeneralElement(ref, '(2,3,1)'), 'span');

const transposeQuiz = workbook.find(q => q.id === 'quiz1-2b');
const inverse = transposeQuiz.steps.at(-1).answers[0];
assert.equal(checkAnswer(inverse, ['-.25','0','.25','.25','-1/2','1/4','.25','1/4','0']), null);
assert.ok(checkAnswer(inverse, transposeQuiz.matrices['A⁻¹'].flat()));

const [witness, contradiction] = quiz1Constraints;
const vector = witness.steps[1].answers[0];
assert.deepEqual(answerShape(vector), [3, 1]);
assert.equal(checkAnswer(witness.steps[0].answers[0], ['true']), null);
assert.equal(checkAnswer(vector, ['4/2', '3.0', '1']), null);
assert.ok(checkAnswer(vector, ['4', '4', '0'])); // Solves the system but misses x₂ = 3.
assert.ok(checkAnswer(vector, ['0', '3', '2'])); // Satisfies only the second equation.

const [first, second] = contradiction.steps[0].answers;
assert.equal(checkAnswer(first, [16 - 3 * 3 - 5 * 2]), null);
assert.equal(checkAnswer(second, [4 - 2 * 2]), null);
assert.ok(checkAnswer(first, ['0']));
assert.ok(checkAnswer(second, ['-3']));
assert.equal(checkAnswer(contradiction.steps[1].answers[0], ['false']), null);
assert.ok(checkAnswer(contradiction.steps[1].answers[0], ['true']));
