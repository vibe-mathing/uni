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

const lesson2 = lessons.find((l) => l.n === 2);
function lesson2Practice(declaration) {
  const item = lesson2.items.find((entry) => entry.lean.includes(`\`${declaration}\``));
  assert.ok(item, `Missing Lesson 2 declaration: ${declaration}`);
  return practiceForItem(2, item).map((q) => q.id);
}
assert.deepEqual(lesson2Practice('fieldChar_prime'), ['char-prime-6']);
assert.deepEqual(lesson2Practice('zn5_neg_two'), ['z5-neg-two']);
assert.deepEqual(lesson2Practice('zn12_not_fieldAxioms'), ['z12-not-field']);
assert.deepEqual(lesson2Practice('fieldChar_prime_of_finite'), []);
assert.deepEqual(lesson2Practice('zn5_mul_example'), []);
