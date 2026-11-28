import assert from 'node:assert/strict';
import { parseClaim, ParseError, show } from '../linear-algebra/game/expr.js';
import { QUESTIONS, modeOf } from '../linear-algebra/game/questions.js';
import { checkStep, inferAxioms } from '../linear-algebra/game/rules.js';
import { findEnterReason, findTypingReason } from '../linear-algebra/game/enter-reason.js';

const question = (id) => QUESTIONS.find((q) => q.id === id);
const rows = (claims) => claims.map((s, i) => ({ name: 'r' + (i + 1), claim: parseClaim(s) }));
const q = question('cancel-mul');
const mode = modeOf(q);
function infer(text, cited = [], exercise = q, opts = modeOf(exercise)) {
  const claim = parseClaim(text);
  const refs = rows(cited);
  const ids = inferAxioms(exercise, claim, refs, opts);
  if (ids) {
    assert.ok(ids.split(',').every((id) => exercise.allowed.includes(id)));
    assert.ok(checkStep(claim, ids, refs, [], opts).ok);
  }
  return ids;
}
assert.equal(infer('a+b=b+a', [], question('cancel-add')), '');
assert.equal(infer('1*a=a'), 'ax7');
assert.equal(infer('a*(b+c)=a*b+a*c', [], question('linear')), 'ax9');
assert.equal(infer('a+(-a)=0', [], { ...q, allowed: q.allowed.filter((id) => id !== 'ax4') }), '');
assert.equal(infer('a*a^-1=1'), '');
assert.equal(infer('a*a^-1=1', ['b!=0']), '');
assert.equal(infer('a*a^-1=1', ['a!=0']), 'ax8');
assert.equal(infer('a+b=c'), '');
assert.equal(infer('b=b'), '');
assert.equal(infer('0*a=0'), ''); // Previously proved theorem, not an instance of an axiom.
assert.equal(infer('a+b=b+a', [], q, modeOf(q, { several: false, tidy: false })), 'ax1');
assert.equal(infer('b+0=a', ['b=a']), 'ax3');
const expand = '(a+b)*(c+d)=a*c+a*d+b*c+b*d';
assert.equal(infer(expand), 'ax9,ax9,ax9');
assert.equal(infer(expand, [], q, modeOf(q, { several: false, tidy: true })), '');
assert.equal(infer('0+a=a', [], q, modeOf(q, { several: true, tidy: false })).split(',').length, 2);
const check = (text, id, cited) => checkStep(parseClaim(text), id, rows(cited), [], mode);
assert.equal(check('a=b', 'symm', []).issue, 'citation');
assert.equal(check('a=c', 'symm', ['a=b']).issue, undefined);
assert.equal(check('0*0^-1=1', 'ax8', []).issue, undefined);
assert.equal(show(check('a*a^-1=1', 'ax8', []).nonzero), 'a');
assert.equal(show(check('b=c', 'cancelMul', ['a*b=a*c']).nonzero), 'a');
assert.equal(check('b=c', 'cancelMul', ['a*b=a*c']).ok, false);
assert.equal(check('b=c', 'cancelMul', ['a*b=a*c','a!=0']).ok, true);
assert.equal(check('a*a^-1=b', 'ax8', []).nonzero, undefined);
for (const [src, code] of [['a/', 'symbol'], ['a +', 'term'], ['(a+b', 'parenthesis'], ['a+b', 'relation']]) {
  assert.throws(() => parseClaim(src), (e) => e instanceof ParseError && e.code === code);
}

const negSelf = question('neg-self');
const givenRows = rows(negSelf.givens);
for (const text of ['a=-a', 'a = −a', '2!=0']) {
  const claim = parseClaim(text);
  assert.equal(findTypingReason(negSelf, claim, [], givenRows, modeOf(negSelf)), 'given');
  assert.deepEqual(findEnterReason(negSelf, claim, [], [], givenRows, modeOf(negSelf)), {reason: 'given', cited: []});
}
assert.equal(findTypingReason(negSelf, parseClaim('a=0'), [], givenRows, modeOf(negSelf)), '');
assert.equal(findTypingReason({...negSelf, level: 1}, parseClaim('a=-a'), [], givenRows, modeOf(negSelf)), '');

const z12 = question('z12-not-field');
const givens = rows(z12.givens);
const earlier = [];
for (const [text, reason, cited] of z12.model) {
  const claim = parseClaim(text);
  assert.deepEqual(findEnterReason(z12, claim, earlier, [], givens, modeOf(z12)), { reason, cited });
  const number = earlier.length + 1;
  earlier.push({ number, name: 'r' + number, claim });
}
const enter = (text, refs, explicit = []) => findEnterReason(q, parseClaim(text),
  rows(refs).map((r, i) => ({ ...r, number: i + 1 })), explicit, [], mode);
assert.equal(enter('a*b=c', []), null);
assert.equal(enter('a*a^-1=1', [], [5]), null);
assert.deepEqual(enter('a*a^-1=1', ['a!=0']), { reason: 'ax8', cited: [1] });
assert.equal(enter('a*a^-1=1', ['a!=0','b!=0'], [2]), null);
assert.deepEqual(enter('a=d', ['a=b','x=y','b=c','c=d']), { reason: 'trans', cited: [1, 3, 4] });
