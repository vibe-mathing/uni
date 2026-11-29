import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { practiceGroups, questionPager } from '../linear-algebra/game/practice-index.js';
import { characteristicExercises } from '../linear-algebra/early-lessons.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { eliminations } from '../linear-algebra/game/elimination-view.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { MATRIX_PROOFS } from '../linear-algebra/game/matrix-proofs.js';
import { replayReduction } from '../linear-algebra/game/workbook-reduction.js';

const courseData = file => JSON.parse(readFileSync(new URL('../linear-algebra/data/' + file + '.json', import.meta.url)));
const lessons = courseData('lessons'), sheets = courseData('sheets');
const groups = practiceGroups(lessons, sheets, workbook);
const catalog = groups.flatMap(g => g.activities.map(({question}) => question));
assert.deepEqual(groups.map(g => g.n), lessons.map(l => l.n));
assert.deepEqual(new Set(catalog.map(q => q.id)), new Set([...workbook, ...QUESTIONS, ...MATRIX_PROOFS, ...eliminations].map(q => q.id)));
assert.equal(catalog.length, new Set(catalog.map(q => q.id)).size);
globalThis.document = {documentElement:{lang:'en'}};
for (const id of characteristicExercises) {
  assert.ok(groups[1].activities.some(a => a.question.id === id));
  for (const {question} of groups[0].activities) assert.ok(!questionPager(question,groups).includes('#/play/'+id+'"'));
}
for (const sheet of sheets) for (const part of sheet.parts) {
  assert.ok(groups.find(g => 'les' + g.n === part.stage)?.activities.some(({question}) =>
    question.sheet === sheet.id && question.part === part.id), sheet.id + '/' + part.id);
}

// The inverse computed by row reduction must recover the right-hand side of MXP = C.
const equation = workbook.find(q => q.id === 'quiz2-2');
const [reduction] = equation.steps[0].answers;
const add = (target, source, factor) => ({kind:'add', target, source, factor});
const operations = [add(0,1,'-2'), add(1,0,'-2'), {kind:'scale',target:1,factor:'-1'}, add(0,1,'-1')];
assert.equal(checkAnswer(reduction, [operations]), null);
assert.ok(checkAnswer(reduction, [operations.slice(0,2)]));
const inverse = replayReduction(reduction.reduction, operations).map(row => row.slice(3).map(Number));
const multiply = (a,b) => a.map(row => b[0].map((_,j) => row.reduce((sum,v,k) => sum + v*b[k][j],0)));
const {M, P, C} = equation.matrices;
const intermediate = multiply(inverse,C), answer = multiply(intermediate,P);
assert.deepEqual(multiply(multiply(M,answer),P), C);
const [first, second] = equation.steps.at(-1).answers;
assert.equal(checkAnswer(first, intermediate.flat()), null);
assert.equal(checkAnswer(second, answer.flat()), null);
assert.ok(checkAnswer(second, intermediate.flat()));
