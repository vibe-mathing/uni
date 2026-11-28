import assert from 'node:assert/strict';
import { operated, reduced, satisfies } from '../linear-algebra/game/gaussian.js';
import { checkAnswer } from '../linear-algebra/game/workbook.js';
import { sheet4Homogeneous } from '../linear-algebra/game/sheet4-homogeneous.js';

const [a,b,c] = sheet4Homogeneous;
assert.deepEqual(sheet4Homogeneous.map(q => [q.id,q.lesson,q.sheet,q.part]),[
  ['ex4-1a',4,'ex4','1א'],['ex4-1b',4,'ex4','1ב'],['ex4-1c',4,'ex4','1ג'],
]);
const original = a.steps[0].answers[0].reduction.matrix.map(row => row.map(String));
const add = (target,source,factor) => ({kind:'add',target,source,factor});
const rr = [add(1,0,'-2'),add(2,0,'1'),add(2,1,'-3')].reduce(operated,original);
assert.deepEqual(rr,[['1','2','0','-1','3'],['0','0','1','2','-1'],['0','0','0','0','0']]);
assert.ok(reduced(rr));
assert.deepEqual([add(2,0,'1'),add(1,0,'-2'),add(2,1,'-3')].reduce(operated,original),rr);
assert.deepEqual(a.steps[1].matrices.R.map(row => row.map(String)),rr);

const submissions = [
  [[],[['6/2'],['nonpivot']],[['-4/2','1','0','0','0'],['1','0','-2','1','0'],['-3','0','1','0','1']],[['t*v2+s*v4+u*v5']]],
  [[['both'],['sum']],[['zero'],['member']],[['scale'],['zero']]],
  [[['b'],['forward']],[['difference'],['kernel']],[['reconstruct'],['reverse']]],
];
for (const [i,q] of sheet4Homogeneous.entries()) {
  assert.equal(q.steps.length,submissions[i].length);
  for (const [s,item] of q.steps.entries()) {
    if (q === a && s === 0) continue;
    assert.equal(item.answers.length,submissions[i][s].length);
    for (const [j,answer] of item.answers.entries()) {
      assert.equal(checkAnswer(answer,submissions[i][s][j]),null,q.id);
      assert.ok(checkAnswer(answer,[]),q.id);
      if (answer.options) for (const {value} of answer.options.filter(o => o.value !== answer.correct)) {
        assert.ok(checkAnswer(answer,[value]),q.id);
      }
    }
  }
}
const coords = a.steps[2].answers;
assert.equal(checkAnswer(coords[0],['-1','1','0','0','0']).index,0);
for (const answer of coords) {
  const vector = answer.entries.map(([v]) => String(v));
  assert.ok(satisfies(original.map(row => [...row,'0']),vector,true));
}
const element = a.steps[3].answers[0];
for (const expression of [
  '(-2t+s-3u,t,-2s+u,s,u)',
  's*(-3,0,1,0,1)+p*(1,0,-2,1,0)+q*(-2,1,0,0,0)',
  'a*v₄+b*v⁽⁵⁾+c*v2','(a+b)*v2+b*v4+c*v5',
]) assert.equal(checkAnswer(element,[expression]),null,expression);
for (const expression of ['t*v2+s*v4','(0,0,0,0,1)','t*v2+s*v2+u*v5','t*v3','[s,t]','s*v4*t+v2+v5']) {
  const error = checkAnswer(element,[expression]);
  assert.ok(error.detail.he && error.detail.en,expression);
}
