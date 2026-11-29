import assert from 'node:assert/strict';
import { sections } from '../linear-algebra/private-lecture-3.js';
import { bindPrivateLesson, exerciseSequence, nextLessonUrl } from '../linear-algebra/private-lesson.js';
import { mathML } from '../linear-algebra/data/private-3-math.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';

const pages = sections.flatMap(s => s.pages);
const blocks = pages.flatMap(p => p.blocks);
const definitions = pages.filter(p => p.title.en.startsWith('Definition'));
assert.deepEqual(pages.flatMap(p => p.ref || []),Array.from({length:27},(_,i)=>'3.'+(i+1)));
assert.equal(sections.length,7);
assert.equal(new Set(pages.map(p=>p.id)).size,pages.length);
assert.equal(definitions.length,16);
for (const page of definitions) assert.ok(page.quiz && page.quiz.choices[page.quiz.correct],page.id);
assert.deepEqual(blocks.flatMap(b=>b.figure || []),['rotation','stretch','stairs']);
assert.deepEqual(blocks.flatMap(b=>b.table || []),['rhs']);
assert.equal(blocks.filter(b=>b.length===1).length,68);
for (const block of blocks.filter(Array.isArray)) {
  const formulas = block.length === 1 ? block : block.slice(1).flatMap(t=>[...t.matchAll(/\$([^$]+)\$/g)].map(m=>m[1]));
  for (const tex of formulas) assert.ok(mathML[tex]?.startsWith('<math '),tex);
}
assert.ok(pages.find(p=>p.id==='worked-pivot-two').blocks.some(b=>b.length===1 && b[0].includes('0 & 0 & 0 & 2 & 6')));
assert.ok(pages.find(p=>p.id==='worked-solution').blocks.some(b=>b.length===1 && b[0].includes('1 - 2t')));
const activities = new Map([...QUESTIONS,...workbook].map(q=>[q.id,q]));
const root = {querySelectorAll:()=>[],querySelector:()=>null};
globalThis.localStorage = {getItem:()=>null,setItem:()=>{}};
for (const lang of ['en','he']) {
  globalThis.document = {documentElement:{lang}};
  bindPrivateLesson(root,'finished',activities,undefined,3);
  const html = root.innerHTML;
  assert.doesNotMatch(html,/undefined|NaN|@[\d]+@|\\ref\{|\\textbf|<merror/);
  assert.equal((html.match(/class="tutor-paragraph"/g)||[]).length,pages.length);
  assert.equal((html.match(/data-reading-proof=/g)||[]).length,2);
  assert.equal((html.match(/scope="row"/g)||[]).length,5);
  assert.equal((html.match(/class="lecture-display"/g)||[]).length,68);
  assert.match(html,lang==='en' ? /Prove both inclusions/ : /צריך להוכיח את שתי ההכלות/);
  const review = ['les2-prime-factors','les2-division-uniqueness','les2-five-tables','char-prime-6'];
  for (const [i,id] of review.entries()) {
    const sequence = exerciseSequence(id,'field-review',2);
    assert.equal(sequence.nextUrl,i===3 ? '#/private-lesson/3' : '#/play/'+review[i+1]+'?tutor=field-review&lecture=2');
    assert.equal(sequence.backUrl,'#/private-lesson/2?step=field-review&exercise='+id);
  }
  assert.equal(nextLessonUrl('les3-pivot-proof',undefined,3),'#/private-lesson/3?step=reduced-existence');
  assert.equal(nextLessonUrl('tut3-10','review-reduction',3),'#/private-lesson/3?step=finished');
}
for (const [id,inputs] of [['les3-pivot-proof',['-h+b','b','1']],['les3-equivalence-proof',['d*c+b','-c','2']]]) {
  const q=activities.get(id);
  q.steps.forEach((s,i)=>{
    assert.equal(checkAnswer(s.answers[0],[inputs[i]]),null);
    assert.ok(checkAnswer(s.answers[0],['999']));
  });
}
for (const id of ['tut3-3','tut3-5']) {
  const a = activities.get(id).steps[0].answers[0];
  const matrix = a.example.map(row=>row.map(x=>x==='3/2'?1.5:x==='−1/2'?-0.5:Number(x)));
  assert.ok(a.reduction.acceptMatrix(matrix.map(row=>row.map(String))),id);
}
for (const id of ['tut3-4','tut3-10']) {
  const a=activities.get(id).steps[0].answers.at(-1);
  assert.equal(checkAnswer(a,a.example.flat()),null,id);
}
console.log('Private lecture 3 content, formulas, proofs and review navigation passed.');
