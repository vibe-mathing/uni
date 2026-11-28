import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupLesson5, lesson5Key, lesson5Wording } from '../linear-algebra/lesson-5.js';
import { productConcepts } from '../linear-algebra/lesson-5-practice.js';
import { workbook } from '../linear-algebra/game/workbook.js';
import { md } from '../assets/js/shell.js';

const lessons = JSON.parse(readFileSync(new URL('../linear-algebra/data/lessons.json', import.meta.url)));
const lesson = lessons.find(l => l.n === 5);
const sections = groupLesson5(lesson.items);
assert.deepEqual(sections.flatMap(s => s.items), lesson.items);
for (const section of sections) {
  assert.ok(section.items.length, section.id);
  if (section.start) assert.ok(section.items[0].lean.startsWith('`' + section.start + '`'));
}
for (const item of lesson.items) {
  const wording = lesson5Wording(item);
  assert.ok(wording?.he && wording.en, item.lean);
}
for (const q of workbook.filter(q => q.lesson === 5 && !q.tutorial)) {
  const placements = sections.flatMap(s => s.items
    .filter(item => lesson5Key(item) === (q.concept || productConcepts[q.id]))
    .map(() => s.id));
  assert.equal(placements.length, 1, q.id);
  if (q.section) assert.equal(q.section, placements[0], q.id);
}

globalThis.document = { documentElement: { lang: 'he' } };
for (const formula of ['Aeⱼ', 'εᵢ', 'A⁻¹', '(AB)ᵢⱼ = Σₗ aᵢₗ bₗⱼ']) {
  assert.equal(md('מתקיים ' + formula + '.'), 'מתקיים <bdi dir="ltr">' + formula + '</bdi>.');
}
