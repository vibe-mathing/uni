import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sections } from '../linear-algebra/private-lecture-5.js';
import { mathML } from '../linear-algebra/data/private-5-math.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { replayReduction, reductionDone } from '../linear-algebra/game/workbook-reduction.js';
import { bindPrivateLesson, exerciseSequence, nextLessonUrl, privateLessonReturn } from '../linear-algebra/private-lesson.js';

const pages = sections.flatMap(section => section.pages);
const blocks = pages.flatMap(p => p.blocks);
assert.equal(sections.length,6);
assert.equal(new Set(pages.map(p => p.id)).size,67);
assert.deepEqual(pages.flatMap(p => p.ref || []),Array.from({length:19},(_,i) => '5.'+(i+1)));
assert.equal(blocks.filter(b => b.length === 1).length,28);
assert.equal(blocks.find(b => b.inverseOperations).inverseOperations.length,3);
for (const block of blocks) {
  const formulas = block.inverseOperations?.flat() || (block.length === 1 ? block :
    block.slice(1).flatMap(text => [...text.matchAll(/\$([^$]+)\$/g)].map(m => m[1])));
  for (const tex of formulas) assert.ok(mathML[tex]?.startsWith('<math '),tex);
}
for (const id of ['notation','product','identity','elementary','right','left','invertible','powers']) {
  const {quiz} = pages.find(p => p.id === id);
  assert.ok(quiz.choices[quiz.correct] && quiz.explanation.he && quiz.explanation.en);
}

const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json',import.meta.url)));
const activities = new Map(workbook.map(q => [q.id,{...q,
  title:q.title || sheets.find(sheet => sheet.id === q.sheet)?.parts.find(part => part.id === q.part)?.title}]));
const root = {querySelectorAll:() => [],querySelector:() => null};
globalThis.localStorage = {getItem:() => null,setItem:() => {}};
for (const lang of ['he','en']) {
  globalThis.document = {documentElement:{lang}};
  bindPrivateLesson(root,'finished',activities,undefined,5);
  assert.equal((root.innerHTML.match(/class="tutor-paragraph"/g)||[]).length,pages.length);
  assert.equal((root.innerHTML.match(/class="lecture-display"/g)||[]).length,28);
  assert.equal((root.innerHTML.match(/data-reading-proof=/g)||[]).length,3);
  assert.doesNotMatch(root.innerHTML,/undefined|NaN|<merror|temml-error|\\begin\{|@\d+@/);
  assert.match(root.innerHTML,lang === 'en' ? /Row operation for E/ : /פעולת השורה של E/);
  for (const section of sections) {
    const end = section.pages.at(-1).id;
    const ids = section.pages.flatMap(p => p.activities || []);
    for (const [i,id] of ids.entries()) {
      assert.ok(activities.get(id).title[lang],id);
      assert.ok(privateLessonReturn(end,id,5).includes('&amp;exercise='+id));
      const next = exerciseSequence(id,end,5);
      if (i+1 < ids.length) assert.equal(next.nextUrl,'#/play/'+ids[i+1]+'?tutor='+end+'&lecture=5');
      else if (section === sections.at(-1)) assert.equal(next.nextUrl,'#/private-lesson/6');
      else assert.match(next.nextUrl,/^#\/private-lesson\/5\?step=/);
    }
  }
  assert.equal(nextLessonUrl('les4-equivalence','review-uniqueness',4),'#/private-lesson/5');
}
for (const [i,p] of pages.entries()) if (p.guided) {
  assert.equal(nextLessonUrl(p.guided,undefined,5),'#/private-lesson/5?step='+pages[i+1].id);
  for (const item of activities.get(p.guided).steps) {
    const answer = item.answers[0];
    assert.equal(checkAnswer(answer,answer.options ? [answer.correct] : (answer.example || answer.entries).flat().map(String)),null,p.guided);
    assert.ok(item.worked.formula && item.worked.reason.he && item.worked.reason.en);
  }
}
const formula = activities.get('les5-row-action-proof').steps[1].answers[0];
assert.equal(checkAnswer(formula,['b*c+a']),null);
assert.ok(checkAnswer(formula,['(a+b)*c']));

// Replay the operations printed above the arrows and compare every displayed augmented matrix.
const add = (target,source,factor) => ({kind:'add',target,source,factor});
const scale = (target,factor) => ({kind:'scale',target,factor});
const examples = [
  ['inverse-two-work','les5-inverse-2',[[add(1,0,-3)],[scale(1,'-1/2')],[add(0,1,-2)]]],
  ['inverse-three-work','les5-inverse-3',[[add(1,0,-2),add(2,0,-1)],[add(2,1,-1)],[add(0,2,-2),add(1,2,1)]]],
  ['singular-work','les5-singular-reduction',[[add(2,0,-1)],[add(0,1,-2),add(2,1,-1)]]],
];
for (const [page,id,batches] of examples) {
  const answer = activities.get(id).steps[0].answers[0];
  const {reduction} = answer;
  const matrices = pages.find(p => p.id === page).blocks.filter(b => b.length === 1)
    .flatMap(([tex]) => [...tex.matchAll(/\\aug\{[r|]+\}\{((?:[^{}]|\\frac\{\d+\}\{\d+\})+)\}/g)].map(m =>
      m[1].split('\\\\').map(row => row.split('&').map(v => v.trim().replace(/\\frac\{(\d+)\}\{(\d+)\}/,'$1/$2')))));
  assert.equal(matrices.length,batches.length+1,page);
  const operations = [];
  assert.deepEqual(replayReduction(reduction,operations),matrices[0]);
  assert.equal(reductionDone(reduction,operations),false);
  for (const [i,batch] of batches.entries()) {
    operations.push(...batch);
    assert.deepEqual(replayReduction(reduction,operations),matrices[i+1]);
  }
  assert.equal(reductionDone(reduction,operations),true);
  assert.deepEqual(answer.example.map(row => row.map(v => String(v).replace('−','-'))),matrices.at(-1));
  if (id === 'les5-singular-reduction') assert.equal(reductionDone(reduction,[...operations,scale(2,-2)]),true);
}
console.log('Lesson 5 source, formulas, all worked reductions, guided proofs and review navigation passed.');
