import assert from 'node:assert/strict';
import './parameter-expressions.mjs';
import './general-element.mjs';
import { systems, uniqueSystem, basicSystem, contradictionSystem, planeSystem, number, operated, echelon, reduced, isContradictionRow, checkSet, checkBasicSolutions } from '../linear-algebra/game/gaussian.js';
import { parameterSystem, parameterMatrix, readyForCases, checkParameterCase } from '../linear-algebra/game/parameter.js';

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
const ref = [add(1,0,'-2'), add(2,0,'-3'), add(2,1,'-1')].reduce(operated, original);
assert.equal(echelon(ref), true);
assert.equal(reduced(ref), false);
assert.equal(checkSet(ref,'line',['2','1','0'],['-1','1','1']), '');
assert.equal(echelon(original), false);
assert.equal(echelon([ref[0], ref[2], ref[1]]), false);
assert.equal(echelon(rref), true);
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

// Sheet 4, 4ב. In the reduced system x₂ and x₄ are the free coordinates.
const basicRref = [['1','2','0','2','3'], ['0','0','1','1','2'], ['0','0','0','0','0']];
assert.ok(basicSystem.basicSolutions && !basicSystem.manualEntries);
assert.equal(reduced(basicSystem.matrix), false);
for (const route of [
  [add(1,0,'-2'), add(2,0,'-1'), add(0,1,'1'), add(2,1,'-2')],
  [swap(1,2), add(1,0,'-1'), scale(1,'.5'), add(2,0,'-2'), add(2,1,'-1'), add(0,1,'1')],
]) {
  const result = route.reduce(operated, basicSystem.matrix);
  assert.deepEqual(result, basicRref);
  assert.equal(reduced(result), true);
}
const point4b = ['3','0','2','0'];
const basicX2 = ['-2','1','0','0'];
const basicX4 = ['-2','0','-1','1'];
const check4b = (p, v, w) => checkBasicSolutions(basicRref, p, v, w);
assert.equal(check4b(point4b, basicX2, basicX4), null);
assert.equal(check4b(['5','−.5','5/2','-1/2'], ['-4/2','−0','−1','3/3'], basicX2), null);
assert.deepEqual(check4b(['0','0','0','0'], basicX2, basicX4), {part:'point',code:'point'});
assert.deepEqual(check4b(['3','1/9007199254740993','2','0'], basicX2, basicX4), {part:'point',code:'point'});
assert.deepEqual(check4b(point4b, point4b, basicX4), {part:'first',code:'homogeneous'});
assert.deepEqual(check4b(point4b, basicX2, ['0','0','0','0']), {part:'second',code:'basic'});
assert.deepEqual(check4b(point4b, basicX2, ['-4','1','-1','1']), {part:'second',code:'basic'});
assert.deepEqual(check4b(point4b, ['-4','2','0','0'], basicX4), {part:'first',code:'basic'});
assert.deepEqual(check4b(point4b, basicX2, basicX2), {part:'second',code:'duplicate'});
assert.deepEqual(check4b(['3','','2','0'], basicX2, basicX4), {part:'point',index:1,code:'number'});
assert.deepEqual(check4b(point4b, ['-2','1','1/0','0'], basicX4), {part:'first',index:2,code:'number'});
assert.deepEqual(check4b(point4b, basicX2, ['-2','0','-1']), {part:'second',index:3,code:'number'});

// Sheet 4, 4ג. A student can exhibit the contradiction in any row,
// before reaching echelon form and without normalizing the right-hand side.
assert.ok(contradictionSystem.selectContradiction && !contradictionSystem.manualEntries);
assert.ok(!contradictionSystem.matrix.some(isContradictionRow));
for (const [route, row, rhs] of [
  [[add(0,1,'1'), add(0,2,'-1')], 0, '-1'],
  [[scale(1,'1/2'), add(1,0,'1/2'), add(1,2,'-1/2')], 1, '-1/2'],
  [[add(1,0,'-1'), add(2,0,'-2'), add(2,1,'-1')], 2, '1'],
]) {
  const matrix = route.reduce(operated, contradictionSystem.matrix);
  assert.deepEqual(matrix[row], ['0','0','0',rhs]);
  assert.deepEqual(matrix.map(isContradictionRow), matrix.map((_, i) => i === row));
  assert.equal(checkSet(matrix,'empty'), '');
}
assert.equal(isContradictionRow(['0/3','−0.00','0','-1/900719925474099312345']), true);
assert.equal(isContradictionRow(['0','0','0','0/2']), false);
assert.equal(isContradictionRow(['0','1/900719925474099312345','0','2']), false);
assert.equal(isContradictionRow(undefined), false);

