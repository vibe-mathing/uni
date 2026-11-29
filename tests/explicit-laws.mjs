import assert from 'node:assert/strict';
import { parseClaim } from '../linear-algebra/game/expr.js';
import { checkStep, inferLaws } from '../linear-algebra/game/rules.js';
import { QUESTIONS, modeOf } from '../linear-algebra/game/questions.js';

const mode = { ctx: 'field', multi: true, perRow: 3, free: true,
  verified: [{ name: 'r1', claim: parseClaim('2 ≠ 0') }] };
const cited = text => [{ name: 'r3', claim: parseClaim(text) }];
const source = '(2⁻¹·2)·a = 2⁻¹·0';
const swap = '(2·2⁻¹)·a = 2⁻¹·0';
const regroup = '2⁻¹·(2·a) = 2⁻¹·0';
const verify = (text, reason, rows = cited(source), opts = mode) =>
  checkStep(parseClaim(text), reason, rows, [], opts);

for (const free of [false, true]) {
  const opts = { ...mode, free };
  for (const reason of ['ax6', 'ax1', 'ax2', 'ax3', 'ax7', 'ax5,ax6']) {
    assert.equal(verify(swap, reason, cited(source), opts).ok, false, reason);
  }
  assert.match(verify(swap, 'ax5', cited(source), opts).lean, /h\.mul_comm/);
  assert.match(verify(regroup, 'ax6', cited(source), opts).lean, /h\.mul_assoc/);
  assert.equal(verify(regroup, 'ax5', cited(source), opts).ok, false);
}
assert.deepEqual(verify(swap, 'ax5').help, []);
assert.ok(verify(swap, 'rearrange').help.includes('order'));
const q = { level: 3, allowed: ['ax6', 'ax5', 'rearrange'] };
assert.equal(inferLaws(q, parseClaim(swap), cited(source), mode), 'ax5');
assert.equal(inferLaws(q, parseClaim(regroup), cited(source), mode), 'ax6');

// The same distinction holds for addition, without a cited earlier row.
assert.equal(verify('(a+b)+c=(b+a)+c', 'ax2', []).ok, false);
assert.match(verify('(a+b)+c=a+(b+c)', 'ax2', []).lean, /h\.add_assoc/);
assert.equal(verify('a+b=b+a', 'ax1,ax2', []).ok, false);
assert.equal(verify('a+(-a)=0', 'ax4,ax1', []).ok, false);
assert.match(verify('(-a)+a=0', 'ax4,ax1', []).lean, /h\.add_comm/);
// Commuting identical summands cannot justify a swap on the other side.
assert.equal(verify('a+a=c·b', 'ax1', cited('a+a=b·c')).ok, false);
assert.equal(verify(swap, Array(32).fill('ax6').join(',')).ok, false);

const first = QUESTIONS.find(q => q.id === 'cancel-add');
const firstMode = modeOf(first);
assert.equal(first.model.length, 10);
const before = 'b+(a+(-a))=c+(a+(-a))';
const after = 'b+0=c+0';
const identity = {name:'r1', claim:parseClaim('a+(-a)=0')};
for (const [target, reason, rows] of [
  [after, 'ax4', cited(before)],
  ['c+0=b+0', 'ax4', cited(before)],
  [before, 'ax4', cited(after)],
  ['(a+(-a))+(a+(-a))=0+0', 'ax4', []],
  ['(a+0)+(a+0)=a+a', 'ax3', []],
  [after, 'subst', [identity,...cited(before)]],
]) {
  const result = verify(target, reason, rows, firstMode);
  assert.equal(result.ok, false);
  assert.match(result.msg.en, /one occurrence/);
}
assert.ok(verify('b+0=c+(a+(-a))', 'subst', [identity,...cited(before)], firstMode).ok);
assert.ok(verify('(a+(-a))+(a+(-a))=0+(a+(-a))', 'ax4', [], firstMode).ok);
// A single use of distributivity may change several symbols within its one occurrence.
assert.ok(verify('a*(b+c)=a*b+a*c', 'ax9', [], firstMode).ok);
const later = QUESTIONS.find(q => q.id === 'neg-neg');
assert.ok(verify(after, 'ax4', cited(before), modeOf(later,{several:false,tidy:false})).ok);
