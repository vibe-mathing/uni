import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { matchesSystemRow, sheetThree } from '../linear-algebra/game/sheet-three.js';
import { reduced, operated } from '../linear-algebra/game/gaussian.js';
import { checkGeneralElement } from '../linear-algebra/game/general-element.js';

const sheets = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json', import.meta.url)));
const qs = [...workbook,...sheetThree];
assert.equal(new Set(qs.map(q => q.id)).size, qs.length);
for (const q of qs.filter(q => q.sheet)) {
  assert.ok(sheets.find(s => s.id === q.sheet)?.parts.some(p => p.id === q.part), q.id);
}
const solutions = {
  'trig-unit-circle': [['5'], ['-6/10,0.8']],
  'trig-quarter-turn': [['-8/10,0.6'], ['-4,3']],
  'ex1-4a':[['3,-1','8,1'],['2,3','13']],
  'ex1-4b':[['.20,-2/5'],['-4/5,-1.40']],
  'ex1-4c':[['2'],['-1,0']],
  'ex2-4a':[['7,5','0,6','14,2']],
  'ex2-5a':[['0,1,2,3,1,2,3,0,2,3,0,1,3,0,1,2'],['0,0,0,0,0,1,2,3,0,2,0,2,0,3,2,1']],
  'ex2-5c':[['1,4,5,2,3,6']],
  'ex2-5b':[['true','false','true'],['false']],
  'ex2-5e':[['0,2,4,0,2,4'],['false']],
  'ex4-2b':[['1,-2,1'],['-2,1,1']],
  'ex5-1a':[['7,2,3,1','1,2,3,7'],['false']],
  'ex5-1b':[['2,2','3,3'],['7,0,2,0','-1,6,4,-1,3,1,4,-3,5']],
  'ex5-1c':[['32','4,5,6,8,10,12,12,15,18']],
  'ex5-1d':[['true','false','true','false','true','true'],['-2,1,-1,1,2,1','-1,1','-1,3,4','1,0,1,2,1,1,2,2,1'],['-5,1','-5,1']],
  'les6-transpose':[['3,2'],['1,0,-1,3,2,1']],
  'ex5-2b':[['4']],
  'ex5-2c':[['-2,3,4']],
  'ex5-2d':[['8,-2,13']],
  'les5-elementary':[['1,0,0,0,1,0,2,0,1'],['1,2,3,4,7,10'],['1,0,0,0,1,0,-2,0,1']],
  'les5-right-inverse':[['1','1,0,2,0'],['true','false']],
  'les5-kernel-test':[['1,1,-1'],['false']],
  'quiz1-2a':[['1,0,0,0,1,0,0,0,1'],['true'],['-2/8,.25,1/4,0,-1/2,.25,1/4,.25,0']],
  'les6-trace':[['5'],['0']],
  'les6-transpose-product':[['1,9,3,4'],['1,3,9,4']],
  'les6-symmetric-parts':[['1,1,1,3','0,1,-1,0']],
  'les6-column-relation':[['-1/2,1,-1/2'],['false']],
  'les6-left-right':[['1,2,5,9','5,2,13,5']],
  'les6-column-inverse':[['-5,2,3,-1']],
  'les6-normal-form':[['2'],['1,0,0,0,0,1,0,0']],
  'les6-trace-products':[['32','4,10,18'],['32','32']],
  'les6-cyclic-trace':[['1','1','0']],
  'les6-commutator':[['1,0,0,-1','0'],['1,0,0,1','true']],
};
for (const [id,steps] of Object.entries(solutions)) for (const [s,step] of workbook.find(q => q.id === id).steps.entries()) {
  assert.equal(step.answers.length, steps[s].length);
  for (const [a,answer] of step.answers.entries()) {
    assert.equal(checkAnswer(answer,steps[s][a].split(',')),null,id);
    assert.ok(checkAnswer(answer,[]),id);
  }
}
const witness = workbook.find(q => q.id === 'ex4-2b').steps[0].answers[0];
assert.equal(checkAnswer(witness,['2','-6','2']), null); // belongs to B only
assert.equal(checkAnswer(witness,['0','0','0']).code,'witness');
assert.equal(checkAnswer(witness,['1','1','1']).code,'witness');
const [a,b,c,d,f,g] = sheetThree.map(q => q.systems[0].matrix);
for (const [m,source] of [[a,'(3-2t,1+t,t)'],[b,'(2-3s,s,-1,5)'],[c,'(u,1-2v,4+v,v)'],[d,'(5,0,-2)']]) {
  assert.ok(reduced(m));
  assert.equal(checkGeneralElement(m,source),'');
}
assert.equal(matchesSystemRow('3 = 2x₃ + x_1', a[0]),true);
assert.equal(matchesSystemRow('x1 = 3 - 2x_{3}', a[0]),true);
assert.equal(matchesSystemRow('x1 = 3 + 2x3', a[0]),false);
assert.equal(matchesSystemRow('x1 + 2x4 = 3', a[0]),false);
assert.equal(matchesSystemRow('0 = 2',sheetThree[2].systems[1].matrix[2]),true);
assert.equal(matchesSystemRow('0 = 0',sheetThree[2].systems[1].matrix[2]),false);
const add = (target,source,factor) => ({kind:'add',target,source,factor});
assert.deepEqual([{kind:'scale',target:0,factor:'1/2'},add(1,0,'-1'),add(0,1,'-2')].reduce(operated,f),
  [['1','0','-5'],['0','1','2']]);
assert.deepEqual([{kind:'swap',target:0,source:1},add(2,0,'-2'),add(2,1,'1'),add(0,1,'-2')].reduce(operated,g),
  [['1','0','-1','2'],['0','1','2','1'],['0','0','0','0']]);
