import assert from 'node:assert/strict';
import { sections } from '../linear-algebra/private-lecture-4.js';
import { mathML } from '../linear-algebra/data/private-4-math.js';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { bindPrivateLesson, exerciseSequence, privateLessonReturn, nextLessonUrl } from '../linear-algebra/private-lesson.js';

const pages=sections.flatMap(s=>s.pages);
const blocks=pages.flatMap(p=>p.blocks);
assert.equal(sections.length,4);
assert.equal(pages.length,new Set(pages.map(p=>p.id)).size);
assert.deepEqual(pages.flatMap(p=>p.ref||[]),Array.from({length:9},(_,i)=>'4.'+(i+1)));
assert.equal(blocks.filter(b=>b.length===1).length,16);
const diagrams=blocks.flatMap(b=>b.diagram||[]);
assert.equal(diagrams.length,10);
assert.deepEqual(diagrams.map(d=>[d.rows.length,d.rows[0].length]),[[4,4],[4,7],[5,7],[4,7],[4,7],[4,7],[6,11],[5,11],[5,11],[7,15]]);
assert.deepEqual(diagrams[5].search,[[2,5,4,7]]);
assert.deepEqual(diagrams[8].search,[[3,9,5,11]]);
assert.deepEqual(diagrams[9].columns,{4:'j₁',8:'j₂',12:'jᵣ'});
for (const d of diagrams) {
  for(const row of d.rows) assert.equal(row.length,d.rows[0].length);
  for(const [t,l,b,r] of [...d.zero,...d.search]) assert.ok(t>=1 && t<=b && b<=d.rows.length && l>=1 && l<=r && r<=d.rows[0].length);
}
for (const b of blocks.filter(Array.isArray)) {
  const formulas=b.length===1 ? b : b.slice(1).flatMap(t=>[...t.matchAll(/\$([^$]+)\$/g)].map(m=>m[1]));
  for(const tex of formulas) assert.ok(mathML[tex]?.startsWith('<math '),tex);
}
const activities=new Map(workbook.map(q=>[q.id,q]));
const root={querySelectorAll:()=>[],querySelector:()=>null};
const saved=new Map();
globalThis.localStorage={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)};
for(const lang of ['he','en']) {
  globalThis.document={documentElement:{lang}};
  bindPrivateLesson(root,'finished',activities,undefined,4);
  const html=root.innerHTML;
  assert.equal((html.match(/class="tutor-paragraph"/g)||[]).length,pages.length);
  assert.equal((html.match(/class="pivot-diagram"/g)||[]).length,10);
  assert.equal((html.match(/class="lecture-display"/g)||[]).length,16);
  assert.equal((html.match(/data-reading-proof=/g)||[]).length,2);
  assert.ok(html.includes(lang==='en'?'the entry to clear':'את האיבר שיש לאפס'));
  assert.doesNotMatch(html,/undefined|NaN|<merror|\\ref\{|\\begin\{|@\d+@/);
  for(const p of pages.filter(p=>p.title.en.startsWith('Definition'))) assert.ok(p.quiz?.choices[p.quiz.correct]);
  for(const section of sections) {
    const end=section.pages.at(-1).id;
    const ids=section.pages.flatMap(p=>p.activities||[]);
    for(const [i,id] of ids.entries()){
      const sequence=exerciseSequence(id,end,4);
      assert.ok(activities.has(id));
      assert.ok(privateLessonReturn(end,id,4).includes('&amp;exercise='+id));
      if(i<ids.length-1)assert.equal(sequence.nextUrl,'#/play/'+ids[i+1]+'?tutor='+end+'&lecture=4');
    }
  }
  assert.equal(exerciseSequence('tut3-10','review-reduction',3).nextUrl,'#/private-lesson/4');
  assert.equal(nextLessonUrl('les4-preserve-pivots',undefined,4),'#/private-lesson/4?step=induction');
  assert.equal(nextLessonUrl('les4-uniqueness-proof',undefined,4),'#/private-lesson/4?step=identical-pivots');
  assert.equal(nextLessonUrl('les4-equivalence','review-uniqueness',4),'#/private-lesson/4?step=finished');
}
for(const id of ['les4-homogeneous','les4-pivot-witness','les4-coefficient-witness']){
  const answer=activities.get(id).steps.at(-1).answers[0];
  assert.equal(checkAnswer(answer,answer.example.flat().map(String)),null,id);
}
console.log('Private lesson 4: source sequence, diagrams, equations, proof and review routes passed.');
