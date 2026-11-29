import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sections } from '../linear-algebra/private-lecture-6.js';
import { mathML } from '../linear-algebra/data/private-6-math.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { columnMatrix, reachedColumnGoal } from '../linear-algebra/game/column-workspace.js';
import { bindPrivateLesson, exerciseSequence, nextLessonUrl, privateLessonReturn } from '../linear-algebra/private-lesson.js';

const pages = sections.flatMap(s => s.pages);
assert.equal(sections.length,8);
assert.equal(pages.length,new Set(pages.map(p => p.id)).size);
assert.deepEqual(pages.flatMap(p => p.ref || []),Array.from({length:24},(_,i) => '6.'+(i+1)));
const blocks = pages.flatMap(p => p.blocks);
assert.equal(blocks.filter(b => b.length === 1).length,28); // 27 source displays and the expanded induction step.
assert.equal(blocks.find(b => b.columns).rows.length,3);
for (const b of blocks) {
  const prose = b.columns ? b.rows.flat().flatMap(c => [c.he,c.en]) : b.slice(1);
  const formulas = b.length === 1 ? b : prose.flatMap(s => [...s.matchAll(/\$([^$]+)\$/g)].map(m => m[1]));
  for (const tex of formulas) assert.ok(mathML[tex]?.startsWith('<math '),tex);
}
for (const id of ['transpose','symmetric','antisymmetric','trivial','column-ops','equivalent','rank','trace']) {
  const {quiz} = pages.find(p => p.id === id);
  assert.ok(quiz.choices[quiz.correct] && quiz.explanation.he && quiz.explanation.en,id);
}
const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json',import.meta.url)));
const activities = new Map(workbook.map(q => [q.id,{...q,
  title:q.title || sheets.find(s => s.id === q.sheet)?.parts.find(p => p.id === q.part)?.title}]));
const root = {querySelectorAll:() => [],querySelector:() => null};
globalThis.localStorage = {getItem:() => null,setItem:() => {}};
for (const lang of ['he','en']) {
  globalThis.document = {documentElement:{lang}};
  bindPrivateLesson(root,'finished',activities,undefined,6);
  assert.equal((root.innerHTML.match(/class="tutor-paragraph"/g)||[]).length,pages.length);
  assert.equal((root.innerHTML.match(/data-reading-proof=/g)||[]).length,3);
  assert.doesNotMatch(root.innerHTML,/undefined|NaN|<merror|temml-error|\\begin\{|@\d+@/);
  assert.ok(root.innerHTML.includes(lang==='he'?'מה משתנה במטריצה?':'What changes in the matrix?'));
  assert.equal(nextLessonUrl('quiz1-2a','review-algorithm',5),'#/private-lesson/6');
  for (const section of sections) {
    const end = section.pages.at(-1).id;
    const ids = section.pages.flatMap(p => p.activities || []);
    assert.ok(ids.length,end);
    for (const [i,id] of ids.entries()) {
      assert.ok(activities.get(id).title[lang],id);
      for (const step of activities.get(id).steps) {
        if (step.columnWorkspace) {
          const ws = step.columnWorkspace;
          assert.ok(reachedColumnGoal(ws,ws.exampleOperations),id);
          const matrix = columnMatrix(ws,ws.exampleOperations);
          assert.deepEqual(ws.split ? matrix.slice(ws.split) : matrix,step.answers[0].entries.map(row => row.map(String)),id);
        }
        for (const answer of step.answers) {
          const model = answer.options ? [answer.correct] : 'choice' in answer ? [String(answer.choice)] : (answer.example || answer.entries).flat().map(String);
          assert.equal(checkAnswer(answer,model),null,id);
        }
      }
      assert.ok(privateLessonReturn(end,id,6).includes('&amp;exercise='+id));
      const next = exerciseSequence(id,end,6);
      if (i+1 < ids.length) assert.equal(next.nextUrl,'#/play/'+ids[i+1]+'?tutor='+end+'&lecture=6');
      else assert.match(next.nextUrl,/^#\/private-lesson\/6\?step=/);
    }
  }
}
for (const [i,p] of pages.entries()) if (p.guided) {
  assert.equal(nextLessonUrl(p.guided,undefined,6),'#/private-lesson/6?step='+pages[i+1].id);
  for (const item of activities.get(p.guided).steps) {
    const a = item.answers[0];
    assert.equal(checkAnswer(a,a.options ? [a.correct] : a.entries.flat().map(String)),null);
    assert.ok(checkAnswer(a,a.options ? [a.options.find(o => o.value!==a.correct).value] : ['99','99']));
    assert.ok(item.worked.reason.he && item.worked.reason.en && item.worked.formula);
  }
}
assert.equal(checkAnswer(activities.get('les6-decomposition-proof').steps[0].answers[0],['a/2+b/2','(a-b)/2']),null);
const a = activities.get('les6-column-relation').steps[0].answers[0];
assert.equal(checkAnswer(a,a.example.flat().map(String)),null);
assert.equal(checkAnswer(a,['-3','6','-3']),null);

// Every numeric matrix printed along the two chains agrees with the operations above the arrows.
const add = (target,source,factor) => ({kind:'add',target,source,factor});
const examples = [
  ['inverse-work','les6-column-inverse',0,[[],[add(1,0,'-2')],[{kind:'scale',target:1,factor:'-1'}],[add(0,1,'-3')]]],
  ['normal-example','les6-normal-form',1,[[add(1,0,'-2'),add(3,0,'-3')],[add(3,2,'-4')],[{kind:'swap',target:1,source:2}]]],
];
for (const [page,id,step,batches] of examples) {
  const formula = pages.find(p => p.id===page).blocks.find(b => b.length===1)[0];
  const matrices = [...formula.matchAll(/\\begin\{bmatrix\}(.+?)\\end\{bmatrix\}/g)]
    .map(m => m[1].replaceAll('\\hline','').split('\\\\').map(row => row.split('&').map(s => s.trim())));
  assert.equal(matrices.length,batches.length);
  const ops = [];
  for (const [i,batch] of batches.entries()) {
    ops.push(...batch);
    assert.deepEqual(columnMatrix(activities.get(id).steps[step].columnWorkspace,ops),matrices[i]);
  }
}
console.log('Private lesson 6: coverage, bilingual formulas, proof steps, displayed column operations, review and onward routes passed.');
