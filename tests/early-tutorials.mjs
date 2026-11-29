import assert from 'node:assert/strict';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { tutorials } from '../linear-algebra/tutorials.js';

const add = (target,source,factor) => ({kind:'add',target,source,factor});
const swap = (target,source) => ({kind:'swap',target,source});
const timesSix = [0,0,0,0,0,0, 0,1,2,3,4,5, 0,2,4,0,2,4, 0,3,0,3,0,3, 0,4,2,0,4,2, 0,5,4,3,2,1];

// Each array represents one submission at a displayed step. Include equivalent
// expressions, reordered roots, alternative parameters and genuine row operations.
export const solutions = {
  'tut1-1':[[['y'],['x'],[true]]],
  'tut1-2':[[['c+a','b+d'],['2db+ac','da+cb']],[[0,0,1,0],['-a','-b']],[['a','-b','(a*a)-2b²'],[2],[0],['irrational']]],
  'tut1-3':[[['q',0],[0,1],['even']],[['2ba'],[0],[5],['5/2']]],
  'tut1-4':[[['y'],['x']]],
  'tut1-5':[[timesSix]],
  'tut1-6':[[[0],[0]],[['dist']],[['ba'],['ab']],[[true],[1],[1]]],
  'tut1-7':[[[false],[false],[0],['zero']]],
  'tut1-8':[[[2],[4]]],
  'tut1-9':[[[true],[true],[0],[1],[0],[1],['a'],['b'],[1],['b'],['a']],[[64],[0],[0],[0],[true]]],
  'tut1-10':[[[false],[false],[false]]],
  'tut1-11':[[[false],[false],[false],[0],['prime']]],
  'tut1-12':[[[true],['fraction'],['cross']],[['da+cb'],['ca'],[0]],[[1],[0],['injective']]],
  'tut1-13':[[[0,0],[false]]],
  'tut1-14':[[['4/13','19/13'],['4/13','-19/13']],[['377/169']]],
  'tut2-1':[[[2],['7/3']]],
  'tut2-2':[[[5],['-.6','-.8'],['third']]],
  'tut2-3':[[[2024],['-4/3'],['-1/2','1/2']]],
  'tut2-4':[[['4/3'],[5]],[['-2/5',0,'4/5','2/5','6/5']]],
  'tut2-5':[[[1],['-1/3','-2/3',-1,0,'2/3','1/3']],[[0.5,-0.5,-1,0,-0.5,0.5,1,0,-0.5,-0.5,0.5,0.5]]],
  'tut2-6':[[['(n²-n)/2'],['n-1'],[-1],[1]]],
  'tut2-7':[[[2,3],['point']],[[8,5],[0],['parallel']],[['(0,-4)+s*(1,1)'],['same']]],
  'tut3-1':[[[2,0,2]]],
  'tut3-2':[[[1],['(6,4,6,2t+1)']]],
  'tut3-3':[[[[add(2,0,'-1/2'),swap(1,2)]]],[[1.5,'-.5',1]]],
  'tut3-4':[[[3],['(-1/6,1/3,0)+t*(2/3,-1/3,1)']]],
  'tut3-5':[[[[add(0,1,-1),add(0,2,-4)]]],[[0]]],
  'tut3-6':[[[1,0],[3]],[[-2],[1],[2]],[['(2-3s,s,-1)']]],
  'tut3-7':[[[6,5],[0]]],
  'tut3-8':[[['(-2t+s,-3s,t,s)']],[['(-1-2t,3,t)']]],
  'tut3-9':[[[-2,-3],[0,2],[-1,-2]]],
  'tut3-10':[[['(u,v,2-u-v)']]],
  'tut3-11':[[[2],['1/3'],[2,0,1,'2/3','5/3',1,1,2,0]]],
  'tut3-12':[[[false],[-2,3,'2/5']],[[false],[1,0,0,1]],[[false],[1],[2]],[[false],['(3,t,s)'],[0]],[[false],[2,0]],[[true],['unique'],['reverse']]],
};
for (const [n,count] of [[1,14],[2,7],[3,12]]) {
  const qs = workbook.filter(q=>q.tutorial===n);
  assert.deepEqual(qs.map(q=>q.part),Array.from({length:count},(_,i)=>i+1));
  assert.ok(tutorials[n].notes.every(note=>note.he && note.en));
  for (const q of qs) {
    const expected=solutions[q.id];
    assert.equal(q.section,'tutorial'); assert.equal(q.steps.length,expected.length,q.id);
    for (const [i,s] of q.steps.entries()) {
      assert.ok(s.prompt.he && s.prompt.en);
      assert.equal(s.answers.length,expected[i].length,q.id);
      for (const [j,a] of s.answers.entries()) {
        const submission=a.reduction ? expected[i][j] : expected[i][j].map(String);
        assert.equal(checkAnswer(a,submission),null,q.id+' step '+(i+1)+' answer '+(j+1));
        assert.ok(checkAnswer(a,[]),q.id+' accepted missing answer');
      }
    }
  }
}
function answer(id,i,j) { return workbook.find(q=>q.id===id).steps[i].answers[j]; }
const rejects=(id,i,j,values)=>assert.ok(checkAnswer(answer(id,i,j),values),id);
rejects('tut2-4',1,0,['0','2','4/5','6/5','8/5']);
rejects('tut3-2',0,1,['(6,4,6,1)']);
rejects('tut3-3',0,0,[[swap(0,1)]]);
rejects('tut3-5',0,0,[[add(0,1,-1)]]);
rejects('tut3-6',0,0,['1','3']);
rejects('tut3-12',0,1,['1','hello','3']);
rejects('tut1-2',2,0,['a','b','a²-2b²']);
rejects('tut1-12',0,1,['reverse']);
for(const [part,review] of [[9,'tut4-R1'],[10,'tut4-R2']]){
  const q=workbook.find(q=>q.id==='tut3-'+part),old=workbook.find(q=>q.id===review);
  assert.equal(q.progressId,old.id);assert.deepEqual(q.steps,old.steps);
}
const tables=workbook.find(q=>q.id==='tut1-9').matrices;
const symbols=['0','1','a','b'];
const op=(symbol,x,y)=>tables[symbol][1+symbols.indexOf(x)][1+symbols.indexOf(y)];
for(const x of symbols)for(const y of symbols)for(const z of symbols){
  for(const s of ['+','·'])assert.equal(op(s,op(s,x,y),z),op(s,x,op(s,y,z)));
  assert.equal(op('·',x,op('+',y,z)),op('+',op('·',x,y),op('·',x,z)));
}
