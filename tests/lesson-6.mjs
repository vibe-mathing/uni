import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupLesson6, lesson6Key, lesson6Wording } from '../linear-algebra/lesson-6.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { columnMatrix, reachedColumnGoal } from '../linear-algebra/game/column-workspace.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url)));
const items = lessons.find(l => l.n === 6).items;
const sections = groupLesson6(items);
assert.deepEqual(sections.flatMap(s => s.items), items);
assert.equal(new Set(items.map(lesson6Key)).size, items.length);
for (const item of items) {
  const wording = lesson6Wording(item);
  assert.ok(wording?.he && wording.en, item.wording);
}
const exercises = workbook.filter(q => q.lesson === 6 && !q.tutorial);
for (const section of sections) {
  assert.ok(section.items.length && exercises.some(q => q.section === section.id), section.id);
}
for (const q of exercises) {
  const places = sections.filter(s => s.items.some(i => lesson6Key(i) === q.concept));
  assert.deepEqual(places.map(s => s.id), [q.section], q.id);
}
const question = id => exercises.find(q => q.id === id);
const relation = question('les6-column-relation').steps[0].answers[0];
assert.equal(checkAnswer(relation, ['3','-6','3']), null);
assert.equal(checkAnswer(relation, ['0','0','0']).code, 'nonzeroKernel');
assert.equal(checkAnswer(relation, ['1','2','1']).code, 'nonzeroKernel');

const add = (target, source, factor) => ({ kind: 'add', target, source, factor });
const scale = (target, factor) => ({ kind: 'scale', target, factor });
const swap = (target, source) => ({ kind: 'swap', target, source });
const inverse = question('les6-column-inverse').steps[0].columnWorkspace;
const sequence = [add(1,0,'-2'), scale(1,'-1'), add(0,1,'-3')];
const alternative = [swap(0,1), scale(0,'1/2'), add(1,0,'-1'), scale(1,'2'), add(0,1,'-5/2')];
for (const steps of [sequence, alternative]) {
  assert.deepEqual(columnMatrix(inverse, steps), [['1','0'],['0','1'],['-5','2'],['3','-1']]);
  assert.equal(reachedColumnGoal(inverse, steps), true);
  assert.equal(reachedColumnGoal(inverse, steps.slice(0,-1)), false);
}
assert.throws(() => columnMatrix(inverse, [scale(0,'0')]));
assert.throws(() => columnMatrix(inverse, [swap(0,0)]));
const normal = question('les6-normal-form').steps[1].columnWorkspace;
assert.equal(reachedColumnGoal(normal, []), false);
assert.equal(reachedColumnGoal(normal, [add(1,0,'-2'), add(3,0,'-3'), add(3,2,'-4'), swap(1,2)]), true);
