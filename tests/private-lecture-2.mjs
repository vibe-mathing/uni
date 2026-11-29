import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sections } from '../linear-algebra/private-lecture-2.js';
import { bindPrivateLesson, privateLessonReturn, nextLessonUrl } from '../linear-algebra/private-lesson.js';
import { lectureFigure, lectureTable } from '../linear-algebra/private-lecture-figures.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { QUESTIONS } from '../linear-algebra/game/questions.js';
import { divisionProof, fermatProof, primeFactors, residueTables } from '../linear-algebra/private-proofs-2.js';

const pages = sections.flatMap(s => s.pages);
const divisor = pages.find(p => p.id === 'divisibility');
const divisionTable = pages.find(p => p.id === 'division-table');
const zeroExample = divisionTable.quiz;
assert.match(divisor.formula, /q ≥ 0/);
assert.match(divisor.body.en, /m and n be positive integers/);
assert.match(pages.find(p => p.id === 'division-theorem').formula, /m,n ∈ ℕ/);
assert.match(divisionTable.note.he, /7 = 0·8 \+ 7/);
assert.equal(zeroExample.choices[zeroExample.correct], '(q,r) = (0,5)');
assert.match(zeroExample.explanation.he, /5 = 0·9 \+ 5/);
const reasons = JSON.parse(readFileSync(new URL('../linear-algebra/data/reasons.json',import.meta.url)));
const definition = reasons.find(r => r.id === 'divides_def');
assert.equal(definition.heStatement, divisor.body.he);
assert.equal(definition.enStatement, divisor.body.en);
assert.equal(sections.length,6);
assert.deepEqual(pages.flatMap(p => p.ref || []), Array.from({length:18},(_,i) => '2.'+(i+1)));
assert.equal(new Set(pages.map(p => p.id)).size,pages.length);
assert.deepEqual(pages.flatMap(p => p.figure || []),['primes','divisionLine','clockFive']);
assert.deepEqual(pages.flatMap(p => p.tables || []),['divisionExamples','fiveAdd','fiveMul']);
const activities = new Map([...workbook,...QUESTIONS].map(q => [q.id,q]));
const saved = new Map();
globalThis.localStorage = {getItem:k=>saved.get(k) ?? null,setItem:(k,v)=>saved.set(k,v)};
const root = {querySelectorAll:()=>[],querySelector:()=>null};
for (const lang of ['he','en']) {
  globalThis.document = {documentElement:{lang}};
  for (const p of pages) {
    assert.ok(p.title[lang] && p.body?.[lang],p.id);
    if (p.quiz) assert.ok(p.quiz.choices[p.quiz.correct] != null && p.quiz.explanation[lang],p.id);
    if (p.figure) assert.ok(lectureFigure(p.figure).length>180,p.id);
  }
  assert.equal(lectureTable('divisionExamples').match(/<tr>/g).length,5);
  for (const table of ['fiveAdd','fiveMul']) assert.equal(lectureTable(table).match(/<td>/g).length,25);
  bindPrivateLesson(root,'finished',activities,undefined,1);
  assert.match(root.innerHTML,/href="#\/private-lesson\/2"/);
  const first = saved.get('uni.la.private-lesson.1');
  bindPrivateLesson(root,'finished',activities,undefined,2);
  assert.equal(saved.get('uni.la.private-lesson.1'),first);
  assert.equal(root.innerHTML.match(/class="tutor-paragraph"/g).length,pages.length);
  assert.equal(root.innerHTML.match(/data-reading-proof=/g).length,2);
  assert.ok(!root.innerHTML.includes('undefined'));
  for (const section of sections) {
    const end = section.pages.at(-1).id;
    for (const id of section.pages.flatMap(p => p.activities || [])) {
      assert.ok(activities.has(id),id);
      assert.ok(root.innerHTML.includes('#/play/'+id+'?tutor='+end+'&amp;lecture=2'),id);
      assert.ok(privateLessonReturn(end,id,2).includes('#/private-lesson/2?step='+end+'&amp;exercise='+id),id);
    }
  }
}
assert.equal(nextLessonUrl(divisionProof.id,undefined,2),'#/private-lesson/2?step=residues');
assert.equal(nextLessonUrl(fermatProof.id,undefined,2),'#/private-lesson/2?step=fermat-example');
assert.equal(nextLessonUrl(fermatProof.id,'integer-fermat-example',2),'#/private-lesson/2?step=copies-of-one');
assert.equal(privateLessonReturn('division-unique','ex2-4a',1),'');
for (const [q,values] of [
  [divisionProof,[["q'n-n*q"],['n*q'],['at-least'],['upper']]],
  [fermatProof,[['permutation'],['p+1-2'],['nonzero'],['assoc'],['1']]],
  [primeFactors,[['2','1','1'],['7'],['multiplicity']]],
  [residueTables,[(Array.from({length:25},(_,i)=>String((Math.floor(i/5)+i%5)%5))),
    Array.from({length:25},(_,i)=>String(Math.floor(i/5)*(i%5)%5)),['1','3','2','4']]],
]) {
  const answers = q.steps.flatMap(s=>s.answers);
  assert.equal(answers.length,values.length);
  answers.forEach((answer,i)=>{
    assert.ok(checkAnswer(answer,['99',...values[i].slice(1)]),q.id);
    assert.equal(checkAnswer(answer,values[i]),null,q.id);
  });
}
const difference = divisionProof.steps[0].answers[0];
assert.equal(divisionProof.formula,'(1)   m = q·n + r = q′·n + r′,   0 ≤ r,r′ < n');
for (const input of ["n*(q'-q)",'n(q′−q)',"r-r' = q'n - qn"]) assert.equal(checkAnswer(difference,[input]),null,input);
for (const input of ["n*(q-q')",'n*(t-q)','0']) assert.ok(checkAnswer(difference,[input]),input);
assert.equal(checkAnswer(difference,['q′·n − q·n']),null);
const oldProgress = divisionProof.migrateProgress({step:4,values:{'0-0-0':'q*n'},revealed:{1:true}});
assert.equal(oldProgress.step,4);
assert.deepEqual(oldProgress.revealed,{0:true});
assert.equal(oldProgress.values['1-0-0'],'q*n');
