import assert from 'node:assert/strict';
import { sections, paragraphs } from '../linear-algebra/private-lecture.js';
import { lectureTable, lectureFigure } from '../linear-algebra/private-lecture-figures.js';
import { privateLessonReturn, bindPrivateLesson } from '../linear-algebra/private-lesson.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';

// The eight TeX sections, all numbered items, all tabular environments and all four drawings.
assert.deepEqual(sections.map(s => s.pages[0].id), ['naturals','switch','field','unique-zero','zero-divisors','complex','plane','complex-field']);
assert.deepEqual(paragraphs.flatMap(p => p.ref || []), Array.from({length:15}, (_,i) => '1.'+(i+1)));
assert.equal(new Set(paragraphs.map(p => p.id)).size, paragraphs.length);
assert.deepEqual(paragraphs.flatMap(p => p.tables || []), ['operations','switchAdd','switchMul','axioms']);
assert.deepEqual([...new Set(paragraphs.flatMap(p => p.figure || []))], ['diagonal','clock','sets','plane']);
const activities = new Map([...QUESTIONS, ...workbook].map(q => [q.id, q]));
let saved = {step:'multiply-laws',open:true,answers:{'multiply-laws':1,'unique-zero':1}};
Object.defineProperty(globalThis, 'localStorage', {configurable:true, value:{
  getItem: () => JSON.stringify(saved),
  setItem: (_, value) => { saved = JSON.parse(value); },
}});
for (const p of paragraphs) {
  assert.ok(p.body.he && p.body.en && p.title.he && p.title.en, p.id);
  for (const id of p.activities || []) assert.ok(activities.has(id), id);
}
for (const [id, rows] of Object.entries({'sqrt-proof':3, 'unique-proof':3, 'zero-cancel':4, 'inverse-proof':4, 'conjugate-proof':3, 'complex-inverse-proof':3})) {
  assert.equal(paragraphs.find(p => p.id === id).derivation.length, rows, id);
}
for (const [id, inputs] of [
  ['les1-sqrt-proof', [['m*m+m*m','2k(k+1)'],['k*k*2','even'],['reduced']]],
  ['les1-conjugate-proof', [['a','0-b'],['b*b+a*a','ab-ba'],['(a*a)+(b*b)','arbitrary']]],
  ['les1-inverse-proof', [['a','-b','b*b+a*a','sum'],['b^2+a^2','ab-ba','1','0']]],
]) {
  const q = activities.get(id);
  for (const [i, stage] of q.steps.entries()) {
    const values = [...inputs[i]];
    for (const answer of stage.answers) {
      const expected = values.splice(0, answer.correct ? 1 : answer.entries.flat().length);
      assert.equal(checkAnswer(answer, expected), null, id);
      assert.ok(checkAnswer(answer, ['42', ...expected.slice(1)]), id + ' rejects an incorrect step');
    }
    assert.deepEqual(values, []);
  }
}
for (const language of ['he','en']) {
  globalThis.document = {documentElement:{lang:language}};
  for (const [table, rows] of [['operations',5], ['switchAdd',3], ['switchMul',3], ['axioms',6]]) {
    assert.equal(lectureTable(table).match(/<tr>/g).length, rows);
    assert.ok(lectureTable(table).includes('<caption>'));
  }
  for (const figure of ['diagonal','clock','plane','sets']) assert.ok(lectureFigure(figure).includes('<'));
  // Follow each deep link, including the old locally saved question state.
  const root = {};
  if (language === 'he') {
    bindPrivateLesson(root, undefined, activities);
    assert.ok(root.innerHTML.includes('אקסיומה 5'));
    bindPrivateLesson(root, 'mul-assoc', activities);
    assert.equal(saved.answers['mul-assoc'], 1);
    assert.equal(saved.answers['unique-proof'], 1);
    assert.equal(saved.edition, 2);
  }
  for (const p of paragraphs) {
    bindPrivateLesson(root, p.id, activities);
    assert.ok(root.innerHTML.includes('id="tutor-title"'), p.id);
    assert.ok(!root.innerHTML.includes('undefined'), p.id);
    for (const id of p.activities || []) {
      assert.ok(root.innerHTML.includes('#/play/'+id+'?tutor='+p.id), p.id);
      assert.ok(privateLessonReturn(p.id,id).includes('?step='+p.id));
    }
  }
  assert.equal(privateLessonReturn('naturals','unknown'), '');
}
