// Tests for the claim | reason checker of the linear algebra pilot.
//
//   node tests/game.mjs            run the checks, write tests/out/GamePilot.lean
//
// 1. Every model solution passes row by row and closes its goal.
// 2. Wrong steps are rejected (skipped steps, the wrong law, a broken chain, …).
// 3. The model solutions, as checked, are written out as Lean theorems; compile that file in
//    WSL to confirm Lean accepts what the browser checker accepted.

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseClaim, show } from '../linear-algebra/game/expr.js';
import { checkStep, closesGoal, exportLean } from '../linear-algebra/game/rules.js';
import { QUESTIONS, ctxOf, modeOf } from '../linear-algebra/game/questions.js';

let failures = 0;
const fail = (msg) => { failures++; console.log('FAIL', msg); };

const givensOf = (q) => q.givens.map((g, i) => ({ name: `g${i + 1}`, claim: parseClaim(g) }));

// Run a table; returns { steps, finish } or throws on the first rejected row.
function runTable(q, rows) {
  const givens = givensOf(q);
  const goal = parseClaim(q.goal);
  const steps = [];
  let finish = null;
  rows.forEach(([src, reason, cited], i) => {
    const claim = parseClaim(src);
    if (reason.split(',').some((r) => !q.allowed.includes(r))) throw new Error(`row ${i + 1}: reason ${reason} not allowed`);
    const rowsCited = cited.map((n) => {
      if (n < 1 || n > steps.length) throw new Error(`row ${i + 1}: bad citation ${n}`);
      return { name: `r${n}`, claim: steps[n - 1].claim };
    });
    const res = checkStep(claim, reason, rowsCited, givens, modeOf(q));
    if (!res.ok) throw new Error(`row ${i + 1} (${show(claim)}, ${reason}): ${res.msg.en}`);
    steps.push({ claim, lean: res.lean });
    finish = finish || closesGoal(claim, goal, `r${i + 1}`);
  });
  if (!finish) throw new Error('the goal is never reached');
  return { steps, finish, givens, goal };
}

// ---------- 1. model solutions ----------

const leanThms = [];
for (const q of QUESTIONS) {
  try {
    const { steps, finish, givens, goal } = runTable(q, q.model);
    leanThms.push(exportLean(`pilot_${q.id.replace(/-/g, '_')}`, givens, goal, steps, finish, ctxOf(q)));
    console.log(`ok   ${q.id}: ${q.model.length} rows`);
  } catch (e) {
    fail(`${q.id}: ${e.message}`);
  }
}

// ---------- 2. wrong steps ----------

const Q = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
const reject = (label, qid, rows) => {
  try {
    runTable(Q[qid], rows);
    fail(`accepted a wrong table: ${label}`);
  } catch (e) {
    console.log(`ok   rejected: ${label} — ${e.message.replace(/^row \d+ /, '')}`);
  }
};
const accept = (label, qid, rows) => {
  try { runTable(Q[qid], rows); console.log(`ok   accepted: ${label}`); } catch (e) { fail(`${label}: ${e.message}`); }
};

reject('two changes at once', 'cancel-add', [['a + b = b + a', 'ax1', []], ['(a + b) + c = (b + a) + (c + 0)', 'ax1', []]]);
reject('the wrong axiom', 'cancel-add', [['(a + b) + c = a + (b + c)', 'ax1', []]]);
reject('a law applied twice', 'cancel-add', [['(a + b) + c = c + (b + a)', 'ax1', []]]);
reject('a given that is not given', 'cancel-add', [['a + b = b + c', 'given', []]]);
reject('a broken chain', 'cancel-add', [['b + 0 = b', 'ax3', []], ['c + 0 = c', 'ax3', []], ['b = c', 'trans', [1, 2]]]);
reject('cancellation not yet proved', 'cancel-add', [['a + b = a + c', 'given', []], ['b = c', 'cancelAdd', [1]]]);
reject('a skipped step', 'neg-mul-neg', [['(-a)·(-b) = a·b', 'signs', []]]);
reject('the inverse axiom without a ≠ 0', 'cancel-mul', [['a·a⁻¹ = 1', 'ax8', []]]);
reject('a wrong substitution', 'sq-self', [['a·a = a', 'given', []], ['a·(a + (-1)) = a·a + a·(-1)', 'ax9', []],
  ['a·(a + (-1)) = a + a', 'subst', [1, 2]]]);
reject('no zero divisors without a product', 'sq-self', [['a·a = a', 'given', []], ['a = 0 ∨ a = 1', 'noZeroDiv', [1]]]);
reject('the definition of the negative backwards', 'neg-neg', [['a + (-a) = 0', 'ax4', []], ['a = -(-a)', 'negDef', [1]]]);
reject('the goal never reached', 'neg-neg', [['a + (-a) = 0', 'ax4', []]]);

