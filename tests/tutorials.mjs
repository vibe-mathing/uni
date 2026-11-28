import assert from 'node:assert/strict';
import {workbook, checkAnswer} from '../linear-algebra/game/workbook.js';
const add = (target,source,factor) => ({kind:'add',target,source,factor});
const scale = (target,factor) => ({kind:'scale',target,factor});
const swap = (target,source) => ({kind:'swap',target,source});
const A = [add(2,0,-1),add(2,1,-1),add(0,1,-1)];
const B = [add(2,0,-1),add(1,0,'1/2'),scale(1,'2/7'),add(0,1,-5),scale(0,'1/2')];
const C = [swap(0,2),add(1,0,2),add(2,0,-2),scale(1,'1/5'),add(2,1,1),scale(2,'-5/7'),add(1,2,'-3/5'),add(0,2,-1),add(0,1,-2)];
const cases = {
  'tut4-1':[[[-6,7],[2,-1],[5,3],[-1,-1]]],
  'tut4-2':[[[[scale(0,9),add(1,0,-7),add(2,0,-7),add(0,1,-5),add(2,1,-7),scale(2,8),add(0,2,-2),add(1,2,-5)]]],[[7,1,2]]],
  'tut4-3':[[[[add(1,0,-4),add(2,0,-7),add(2,1,-2),scale(1,'-1/3'),add(0,1,-2)]]],[['infinite'],['(-1/3,2/3,0)+s*(1,-2,1)']],[[5],[3,1],[4,3]]],
  'tut4-4':[[[A]],[[B]],[['true']]],
  'tut4-5':[[[C]],[[2],[3],['false']]],
  'tut4-R1':[[[-2,-3],[0,2],[-1,-2]]], 'tut4-R2':[[['(t,s,2-t-s)']]],
  'tut5-1':[[[0,-3,0,3]],[[2,1,2,-1]],[[3,-2,3,2]]],
  'tut5-2':[[[2,-1],['-1/5','2/5']]],
  'tut5-3':[[[-1,2]],[[4,2,1,2]],[[0,1,-1,0]]],
  'tut5-4':[[[2,-3],[5,1]]], 'tut5-5':[[[-3,2,3,-2]],[[3,1,-3,-1]]],
  'tut5-6':[[[0,1,1,0]],[[2,-5,-2,-1]]],
  'tut5-7':[[[-1,0],[0,'1/32']],[[2],['-1/3',1,'1/3']],[[1],[2,'-2/5','4/5','6/5','2/5']]],
  'tut5-8':[[['2c+b+a'],['a-2c+b'],['2(a+b)']]],
  'tut5-9':[[[1,0],[3],['1','-1/3','1/3']]],
  'tut5-10':[[['3s*c*c-s*s*s'],['s*(3-4s²)']]],
  'tut5-11':[[[1,3,0,0,0,1]]],
  'tut5-12':[[[3]],[[[add(1,0,-3),add(2,0,-3),add(2,1,-1),scale(1,'-1/2'),add(0,1,-1)]]]],
  'tut5-13':[[[0,0],['true']],[[1,1],['none'],['false']],[[3,'-1/3'],['false']]],
  'tut5-14':[[['true']],[[-8,12,-5],['1/256',4096,'1/32']]],
  'tut5-15':[[[3,1,0],['(1-a)*t-a-3'],['t+a'],['-2']],[['none'],[0],[-3],['none']],[['(-1,u,2)'],['(2,0,-1)+s*(-3,1,0)']]],
  'tut6-1':[[[4,11,5,4,-10,-11]]],
  'tut6-2':[[['b'],['difference']],[['1 0; 3 1']],[['2 2 4; 1 1 7']],[['false'],['infinite'],['free']]],
  'tut6-3':[[[1,0,1,1,-1]]],
};
for (const n of [4,5,6]) {
  const qs = workbook.filter(q => q.tutorial === n);
  assert.deepEqual(qs.map(q => q.id),Object.keys(cases).filter(id => id.startsWith('tut'+n+'-')));
  for (const q of qs) {
    assert.equal(q.section,'tutorial'); assert.ok(q.source.he && q.source.en && q.title.he && q.title.en);
    assert.equal(q.steps.length,cases[q.id].length);
    q.steps.forEach((s,i) => {
      assert.equal(s.answers.length,cases[q.id][i].length);
      s.answers.forEach((a,j) => {
        const values=cases[q.id][i][j];
        assert.equal(checkAnswer(a,a.reduction ? values : values.map(String)),null,q.id+' step '+i+' answer '+j);
        assert.ok(checkAnswer(a,[]),q.id+' accepted a blank answer');
      });
    });
  }
}
const wrong = (id,i,j,values) => assert.ok(checkAnswer(workbook.find(q => q.id===id).steps[i].answers[j],values),id);
wrong('tut5-1',0,0,['0','3','0','3']);
wrong('tut5-7',2,1,['0','2','0','2/5','4/5']);
wrong('tut5-15',2,1,['(2,0,-1)']);
wrong('tut6-2',1,0,['1 1; 2 2']);
wrong('tut6-2',2,0,['1 0; 2 1']);
export { cases };
