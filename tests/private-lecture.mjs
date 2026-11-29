import assert from 'node:assert/strict';
import { sections, paragraphs } from '../linear-algebra/private-lecture.js';
import { lectureTable, lectureFigure } from '../linear-algebra/private-lecture-figures.js';
import { operationsDraft, operationsPractice } from '../linear-algebra/private-operations.js';
import { privateLessonReturn, nextLessonUrl, exerciseSequence, bindPrivateLesson } from '../linear-algebra/private-lesson.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { md, mathText } from '../assets/js/shell.js';
import { bindWorkbook, workbookProgress, workbookSolution } from '../linear-algebra/game/workbook-view.js';

// The eight TeX sections, all numbered items, all tabular environments and all four drawings.
assert.deepEqual(sections.map(s => s.pages[0].id), ['naturals','switch','field','unique-zero','zero-divisors','complex','plane','complex-field']);
assert.deepEqual(paragraphs.flatMap(p => p.ref || []), Array.from({length:15}, (_,i) => '1.'+(i+1)));
assert.equal(new Set(paragraphs.map(p => p.id)).size, paragraphs.length);
assert.deepEqual(paragraphs.flatMap(p => p.tables || []), ['operations','switchAdd','switchMul','axioms']);
assert.deepEqual([...new Set(paragraphs.flatMap(p => p.figure || []))], ['diagonal','clock','sets','plane']);
const activities = new Map([...QUESTIONS, ...workbook].map(q => [q.id, q]));
let saved = {step:'multiply-laws',open:true,answers:{'multiply-laws':1,'unique-zero':1,closure:1}};
Object.defineProperty(globalThis, 'localStorage', {configurable:true, value:{
  getItem: () => JSON.stringify(saved),
  setItem: (_, value) => { saved = JSON.parse(value); },
}});
for (const p of paragraphs) {
  assert.ok(p.body.he && p.body.en && p.title.he && p.title.en, p.id);
  for (const id of p.activities || []) assert.ok(activities.has(id), id);
}
for (const [id, rows] of Object.entries({'unique-proof':3, 'zero-cancel':4, 'inverse-proof':4, 'conjugate-proof':3, 'complex-inverse-proof':3})) {
  assert.equal(paragraphs.find(p => p.id === id).derivation.length, rows, id);
}
for (const [id, inputs] of [
  ['les1-sqrt-proof', [['(n/m)^2=2'],['m*m+m*m'],['even'],['k*k*2'],['even'],['reduced']]],
  ['les1-conjugate-proof', [['a','0-b'],['b*b+a*a','ab-ba'],['(a*a)+(b*b)','arbitrary']]],
  ['les1-inverse-proof', [['a','-b','b*b+a*a','sum'],['b^2+a^2','ab-ba','1','0']]],
]) {
  const q = activities.get(id);
  for (const [i, stage] of q.steps.entries()) {
    const values = [...inputs[i]];
    for (const answer of stage.answers) {
      const expected = values.splice(0, answer.entries ? answer.entries.flat().length : 1);
      assert.equal(checkAnswer(answer, expected), null, id);
      assert.ok(checkAnswer(answer, ['42', ...expected.slice(1)]), id + ' rejects an incorrect step');
    }
    assert.deepEqual(values, []);
  }
}
const proof = activities.get('les1-sqrt-proof');
assert.equal(paragraphs.find(p => p.id === 'sqrt-proof').guided,proof.id);
const squared = proof.steps[0].answers[0];
for (const input of ['2=n²/m²','n*n = 2m*m','2=(n/m)(n/m)','2*m^2-n^2=0','m²=n²/2','m^2=n/2*n','n/2*n','(n/2)*n','n*n/2','n^2/2','0.5*n²']) assert.equal(checkAnswer(squared,[input]),null,input);
for (const input of ['','n/m','n/(2*n)','m²=n/(2*n)','n/2','2m²','n²/0','n²=2m','2=n/m','2=2','1/0=0','n²/(n-m)=2m²/(n-m)','n²=2x²']) assert.ok(checkAnswer(squared,[input]),input);
for (const language of ['he','en']) {
  globalThis.document = {documentElement:{lang:language}};
  const key = 'VVXXVVVXV VVVVVVV'.replaceAll(' ','').split('');
  const empty = operationsDraft();
  assert.equal((operationsPractice(empty).match(/<select /g) || []).length,16);
  const right = operationsDraft({marks:key, checked:true});
  assert.doesNotMatch(operationsPractice(right), /aria-invalid="true"|data-op-action="reveal"/);
  right.marks[0] = 'X';
  assert.equal(operationsPractice(right).match(/aria-invalid="true"/g).length,1);
  right.revealed = true;
  assert.doesNotMatch(operationsPractice(right), /<select/);
  assert.match(operationsPractice(right), /data-op-action="retry"/);
  for (const [table, rows] of [['operations',5], ['switchAdd',3], ['switchMul',3], ['axioms',6]]) {
    assert.equal(lectureTable(table).match(/<tr>/g).length, rows);
    assert.ok(lectureTable(table).includes('<caption>'));
  }
  for (const figure of ['diagonal','clock','plane','sets']) assert.ok(lectureFigure(figure).includes('<'));
  // Follow each deep link, including the old locally saved question state.
  const root = {querySelector:() => null,querySelectorAll:() => []};
  assert.match(md('הוכיחו ש־√2 אינו רציונלי'), /<math dir="ltr" aria-label="√2"><msqrt><mn>2<\/mn><\/msqrt>/);
  assert.match(mathText('√(a² + b²)'), /<msqrt><msup><mi>a<\/mi>.*<mo>\+<\/mo>.*<mi>b<\/mi>/);
  assert.match(md('√2 = n/m'), /<mfrac><mi>n<\/mi><mi>m<\/mi><\/mfrac>/);
  assert.match(workbookSolution(proof), /<msqrt>/);
  if (language === 'he') {
    bindPrivateLesson(root, undefined, activities);
    assert.ok(root.innerHTML.includes('id="title-multiply-laws"'));
    bindPrivateLesson(root, 'mul-assoc', activities);
    assert.equal(saved.answers['mul-assoc'], 1);
    assert.equal(saved.answers['unique-proof'], 1);
    assert.equal(saved.edition, 2);
    assert.equal(saved.answers['closure-singleton'], undefined);
  }
  for (const p of paragraphs) {
    bindPrivateLesson(root, p.id, activities);
    assert.ok(root.innerHTML.includes('id="tutor-title"'), p.id);
    assert.ok(!root.innerHTML.includes('undefined'), p.id);
    assert.ok(root.innerHTML.includes('data-paragraph="naturals"'), 'Earlier notes stay visible');
    for (const id of p.activities || []) {
      assert.ok(privateLessonReturn(p.id,id).includes('?step='+p.id));
    }
  }
  bindPrivateLesson(root, 'naturals', activities);
  for (const section of sections) {
    const end = section.pages.at(-1).id;
    const ids = [...new Set(section.pages.flatMap(p => p.activities || []))];
    for (const p of section.pages) {
      const block = root.innerHTML.split('data-paragraph="'+p.id+'"')[1].split('</section>')[0];
      assert.deepEqual([...block.matchAll(/href="#\/play\/([^?"]+)\?tutor=([^"]+)"/g)].map(m => [m[1],m[2]]),
        p.inlineProof ? [[p.inlineProof,p.id]] : p.id === end ? ids.map(id => [id,end]) : [], p.id);
    }
    ids.forEach((id,i) => {
      assert.ok(privateLessonReturn(end,id).includes('&amp;exercise='+id));
      assert.ok(root.innerHTML.includes(language === 'he' ? 'לתרגיל '+(i+1)+' לחץ כאן' : 'Open exercise '+(i+1)));
    });
  }
  assert.ok(root.innerHTML.includes('data-paragraph="exercise-complex"'), 'Revisiting an earlier paragraph preserves the rest of the notes');
  assert.equal(privateLessonReturn('naturals','unknown'), '');
}
const oldKey = 'uni.la.workbook.les1-sqrt-proof.v1';
const newKey = 'uni.la.workbook.les1-sqrt-proof.v2';
let drafts = {[oldKey]: {step:1,values:{'0-0-0':'2m²'}}};
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key => JSON.stringify(drafts[key] ?? null)}});
assert.equal(workbookProgress(proof),'In progress');
drafts[newKey] = {step:6,values:{},revealed:{2:true}};
assert.equal(workbookProgress(proof),'Solution read');
drafts[oldKey].step = 3;
assert.equal(workbookProgress(proof),'Completed');
delete drafts[oldKey];
const continueUrl = '#/private-lesson/1?step=reals';
assert.equal(nextLessonUrl(proof.id, 'irrationals'),continueUrl);
assert.equal(nextLessonUrl(proof.id),continueUrl);
const closingIds = ['les1-residue-fields','z12-not-field','zero-right-factor','les1-complex-identities'];
const closingUrl = id => '#/play/'+id+'?tutor=exercise-complex';
for (let i = 0; i < closingIds.length; i++) {
  const sequence = exerciseSequence(closingIds[i],'exercise-complex');
  assert.equal(sequence.position,'Review exercise '+(i+1)+' of 4');
  assert.equal(sequence.nextUrl,i === 3 ? '#/private-lesson/2' : closingUrl(closingIds[i+1]));
  assert.equal(sequence.backUrl,'#/private-lesson/1?step=exercise-complex&exercise='+closingIds[i]);
}
assert.equal(nextLessonUrl('les1-residue-fields','exercise-fields'),closingUrl('z12-not-field'));
assert.equal(nextLessonUrl('cancel-add','axiom-table'),'#/play/neg-neg?tutor=axiom-table');
assert.equal(nextLessonUrl('ex1-3a','axiom-table'),'#/private-lesson/1?step=unique-zero');
assert.equal(exerciseSequence('cancel-add',null),null);
assert.equal(nextLessonUrl('ex1-4a','naturals'),'');
const completedView = {};
bindWorkbook(completedView,proof,{continueUrl});
assert.ok(completedView.innerHTML.includes('href="' + continueUrl + '"'));
assert.ok(completedView.innerHTML.includes('data-proof-retry'));
drafts[newKey].revealed = {};
assert.equal(workbookProgress(proof),'Completed');
bindWorkbook(completedView,proof,{continueUrl});
assert.ok(completedView.innerHTML.includes('href="' + continueUrl + '"'));
assert.ok(!completedView.innerHTML.includes('data-proof-retry'));