// Other correct routes are accepted too.
accept('cancellation, written with a law inside a row', 'cancel-add', [
  ['a + b = a + c', 'given', []],
  ['(a + b) + (-a) = (a + c) + (-a)', 'addBoth', [1]],
  ['(b + a) + (-a) = (a + c) + (-a)', 'ax1', [2]],
  ['(b + a) + (-a) = (c + a) + (-a)', 'ax1', [3]],
  ['b + (a + (-a)) = (c + a) + (-a)', 'ax2', [4]],
  ['b + (a + (-a)) = c + (a + (-a))', 'ax2', [5]],
  ['b + 0 = c + (a + (-a))', 'ax4', [6]],
  ['b + 0 = c + 0', 'ax4', [7]],
  ['b = c + 0', 'ax3', [8]],
  ['b = c', 'ax3', [9]],
]);
accept('−(−a) = a in the order the student wrote it', 'neg-neg', [
  ['a + (-a) = 0', 'ax4', []],
  ['(-a) + a = a + (-a)', 'ax1', []],
  ['(-a) + a = 0', 'trans', [2, 1]],
  ['a = -(-a)', 'negDef', [3]],
  ['-(-a) = a', 'symm', [4]],
]);

// Equations may be written either way round. These partial tables are also exported to Lean,
// with their last row as the goal, to check the `.symm` the checker adds.
function acceptSteps(label, qid, rows) {
  const q = typeof qid === 'string' ? Q[qid] : qid;
  const givens = givensOf(q);
  const steps = [];
  try {
    rows.forEach(([src, reason, cited], i) => {
      const claim = parseClaim(src);
      const res = checkStep(claim, reason, cited.map((n) => ({ name: `r${n}`, claim: steps[n - 1].claim })), givens, modeOf(q));
      if (!res.ok) throw new Error(`row ${i + 1} (${show(claim)}, ${reason}): ${res.msg.en}`);
      steps.push({ claim, lean: res.lean });
    });
    const last = steps[steps.length - 1].claim;
    leanThms.push(exportLean(`reversed_${leanThms.length}`, givens, last, steps, `r${steps.length}`, ctxOf(q)));
    console.log(`ok   accepted: ${label}`);
  } catch (e) { fail(`${label}: ${e.message}`); }
}

acceptSteps('multiplying both sides, written right to left (as reported)', 'zero-mul', [
  ['(0+0)=0', 'ax3', []],
  ['0*b = (0+0)*b', 'mulBoth', [1]],
]);
acceptSteps('adding to both sides, written right to left', 'cancel-add', [
  ['a + b = a + c', 'given', []],
  ['(a + c) + (-a) = (a + b) + (-a)', 'addBoth', [1]],
]);
acceptSteps('a theorem conclusion written right to left', 'neg-neg', [
  ['a + (-a) = 0', 'ax4', []],
  ['(-a) + a = a + (-a)', 'ax1', []],
  ['(-a) + a = 0', 'trans', [2, 1]],
  ['-(-a) = a', 'negDef', [3]],
]);
acceptSteps('a given written right to left', 'cancel-add', [['a + c = a + b', 'given', []]]);
acceptSteps('a substitution written right to left', 'sq-self', [
  ['a·a = a', 'given', []],
  ['a·(a + (-1)) = a·a + a·(-1)', 'ax9', []],
  ['a + a·(-1) = a·(a + (-1))', 'subst', [1, 2]],
]);
reject('still one step: multiplying a different element', 'zero-mul', [['0 + 0 = 0', 'ax3', []], ['0·b = (0 + 0)·c', 'mulBoth', [1]]]);

