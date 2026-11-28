import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { QUESTIONS, practiceForItem } from '../linear-algebra/game/questions.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url), 'utf8'));
const linkedItems = new Map();
for (const lesson of lessons) {
  for (const item of lesson.items) {
    for (const q of practiceForItem(lesson.n, item)) {
      assert.ok(!linkedItems.has(q.id), `Duplicate lesson placement for ${q.id}`);
      linkedItems.set(q.id, [lesson.n, item.label]);
    }
  }
}
for (const q of QUESTIONS.filter((q) => q.practiceConcept)) {
  assert.ok(linkedItems.has(q.id), `Missing lesson item for ${q.id}`);
}
assert.deepEqual(linkedItems.get('cancel-add'), [1, 'axiom 4']);
assert.deepEqual(linkedItems.get('neg-neg'), [1, 'axiom 4']);
assert.deepEqual(linkedItems.get('cancel-mul'), [1, 'axiom 8']);
