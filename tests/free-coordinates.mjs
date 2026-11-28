import assert from 'node:assert/strict';
import { correctFreeColumns, freeAssignments, freeColumns, guidedElementSource } from '../linear-algebra/game/free-coordinates.js';
import { checkGeneralElement } from '../linear-algebra/game/general-element.js';
import { basicResult, columnVector } from '../linear-algebra/game/basic-answer.js';

// Ordinary echelon form suffices. A free variable may precede or fall between pivot columns.
const gap = [['0', '2', '4', '8'], ['0', '0', '0', '0']];
assert.deepEqual(freeColumns(gap), [0, 2]);
assert.equal(correctFreeColumns(gap, {freeColumns:[2, 0]}), true);
for (const selection of [[], [2], [0, 1], [0, 2, 1], [0, 0], ['0', '2']]) {
  assert.equal(correctFreeColumns(gap, {freeColumns:selection}), false);
}
assert.equal(freeAssignments(gap), 'x₁ = t, x₃ = s');
assert.equal(guidedElementSource(gap, {}), '');
const gapAnswer = guidedElementSource(gap, {coord0:'old input', coord1:'4 − 2s', coord2:'old input'});
assert.equal(checkGeneralElement(gap, gapAnswer), '');

const singleton = [['2', '1', '4'], ['0', '3', '6']];
assert.equal(correctFreeColumns(singleton, {}), true);
assert.equal(correctFreeColumns(singleton, {freeColumns:[1]}), false);
assert.equal(freeAssignments(singleton), '');
assert.equal(guidedElementSource(singleton, {coord0:' ', coord1:'2'}), '');
assert.equal(checkGeneralElement(singleton, guidedElementSource(singleton, {coord0:'1', coord1:'2'})), '');

const plane = [['1','0','0','-2','-1','4'], ['0','1','0','1','0','7'], ['0','0','1','2','2','0']];
assert.equal(freeAssignments(plane), 'x₄ = t, x₅ = s');
const coords = {coord0:'4 + 2t + s', coord1:'7 − t', coord2:'−2(t + s)'};
assert.equal(checkGeneralElement(plane, guidedElementSource(plane, coords)), '');
assert.equal(checkGeneralElement(plane, guidedElementSource(plane, {...coords, coord0:'4 + t + s'})), 'homogeneous');

const rendered = columnVector(['7/2', '−1', '0']);
assert.equal((rendered.match(/<mtr>/g) ?? []).length, 3);
assert.match(rendered, /<mtext>7\/2<\/mtext>.*<mtext>−1<\/mtext>.*<mtext>0<\/mtext>/);
assert.ok(columnVector(['<x>']).includes('&lt;x&gt;'));
assert.equal((basicResult({}).match(/<mtable>/g) ?? []).length, 3);
