import assert from 'node:assert/strict';
import { checkGeneralElement } from '../linear-algebra/game/general-element.js';

const line = [['1','-1','2','1'], ['0','3','-3','3'], ['0','0','0','0']];
for (const answer of ['(2,1,0)+s·(−1,1,1)', '(2−u,1+u,u)', '(1,2,1)+(v+w)[-2,2,2]', '(4-λ₁,2+λ₁,λ₁)/2 + (0,0,0)']) {
  assert.equal(checkGeneralElement(line, answer), '', answer);
}
assert.equal(checkGeneralElement(line, '(2,1,0)'), 'span');
assert.equal(checkGeneralElement(line, '(3-t,1+t,t)'), 'point');
assert.equal(checkGeneralElement(line, '(2+t,1+t,t)'), 'homogeneous');
assert.equal(checkGeneralElement(line, '(2-t*t,1+t*t,t*t)'), 'affine');
assert.equal(checkGeneralElement(line, '(2-1/t,1+1/t,1/t)'), 'denominator');
assert.equal(checkGeneralElement(line, '(2,1)'), 'dimension');
assert.equal(checkGeneralElement(line, '(2,1,)'), 'syntax');
const plane = [['1','0','1','0','1','4'], ['0','1','0','1','0','7'], ['0','0','1','2','2','0']];
assert.equal(checkGeneralElement(plane, '(4+2t+s,7-t,-2t-2s,t,s)'), '');
assert.equal(checkGeneralElement(plane, '(4,7,0,0,0) + t*(2,-1,-2,1,0)+s*(1,0,-2,0,1)'), '');
assert.equal(checkGeneralElement(plane, '(4,7,0,0,0) + (t+s)*(2,-1,-2,1,0)'), 'span');
