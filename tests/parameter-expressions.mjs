import assert from 'node:assert/strict';
import { checkParameterExpressions } from '../linear-algebra/game/parameter-expressions.js';

const unique = ['1/(a+1)', '(a−1)/(a+1)', '1/(a+1)'];
const family = ['t', '1−2t', 't'];
const checkFirst = expr => checkParameterExpressions([expr, ...unique.slice(1)], family);
assert.equal(checkParameterExpressions(unique, family), null);
assert.equal(checkParameterExpressions(['(a-1)/(a²-1)', '1-2/(1+a)', '(1+a)⁻¹'], ['3−2t','4t−5','3−2t']), null);
assert.equal(checkParameterExpressions(unique, ['t/2','a-t','.5t']), null);
assert.equal(checkParameterExpressions(unique, ['(t³+t)/(t²+1)','1−2t','t']), null);
assert.equal(checkFirst('2(0.5)/(1+a)'), null);
for (const factor of ['(a²+1)', '(a-1)^2', '(a+1)^2', '(a^4-2a²+2)', '((a-1)^2+1)^2']) {
  assert.equal(checkFirst(factor + '/(' + factor + '*(a+1))'), null);
}
for (const factor of ['a', '(a-2)', '(a²-2)', '(a²-2)^2', '(a^4-2a²+1/2)', '(1000a-7)^2']) {
  assert.equal(checkFirst(factor + '/(' + factor + '*(a+1))').code, 'domain');
}
assert.equal(checkFirst('1/(a+1)+0/(a-3)').code, 'domain');
assert.equal(checkFirst('1/(a+1)+(1/a)^0-1').code, 'domain');
assert.equal(checkFirst('1/(a+1)+0/(a-a)').code, 'domain');
assert.equal(checkFirst('1/(a+1)+1/9007199254740993-1/9007199254740992').code, 'coordinate');
assert.equal(checkFirst('1/(a+1) + (a-2)(a-3)(a-4)').code, 'coordinate');
for (const expr of ['t','1/(a+1','1..2','.','1/','2 2','a^',')a','Math.random()','(a+1)^-']) {
  assert.equal(checkFirst(expr).code, 'syntax', expr);
}
assert.deepEqual(checkFirst(' '), {part:'unique', index:0, code:'blank'});
assert.equal(checkFirst('((10^16)^16)^16').code, 'complexity');
assert.equal(checkFirst('((a^16)^16)').code, 'complexity');
assert.equal(checkFirst('a^999999').code, 'complexity');
assert.deepEqual(checkParameterExpressions(unique, ['0','1','0']), {part:'family',index:2,code:'line'});
assert.deepEqual(checkParameterExpressions(unique, ['t²','1-2t²','t²']), {part:'family',index:2,code:'line'});
assert.deepEqual(checkParameterExpressions(unique, ['0','1-2t','t']), {part:'family',index:0,code:'coordinate'});
assert.deepEqual(checkParameterExpressions(unique, ['t','2-2t','t']), {part:'family',index:1,code:'coordinate'});
assert.deepEqual(checkParameterExpressions(unique, ['t','1-2t','t²/t']), {part:'family',index:2,code:'domain'});
