import assert from 'node:assert/strict';
import { parseClaim, ParseError, show } from '../linear-algebra/game/expr.js';
import { QUESTIONS, modeOf } from '../linear-algebra/game/questions.js';
import { checkStep, inferAxioms } from '../linear-algebra/game/rules.js';
import { findEnterReason, findTypingReason, findReasonPlan } from '../linear-algebra/game/enter-reason.js';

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
for (const [src, code] of [['a#', 'symbol'], ['a/', 'term'], ['a +', 'term'], ['(a+b', 'parenthesis'], ['a+b', 'relation']]) {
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

function checkedPlan(goal, sources, exercise = negSelf, opts = modeOf(exercise)) {
  const prior = rows(sources).map((r, i) => ({...r,number:i+1}));
  const plan = findReasonPlan(exercise,parseClaim(goal),prior,[],[],opts,prior.length+1);
  for (const step of plan || []) {
    const parsed = parseClaim(step.claim);
    assert.ok(step.reason.split(',').every(id => exercise.allowed.includes(id)));
    const cited = step.cited.map(n => prior[n-1]);
    assert.ok(checkStep(parsed,step.reason,cited,[],opts).ok,step.claim);
    prior.push({claim:parsed,number:prior.length+1,name:'r'+(prior.length+1)});
  }
  if (plan) assert.equal(show(prior.at(-1).claim),show(parseClaim(goal)));
  return plan;
}
assert.deepEqual(checkedPlan('a=f',['a=b','x=y','c=b','c=d','d=e','f=e'])[0].cited,[1,3,4,5,6]);
assert.equal(checkedPlan('b=a',['a=b'])[0].reason,'symm');
assert.deepEqual(checkedPlan('(a+c)*d+e=(b+c)*d+e',['a=b']).map(s => s.reason),['addBoth','mulBoth','addBoth']);
assert.deepEqual(checkedPlan('c=0',['a=0 or b=0 or c=0','a!=0','b!=0']).map(s => s.reason),['elim','elim']);
assert.equal(checkedPlan('c=0',['a=0 or b=0 or c=0','a!=0']),null);
const onlyTrans = {...q,allowed:['trans']};
assert.equal(checkedPlan('a=g',['a=b','b=c','c=d','d=e','e=f','f=g'],onlyTrans),null);
const bothOnly = {...q,allowed:['addBoth','mulBoth']};
assert.equal(checkedPlan('((a+c)*d+e)*f=((b+c)*d+e)*f',['a=b'],bothOnly),null);
assert.equal(checkedPlan('(a+c)*d=(b+c)*d',['a=b'],bothOnly,{...modeOf(q),perRow:1}),null);
const provedLaws = {...q,allowed:['mulZero','negNeg']};
assert.deepEqual(checkedPlan('-(-(a*0))=0',[],provedLaws)[0].reason.split(',').sort(),['mulZero','negNeg']);
const signs = question('neg-mul-neg');
// The right side has no rewrites. All three laws have to be found from the left.
assert.deepEqual(checkedPlan(signs.goal, [], signs)[0].reason.split(',').sort(), ['negNeg', 'signs', 'signs']);
assert.equal(checkedPlan(signs.goal, [], signs, {...modeOf(signs), perRow:2}), null);
