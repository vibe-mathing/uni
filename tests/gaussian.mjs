import assert from 'node:assert/strict';
import { systems, uniqueSystem, number, operated, reduced, checkSet } from '../linear-algebra/game/gaussian.js';

const add = (target, source, factor) => ({kind: 'add', target, source, factor});
const scale = (target, factor) => ({kind: 'scale', target, factor});
const swap = (target, source) => ({kind: 'swap', target, source});
const original = systems[0].matrix;
assert.equal(number('−.25'), '-1/4');
assert.equal(number(' 6 / -8 '), '-3/4');
assert.equal(number('0.000'), '0');
assert.equal(number('9007199254740993/3'), '3002399751580331');
for (const s of ['', '1/0', '2 3', 'Infinity', '3foo']) assert.throws(() => number(s));
assert.throws(() => operated(original, scale(0, '0/3')), /zero/);
assert.throws(() => operated(original, add(0, 0, '-1')), /distinct/);
assert.throws(() => operated(original, swap(1, 1)), /distinct/);
const path = [add(1,0,'-2'), add(2,0,'-3'), scale(1,'1/3'), add(0,1,'1'), add(2,1,'-3')];
const expected = [['1','0','1','2'],['0','1','-1','1'],['0','0','0','0']];
const rref = path.reduce(operated, original);
assert.deepEqual(rref, expected);
assert.deepEqual([swap(0,1),scale(0,'.5'),add(1,0,'-1'),scale(1,'-2/3'),
  add(2,0,'-3'),add(2,1,'3/2'),add(0,1,'-1/2')].reduce(operated, original), expected);
assert.equal(reduced(original), false);
assert.equal(reduced(rref), true);
assert.equal(reduced([rref[2], rref[1], rref[0]]), false);
assert.equal(checkSet(rref,'empty'), 'setKind');
assert.equal(checkSet(rref,'line',['2','1','0'],['-1','1','1']), '');
assert.equal(checkSet(rref,'line',['1','2','1'],['2','-2','-2']), '');
assert.equal(checkSet(rref,'line',['0','0','0'],['-1','1','1']), 'point');
assert.equal(checkSet(rref,'line',['2','1','0'],['0','0','0']), 'direction');
const modifiedPath = [add(1,0,'-2'),add(2,0,'-1'),scale(1,'1/3'),add(0,1,'1'),
  add(2,1,'-3'),scale(2,'-1'),add(0,2,'-2'),add(1,2,'-1')];
const modified = modifiedPath.reduce(operated, systems[1].matrix);
assert.deepEqual(modified,[['1','0','1','0'],['0','1','-1','0'],['0','0','0','1']]);
assert.equal(reduced(modified), true);
assert.equal(checkSet(modified,'empty'), '');
assert.equal(checkSet(modified,'one'), 'setKind');

// Sheet 4, 4א. The second route swaps the initial pivot and uses fractions.
const singleton = [['1','0','0','2'], ['0','1','0','-1'], ['0','0','1','1']];
const courseRoute = [add(1,0,'-2'), add(2,0,'-1'), add(0,1,'-1'),
  add(2,1,'-1'), add(0,2,'-3'), add(1,2,'1')];
const swapRoute = [swap(0,1), scale(0,'1/2'), add(1,0,'-1'), add(2,0,'-1'),
  scale(1,'-2'), add(2,1,'-1/2'), add(0,1,'-3/2'), add(0,2,'-3'), add(1,2,'1')];
assert.ok(!uniqueSystem.manualEntries);
assert.ok(!reduced(uniqueSystem.matrix));
for (const route of [courseRoute, swapRoute]) {
  const result = route.reduce(operated, uniqueSystem.matrix);
  assert.deepEqual(result, singleton);
  assert.ok(reduced(result));
}
assert.equal(checkSet(singleton,'one',['2','-1','1']), '');
assert.equal(checkSet(singleton,'one',['4/2','−3/3','1.00']), '');
assert.equal(checkSet(singleton,'one',['2','1','1']), 'point');
assert.equal(checkSet(singleton,'one',['2','-1']), 'point');
assert.throws(() => checkSet(singleton,'one',['2','','1']), /number/);
assert.equal(checkSet(singleton,'empty'), 'setKind');
assert.equal(checkSet(singleton,'line',['2','-1','1'],['1','0','0']), 'setKind');
assert.equal(checkSet(rref,'one',['2','1','0']), 'setKind');
