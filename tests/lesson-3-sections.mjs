import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupLesson3 } from '../linear-algebra/lesson-3-sections.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url), 'utf8'));
const lesson = lessons.find((l) => l.n === 3);
const sections = groupLesson3(lesson.items);
assert.deepEqual(sections.flatMap((s) => s.items), lesson.items);
for (const section of sections) {
  assert.ok(section.items.length, `Empty Lesson 3 section: ${section.id}`);
  if (section.start) assert.ok(section.items[0].lean.startsWith('`' + section.start + '`'));
}
const sectionFor = (name) => sections.find((s) => s.items.some((item) => item.lean.includes('`' + name + '`')))?.id;
assert.equal(sectionFor('IsFreeVar'), 'solution-set');
assert.equal(sectionFor('solutions_eq_empty_of_reducedEchelon'), 'solution-set');
assert.equal(sectionFor('Les3.row_ops_example'), 'row-operations');
assert.equal(sectionFor('RowEquiv.trans'), 'row-operations');
assert.equal(sectionFor('Les3.S_solutions_vec'), 'gaussian-elimination');