// Quiz 2, 1א. Swapping the original third equation into the first pivot gives
// another path, with a different number of operations from the course outline.
const plane = [['1','0','0','-2','-1','4'], ['0','1','0','1','0','7'], ['0','0','1','2','2','0']];
assert.ok(!planeSystem.manualEntries);
assert.ok(!reduced(planeSystem.matrix));
for (const route of [
  [add(2,0,'-1'), add(2,1,'-2'), scale(2,'-1'), add(0,2,'-1')],
  [swap(0,2), add(0,1,'-2'), add(2,0,'-1')],
]) {
  assert.deepEqual(route.reduce(operated, planeSystem.matrix), plane);
}
assert.ok(reduced(plane));
const base = ['4','7','0','0','0'];
const u = ['2','-1','-2','1','0'];
const v = ['1','0','-2','0','1'];
assert.equal(checkSet(plane,'plane',base,u,v), '');
assert.equal(checkSet(plane,'plane',['5','6','0','1','-1'],['3','-1','-4','1','1'],['1','-1','0','1','-1']), '');
assert.equal(checkSet(plane,'plane',['4','13/2','1','.5','-1'],['0','-1','2','1','-2'],['1','−.5','-1','1/2','0']), '');
for (const kind of ['empty','one','line']) assert.equal(checkSet(plane,kind,base,u,v), 'setKind');
assert.equal(checkSet(plane,'plane',['4','7','1','0','0'],u,v), 'point');
assert.equal(checkSet(plane,'plane',base,['0','0','0','0','0'],v), 'direction');
assert.equal(checkSet(plane,'plane',base,u,['0','0','0','0','0']), 'secondDirection');
assert.equal(checkSet(plane,'plane',base,u,['1','0','0','0','0']), 'secondDirection');
assert.equal(checkSet(plane,'plane',base,u,[]), 'secondDirection');
assert.equal(checkSet(plane,'plane',base,u,['−1','1/2','1','-.5','0']), 'dependentDirections');
assert.equal(checkSet(rref,'plane',base,u,v), 'setKind');

// Sheet 4, 4ד. Retain both exceptional values throughout row reduction.
assert.deepEqual(parameterSystem.matrix[2], ['1', '3', 'a² + 4', 'a + 2']);
const parameterRoute = [add(1,0,'-1'), add(2,0,'-1'), add(2,1,'-2')];
assert.equal(readyForCases(parameterSystem.matrix), false);
assert.equal(readyForCases(parameterMatrix(parameterRoute.slice(0,2))), false);
const parameterEchelon = parameterMatrix(parameterRoute);
assert.deepEqual(parameterEchelon, [['1','1','1','1'], ['0','1','2','1'], ['0','0','a² − 1','a − 1']]);
assert.ok(readyForCases(parameterEchelon));
const altRoute = [swap(0,2), ...parameterRoute, scale(2,'−.5')];
const otherEchelon = parameterMatrix(altRoute);
assert.ok(readyForCases(otherEchelon));
assert.deepEqual(otherEchelon[2], ['0', '0', '−1/2·a² + 1/2', '−1/2·a + 1/2']);
assert.equal(readyForCases(parameterMatrix([...parameterRoute, swap(1,2)])), false);
assert.throws(() => parameterMatrix([scale(2,'a')]), /number/);
assert.throws(() => parameterMatrix([scale(2,'0')]), /zero/);
assert.throws(() => parameterMatrix([add(0,0,'2')]), /distinct/);

assert.equal(checkParameterCase('one','except','−2 / 2, +1.00'), '');
assert.equal(checkParameterCase('one','except','1 -1/1 1'), '');
assert.equal(checkParameterCase('none','only','−1'), '');
assert.equal(checkParameterCase('infinite','only','3/3'), '');
assert.equal(checkParameterCase('none','only','−9007199254740993/9007199254740992'), 'case');
assert.equal(checkParameterCase('one','only','−1, 1'), 'case');
assert.equal(checkParameterCase('one','except','1, -1, 0'), 'case');
assert.equal(checkParameterCase('one','except','-1'), 'case');
assert.equal(checkParameterCase('none','only','1'), 'case');
assert.equal(checkParameterCase('infinite','only','-1'), 'case');
assert.equal(checkParameterCase('infinite','all',''), 'case');
assert.equal(checkParameterCase('none','never',''), 'case');
assert.equal(checkParameterCase('one','',''), 'mode');
for (const input of [' ', ',', '1 / 0', 'a', '1,+', '2oops']) {
  assert.equal(checkParameterCase('one','except',input), 'number');
}