// The new reasons: rearranging, computation, ruling out a case.
reject('computation at level 1', 'cancel-add', [['a + b = a + c', 'given', []], ['b = c', 'calc', [1]]]);
reject('a numeral at level 1', 'cancel-add', [['a + 2 = a + 2', 'given', []]]);
reject('rearranging that also drops a 1', 'cancel-mul', [['a·1 = a', 'rearrange', []]]);
reject('rearranging that also expands', 'diff-sq', [['a·(b + c) = a·b + a·c', 'rearrange', []]]);
reject('rearranging two rows', 'cancel-mul', [['a·b = a·c', 'given', []], ['a ≠ 0', 'given', []], ['b·a = c·a', 'rearrange', [1, 2]]]);
reject('computation that divides by 2', 'neg-self', [['a = -a', 'given', []], ['a = 0', 'calc', [1]]]);
reject('computation without citing the given', 'sq-one', [['(a - 1)·(a + 1) = 0', 'calc', []]]);
reject('computation citing a ≠ 0 instead of a·a⁻¹ = 1', 'linear', [['a ≠ 0', 'given', []], ['a·a⁻¹ = 1', 'calc', [1]]]);
reject('computation that is simply wrong', 'sq-eq', [['a·a = b·b', 'given', []], ['a = b', 'calc', [1]]]);
reject('ruling out the case that is not refuted', 'neg-self', [
  ['2 ≠ 0', 'given', []], ['a = -a', 'given', []], ['2a = 0', 'calc', [2]],
  ['2 = 0 ∨ a = 0', 'noZeroDiv', [3]], ['2 = 0', 'elim', [4, 1]],
]);
reject('ruling out without a ≠ row', 'neg-self', [
  ['a = -a', 'given', []], ['2a = 0', 'calc', [1]], ['2 = 0 ∨ a = 0', 'noZeroDiv', [2]], ['a = 0', 'elim', [3]],
]);
acceptSteps('a law at two places, one instance', 'cancel-add', [
  ['a + b = a + c', 'given', []],
  ['(-a) + (a + b) = (-a) + (a + c)', 'addBoth', [1]],
  ['((-a) + a) + b = ((-a) + a) + c', 'rearrange', [2]],
  ['(a + (-a)) + b = (a + (-a)) + c', 'ax1', [3]],
  ['0 + b = 0 + c', 'ax4', [4]],
]);
acceptSteps('rearranging with the sides crossed', 'cancel-mul', [
  ['a·b = a·c', 'given', []],
  ['c·a = b·a', 'rearrange', [1]],
]);
acceptSteps('ruling out a case written the other way round', 'neg-self', [
  ['2 ≠ 0', 'given', []], ['a = -a', 'given', []], ['a·2 = 0', 'calc', [2]],
  ['a = 0 ∨ 2 = 0', 'noZeroDiv', [3]], ['0 = a', 'elim', [4, 1]],
]);
acceptSteps('ruling out a case inside a longer "or"', { level: 3, givens: ['a ≠ 0', 'a = 0 ∨ a = 1 ∨ a = -1'] }, [
  ['a = 0 ∨ a = 1 ∨ a = -1', 'given', []], ['a ≠ 0', 'given', []], ['a = 1 ∨ a = -1', 'elim', [1, 2]],
]);
acceptSteps('ruling out the middle case', { level: 3, givens: ['a ≠ 1', 'a = 0 ∨ a = 1 ∨ a = -1'] }, [
  ['a = 0 ∨ a = 1 ∨ a = -1', 'given', []], ['1 ≠ a', 'given', []], ['a = 0 ∨ a = -1', 'elim', [1, 2]],
]);

// The row rule from level 2: up to 3 laws, each used exactly once, order and brackets free;
// inference rules and claims with conditions stand alone.
reject('several reasons at level 1', 'cancel-add', [['b + 0 = b', 'ax3,ax1', []]]);
reject('the end result, which needs cancellation', 'zero-mul', [['0·b = 0', 'ax9,ax3,ax3', []]]);
reject('four laws in a row', 'neg-mul-neg', [['(-a)·(-b) = a·b', 'signs,signs,negNeg,ax3', []]]);
reject('a law listed but not used', 'neg-neg', [['(-a) + a = 0', 'ax4,ax3', []]]);
reject('a law missing (ax7 used twice, listed once)', 'cancel-mul', [
  ['a ≠ 0', 'given', []], ['a·b = a·c', 'given', []], ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [2]],
  ['b = c', 'ax8,ax7', [3, 1]],
]);
reject('the inverse axiom without a ≠ 0, several laws', 'cancel-mul', [
  ['a·b = a·c', 'given', []], ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [1]], ['b = c', 'ax8,ax7,ax7', [2]],
]);
reject('a claim with conditions combined with a law', 'cancel-mul', [['a·b = a·c', 'given', []], ['b = c', 'negDef,ax3', [1]]]);
reject('an inference rule combined with a law', 'cancel-mul', [['a·b = a·c', 'given', []], ['a·b·1 = a·c·1', 'mulBoth,ax7', [1]]]);
acceptSteps('order and brackets need no law', 'neg-sum', [['(a + b) + ((-a) + (-b)) = (b + (-a)) + ((-b) + a)', 'rearrange', []]]);
acceptSteps('one instance at two places counts once', { level: 2, givens: ['a ≠ 0', 'a·a⁻¹·b = a·a⁻¹·c'] }, [
  ['a ≠ 0', 'given', []], ['a·a⁻¹·b = a·a⁻¹·c', 'given', []], ['1·b = 1·c', 'ax8', [2, 1]],
]);
acceptSteps('commutativity listed is free', 'neg-neg', [['a + (-a) = 0', 'ax4,ax1', []]]);
acceptSteps('a law used backwards (factoring)', 'zero-mul', [['b·0 + b·0 = b·(0 + 0)', 'ax9', []]]);

// ---------- 3. Lean ----------

const out = fileURLToPath(new URL('./out/', import.meta.url));
mkdirSync(out, { recursive: true });
writeFileSync(`${out}GamePilot.lean`, [
  'import LeanGame.University.LinearAlgebra.Questions.Ex1',
  '',
  '/-! The model solutions of the linear algebra pilot, exported by tests/game.mjs. -/',
  '',
  'set_option linter.unusedVariables false',
  '',
  'namespace LinAlg.GamePilot',
  '',
  leanThms.join('\n\n'),
  '',
  'end LinAlg.GamePilot',
  '',
].join('\n'));
console.log(`wrote tests/out/GamePilot.lean (${leanThms.length} theorems)`);

if (failures) { console.log(`${failures} failure(s)`); process.exit(1); }
console.log('all passed');
