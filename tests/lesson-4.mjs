import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupLesson4, lesson4Key, lesson4Wording, lesson4Matrices } from '../linear-algebra/lesson-4.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { replayReduction } from '../linear-algebra/game/workbook-reduction.js';
import { lesson4SheetConcepts } from '../linear-algebra/lesson-4-practice.js';
import { lesson4Quiz } from '../linear-algebra/lesson-4-quiz.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json',import.meta.url)));
const items = lessons.find(l => l.n === 4).items;
const sections = groupLesson4(items);
assert.equal(items.length,29);
assert.deepEqual(sections.flatMap(s => s.items),items);
assert.equal(new Set(items.map(lesson4Key)).size,items.length);
for (const item of items) {
  const wording = lesson4Wording(item);
  assert.ok(wording?.he && wording.en,item.lean);
}
const exercises = workbook.filter(q => q.id.startsWith('les4-'));
for (const section of sections) assert.ok(exercises.some(q => q.section === section.id),section.id);
for (const q of exercises) {
  assert.deepEqual(sections.filter(s => s.items.some(i => lesson4Key(i) === q.concept)).map(s => s.id),[q.section]);
}
for (const [id,key] of Object.entries(lesson4SheetConcepts)) {
  assert.ok(workbook.some(q => q.lesson === 4 && q.id === id));
  assert.equal(items.filter(i => lesson4Key(i) === key).length,1);
}
const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json',import.meta.url)));
const quizParts = sheets.find(s => s.id === 'quiz1').parts.filter(p => p.stage === 'les4');
assert.deepEqual(lesson4Quiz.map(q => q.part),quizParts.map(p => p.id));
for (const q of lesson4Quiz) {
  assert.ok(workbook.includes(q));
  assert.deepEqual(sections.filter(s => s.items.some(i => lesson4Key(i) === q.concept)).map(s => s.id),[q.section]);
}
const swap = (target,source) => ({kind:'swap',target,source});
const scale = (target,factor) => ({kind:'scale',target,factor});
const add = (target,source,factor) => ({kind:'add',target,source,factor});
const lectureRoute = [swap(0,1),scale(0,'1/2'),add(2,0,'-1'),scale(1,'1/2'),add(0,1,'-1/2'),add(2,1,'-1/2')];
const otherRoute = [swap(0,2),add(1,0,'-2'),scale(1,'-1'),add(0,1,'-1'),add(2,1,'-2')];
const solve = {
  'les4-read-pivots': [[['2','4']],[['0']]],
  'les4-preserve-pivots': [[['c-c']],[['b+0*c']],[['remaining']]],
  'les4-uniqueness-proof': [[['1']],[['0']],[['a']],[['unit']]],
  'les4-gauss': [[[otherRoute]], [['2'],['2','4']]],
  'les4-homogeneous': [[['1','3','5']], [['(a,-2*b-3*c,b,c,c)']]],
  'les4-pivot-witness': [[['-4','2','0']]],
  'les4-coefficient-witness': [[['-6','0','-8','2']]],
  'les4-basic-solutions': [[['0','-2','1','0','0'],['0','-3','0','1','1']]],
  'les4-pivot-proof': [[['basic'],['1']],[['0'],['subset']]],
  'les4-recover-column': [[['3','4']]],
  'les4-nonhomogeneous': [[['0'],['0']],[['false'],['true']]],
  'les4-equivalence': [[['1','2','0','3','0','0','1','4']],[['true'],['false']]],
};
assert.equal(exercises.length,Object.keys(solve).length);
for (const q of exercises) {
  const answerSteps = solve[q.id];
  assert.equal(q.steps.length,answerSteps.length);
  for (const [s,part] of q.steps.entries()) {
    assert.equal(part.answers.length,answerSteps[s].length);
    part.answers.forEach((answer,a) => {
      assert.equal(checkAnswer(answer,answerSteps[s][a]),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
    });
  }
}
const first = id => exercises.find(q => q.id === id).steps[0].answers[0];
const gauss = first('les4-gauss');
const R = lesson4Matrices['Les4.A'].R.map(row => row.map(String));
for (const route of [lectureRoute,otherRoute]) {
  assert.deepEqual(replayReduction(gauss.reduction,route),R);
  assert.equal(checkAnswer(gauss,[route]),null);
  assert.ok(checkAnswer(gauss,[route.slice(0,-1)]));
}
const general = exercises.find(q => q.id === 'les4-homogeneous').steps[1].answers[0];
assert.equal(checkAnswer(general,['s*(0,-2,1,0,0)+u*(0,-3,0,1,1)+t*(1,0,0,0,0)']),null);
assert.ok(checkAnswer(general,['(t,-2*u,u,0,0)']));
assert.ok(checkAnswer(general,['(t,2*u-3*w,u,w,w)']));
for (const [id,valid] of [['les4-pivot-witness',['-1','-3/2','1/2']],['les4-coefficient-witness',['-5','0','-4','1']]]) {
  assert.equal(checkAnswer(first(id),valid),null); // opposite system from the sample above
  assert.ok(checkAnswer(first(id),valid.map(() => '0')));
}
const realExample = lesson4Quiz.find(q => q.id === 'quiz1-3b3').steps[1].answers[0];
assert.equal(checkAnswer(realExample,['1','1','0','0','0','0','1','1','1/2','-1/2','2','-2']),null);
assert.ok(checkAnswer(realExample,Array(12).fill('0')));
assert.ok(checkAnswer(realExample,['1','0','0','0','0','1','0','0','1','0','0','0']));
const fourExample = lesson4Quiz.find(q => q.id === 'quiz1-3b5').steps[1].answers[0];
assert.equal(checkAnswer(fourExample,['2','5','-1','2','0','0','1/3','1']),null);
assert.ok(checkAnswer(fourExample,['1','0','1','0','3','2','1','0']));
assert.ok(checkAnswer(fourExample,['1/2','0','0','0','0','1','0','0']));
