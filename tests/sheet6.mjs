import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { workbook, checkAnswer } from '../linear-algebra/game/workbook.js';
import { reachedColumnGoal } from '../linear-algebra/game/column-workspace.js';
import { MATRIX_PROOFS, checkMatrixRows } from '../linear-algebra/game/matrix-proofs.js';

const add = (target,source,factor) => ({kind:'add',target,source,factor:String(factor)});
const swap = (target,source) => ({kind:'swap',target,source});
const rows = [add(1,0,-2),add(2,0,-1),add(2,1,-1),add(0,1,-1)];
const inverse = [-1,2,-2,-1,0,1,1,-1,1];
const normal = [1,0,0,0,0,1,0,0,0,0,0,0];
const first = [0,2,1,2,-1,3], second = [1,6,0,3,-3,2], third = [1,2,2,3,-1,8];
export const calculations = {
  '1a':[[[1,-1,2,3,0,4],[2,0,1,1,-1,3],[2,-1,2,8]],[[2,2,-1,8],[2,2,-1,8],[true]]],
  '1b':[[[true],[3,3],[1,1,-2,7,-3,11,4,-4,12]],[[1,7,4,1,-3,-4,-2,11,12],['ba']]],
  '1c':[[[5,5,5,26],[2,-1,-4,-1,13,12,-4,12,16],[true],[true]]],
  '1d':[[[1,0,6,4,2,1,-2,5,3]],[[1,2,2,2,2,3,2,3,3],[0,2,-4,-2,0,2,4,-2,0],['char']]],
  '2a':[[[0,0,1,0,1,0,1,0,0],first,first],[[1,0,0,0,3,0,0,0,1],second,second],[[1,0,2,0,1,0,0,0,1],third,third]],
  '2b':[[first,[0,6,1,2,-3,3],[0,6,1,2,-3,7]],[['forward'],['product'],[0,0,1,0,3,0,1,0,2]]],
  '2c':[[inverse]],
  '3a':[[[rows]],[[2],[1,3]]],
  '3b':[[[rows]],[[3,-1,0,-2,1,0,1,-1,1],['product']]],
  '3c':[[[1,0,-2,1,0,0,1,0,0,1,0,-1,0,0,0,1]]],
  '3d':[[normal,['assoc']]],
  '4a':[[[4],[3],[4,1,3,3],[2,1,1,5]],[[7],[7],[12],[false],[false]]],
  '4b':[[[1,-3,12],[10],[10]]],
  '4c':[[[31],[31],[31],['columns']]],
  '4d':[[['0 -2; 3 0']],[['gram']]],
};
export const columns = {
  '2c':[add(2,0,-2),add(0,1,-2),add(2,1,1),add(0,2,1),add(1,2,-1)],
  '3c':[add(1,0,-2),add(3,0,1),add(3,2,-1),swap(1,2)],
};
// A student can establish the independent branches in either order.
export const proofs = {
  '5a':[
    ['witness','example',[]],['valid','calculate',[1]],['fails','calculate',[1]],['data','given',[]],
    ['cycle','cycleRule',[4]],['two','characteristic',[4]],['flip','transposeProduct',[4]],['trace','traceRule',[7]],
    ['double','addBoth',[5,8]],['zero','cancel',[6,9]],['result','combine',[2,3,10]]],
  '5b':[
    ['b','given',[]],['a','given',[]],['flip','transposeProduct',[]],['grouped','group',[3]],
    ['reduced','identity',[2,4]],['product','substitute',[1,5]],['inverse','square',[2]],['right','inverseLaw',[7]],
    ['result','combine',[6,7,8]]],
  '5c':[
    ['example','choose',[]],['flip','transpose',[1]],['works','calculate',[1,2]],['assume','assumption',[]],
    ['same','takeTrace',[4]],['negative','diag',[4]],['positive','squares',[4]],['impossible','contradiction',[5,6,7]],
    ['result','combine',[3,8]]],
  '5d':[
    ['back','assume',[]],['q','left',[1]],['qinv','inverseTranspose',[2]],['qt','double',[2]],['cols','right',[3,4]],
    ['forward','assume',[]],['p','right',[6]],['pinv','inverseTranspose',[7]],['pt','transposeProduct',[7]],
    ['rows','left',[8,9]],['result','both',[5,10]]],
};
const sheet = JSON.parse(readFileSync(new URL('../linear-algebra/data/sheets.json',import.meta.url))).find(s=>s.id==='ex6');
const catalog=JSON.parse(readFileSync(new URL('../linear-algebra/data/reasons.json',import.meta.url)));
assert.deepEqual(sheet.parts.map(p=>p.id),['1א','1ב','1ג','1ד','2א','2ב','2ג','3א','3ב','3ג','3ד','4א','4ב','4ג','4ד','5א','5ב','5ג','5ד']);
const qs=workbook.filter(q=>q.sheet==='ex6');
for(const p of sheet.parts){
  assert.equal([...qs,...MATRIX_PROOFS.filter(q=>q.sheet==='ex6')].filter(q=>q.part===p.id).length,1);
  assert.ok(p.text.he.length&&p.text.en.length&&p.bullets.outline);
  for(const [,id] of p.bullets.reasons.matchAll(/`([^`]+)`/g))assert.ok(catalog.some(r=>r.id===id),id);
}
for(const q of qs){
  const id=q.id.slice(4);assert.equal(q.steps.length,calculations[id].length);
  for(const [i,s] of q.steps.entries()){
    assert.equal(s.answers.length,calculations[id][i].length,q.id);
    for(const [j,a] of s.answers.entries()){
      const vs=calculations[id][i][j];
      assert.equal(checkAnswer(a,a.reduction?vs:vs.map(String)),null,q.id+' '+i+' '+j);
      assert.ok(checkAnswer(a,[]));
    }
    if(s.columnWorkspace){
      assert.ok(reachedColumnGoal(s.columnWorkspace,columns[id]));
      assert.ok(!reachedColumnGoal(s.columnWorkspace,columns[id].slice(0,-1)));
    }
  }
}
const answer=(id,i,j)=>qs.find(q=>q.id==='ex6-'+id).steps[i].answers[j];
assert.equal(checkAnswer(answer('3b',1,0),[4,-2,1,-2,1,0,1,-1,1].map(String)),null);
assert.equal(checkAnswer(answer('3c',0,0),[-1,0,-2,1,1,0,1,0,0,1,0,-1,0,0,0,1].map(String)),null);
assert.ok(checkAnswer(answer('3b',1,0),[3,-1,0,-2,1,0,0,0,0].map(String))); // QA = R but Q singular.
assert.ok(checkAnswer(answer('3c',0,0),[1,0,0,1,0,0,0,0,0,1,0,-1,0,0,0,1].map(String))); // RP correct but P singular.
assert.ok(checkAnswer(answer('4d',0,0),['0 1;1 0']));
assert.equal(checkAnswer(answer('4d',0,0),['0 -1 0;1 0 0;0 0 0']),null);
for(const [id,solution] of Object.entries(proofs)){
  const q=MATRIX_PROOFS.find(q=>q.id==='proof-ex6-'+id);
  const rows=solution.map(([claim,reason,refs])=>({claim,reason,cited:refs.join(', ')}));
  assert.ok(checkMatrixRows(q,rows).solved,q.id);
  assert.ok(!checkMatrixRows(q,[{...rows.at(-1),cited:''}]).solved);
}
