// Tests for the claim | reason checker of the linear algebra pilot.
//
//   node tests/game.mjs            run the checks, write tests/out/GamePilot.lean
//
// 1. Every model solution passes row by row and closes its goal.
// 2. Wrong steps are rejected (skipped steps, the wrong law, a broken chain, …).
// 3. The model solutions, as checked, are written out as Lean theorems; compile that file in
//    WSL to confirm Lean accepts what the browser checker accepted.

import './lesson-3-sections.mjs';
import './gaussian.mjs';
import './free-coordinates.mjs';
import './workbook.mjs';
import './field-sheets.mjs';
import './complex-sheet.mjs';
import './residue-sheet.mjs';
import './matrix-sheet.mjs';
import './sheet4-homogeneous.mjs';
import './sheet4-equivalence.mjs';
import './sheet4-gauss.mjs';
import './system-answer-fields.mjs';
import './explicit-laws.mjs';
import './field-membership-notation.mjs';
import './inverse-conditions.mjs';
import './reason-search.mjs';
import './step-assistance.mjs';
import './lesson-practice.mjs';
import './proof-rows.mjs';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseClaim, show } from '../linear-algebra/game/expr.js';
import { checkStep, closesGoal, exportLean, REASONS } from '../linear-algebra/game/rules.js';
import { QUESTIONS, ctxOf, modeOf, EASE_ON } from '../linear-algebra/game/questions.js';

let failures = 0;
const fail = (msg) => { failures++; console.log('FAIL', msg); };

const givensOf = (q) => q.givens.map((g, i) => ({ name: `g${i + 1}`, claim: parseClaim(g) }));
const checkedRow = (claim, result, steps) => ({ name: 'r' + (steps.length + 1), claim,
  lean: result.lean, certifiedInverse: result.certifiedInverse });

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
      return steps[n - 1];
    });
    const res = checkStep(claim, reason, rowsCited, givens, { ...modeOf(q), verified: steps });
    if (!res.ok) throw new Error(`row ${i + 1} (${show(claim)}, ${reason}): ${res.msg.en}`);
    steps.push(checkedRow(claim, res, steps));
    finish = finish || closesGoal(claim, goal, `r${i + 1}`, modeOf(q));
  });
  if (!finish) throw new Error('the goal is never reached');
  return { steps, finish, givens, goal };
}

// ---------- 1. model solutions ----------

const leanThms = [];
for (const q of QUESTIONS) {
  try {
    const { steps, finish, givens, goal } = runTable(q, q.model);
    leanThms.push(exportLean(`pilot_${q.id.replace(/-/g, '_')}`, givens, goal, steps, finish, modeOf(q)));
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
acceptSteps('the definition of the negative, read up to order (level 2)', 'neg-neg', [['a + (-a) = 0', 'ax4', []], ['a = -(-a)', 'negDef', [1]]]);
reject('the goal never reached', 'neg-neg', [['a + (-a) = 0', 'ax4', []]]);

// Other correct routes are accepted too.
reject('the old nine-row cancellation proof rewrites both inverse pairs in row seven', 'cancel-add', [
  ['a + b = a + c', 'given', []],
  ['(a + b) + (-a) = (a + c) + (-a)', 'addBoth', [1]],
  ['(b + a) + (-a) = (a + c) + (-a)', 'ax1', [2]],
  ['(b + a) + (-a) = (c + a) + (-a)', 'ax1', [3]],
  ['b + (a + (-a)) = (c + a) + (-a)', 'ax2', [4]],
  ['b + (a + (-a)) = c + (a + (-a))', 'ax2', [5]],
  ['b + 0 = c + 0', 'ax4', [6]],
  ['b = c + 0', 'ax3', [7]],
  ['b = c', 'ax3', [8]],
]);
acceptSteps('cancellation by adding the inverse on the left, with one occurrence per row', 'cancel-add', [
  ['a + b = a + c', 'given', []],
  ['(-a) + (a + b) = (-a) + (a + c)', 'addBoth', [1]],
  ['((-a) + a) + b = (-a) + (a + c)', 'ax2', [2]],
  ['((-a) + a) + b = ((-a) + a) + c', 'ax2', [3]],
  ['(a + (-a)) + b = ((-a) + a) + c', 'ax1', [4]],
  ['(a + (-a)) + b = (a + (-a)) + c', 'ax1', [5]],
  ['0 + b = (a + (-a)) + c', 'ax4', [6]],
  ['0 + b = 0 + c', 'ax4', [7]],
  ['b + 0 = 0 + c', 'ax1', [8]],
  ['b + 0 = c + 0', 'ax1', [9]],
  ['b = c + 0', 'ax3', [10]],
  ['b = c', 'ax3', [11]],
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
      const res = checkStep(claim, reason, cited.map(n => steps[n - 1]), givens, { ...modeOf(q), verified: steps });
      if (!res.ok) throw new Error(`row ${i + 1} (${show(claim)}, ${reason}): ${res.msg.en}`);
      steps.push(checkedRow(claim, res, steps));
    });
    const last = steps[steps.length - 1].claim;
    leanThms.push(exportLean(`reversed_${leanThms.length}`, givens, last, steps, `r${steps.length}`, modeOf(q)));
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
acceptSteps('a law at two places, one instance', { level: 2, givens: ['a + b = a + c'] }, [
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
// Every row but the last must pass; the last must be refused with a message containing `needle`.
function rejectLast(label, qid, rows, needle) {
  const q = typeof qid === 'string' ? Q[qid] : qid;
  const givens = givensOf(q);
  const steps = [];
  for (const [i, [src, reason, cited]] of rows.entries()) {
    const claim = parseClaim(src);
    const res = checkStep(claim, reason, cited.map(n => steps[n - 1]), givens, { ...modeOf(q), verified: steps });
    if (i < rows.length - 1) {
      if (!res.ok) { fail(`${label}: row ${i + 1} should pass: ${res.msg.en}`); return; }
      steps.push(checkedRow(claim, res, steps));
    } else if (res.ok) fail(`accepted a wrong row: ${label}`);
    else if (!res.msg.en.includes(needle)) fail(`${label}: refused, but with "${res.msg.en}"`);
    else console.log(`ok   rejected: ${label} — ${res.msg.en}`);
  }
}

reject('several reasons at level 1', 'cancel-add', [['b + 0 = b', 'ax3,ax1', []]]);
rejectLast('the end result, which needs cancellation', 'zero-mul', [['0·b = 0', 'ax9', []]], 'does not follow');
rejectLast('four counted laws in a row', 'neg-mul-neg', [['(-a)·(-b) = a·b', 'signs,signs,negNeg,ax9', []]], 'at most 3');
rejectLast('a law listed but not used', 'neg-neg', [['(-a) + a = 0', 'ax4,ax9', []]], 'follows without');
rejectLast('a law missing (the inverse axiom)', 'cancel-mul', [
  ['a ≠ 0', 'given', []], ['a·b = a·c', 'given', []], ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [2]],
  ['b = c', 'ax7', [3, 1]],
], 'does not follow');
rejectLast('multiplication by an inverse before establishing its existence', 'cancel-mul', [
  ['a·b = a·c', 'given', []], ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [1]],
], 'Before using the inverse');
acceptSteps('declare the inverse of 2 and use the declaration for axiom 8', 'neg-self', [
  ['a=-a', 'given', []], ['2*a=0', 'calc', [1]], ['2^{-1} in F', 'fieldMember', []],
  ['(2*a)/2=0/2', 'mulBoth', [2]], ['2*(1/2)=1', 'ax8', [3]],
  ['a=0', 'calc', [4,5]],
]);
acceptSteps('ordinary field membership and the inverse of one', 'cancel-add', [
  ['x in F', 'fieldMember', []], ['1^-1 in F', 'fieldMember', []], ['1*1^-1=1', 'ax8', []],
]);
acceptSteps('declare a unit while assuming the field axioms in ℤ₁₂', { level: 2, zmod: 12, assume: true, givens: ['5!=0'] }, [
  ['5^{-1} in F', 'fieldMember', []], ['5*(1/5)=1', 'ax8', [1]],
]);
rejectLast('a claim with conditions combined with a law', 'cancel-mul', [['a·b = a·c', 'given', []], ['b = c', 'negDef,ax9', [1]]], 'stands alone');
rejectLast('an inference rule combined with a law', 'cancel-mul', [['a·b = a·c', 'given', []], ['a·b·1 = a·c·1', 'mulBoth,ax9', [1]]], 'stands alone');
rejectLast('bookkeeping is not distributivity', 'diff-sq', [['a·(b + c) = a·b + a·c', 'rearrange', []]], 'not the same expression');

// Bookkeeping is free from level 2: 0 in sums and 1 in products, as well as order and brackets.
acceptSteps('the user\'s −(−a) table, ended in one row', 'neg-neg', [
  ['a + (-a) = 0', 'ax4', []],
  ['(-a) + a = 0', 'ax1', [1]],
  ['-(-a) + ((-a) + a) = -(-a) + 0', 'addBoth', [2]],
  ['a = -(-a)', 'ax4', [3]],
]);
acceptSteps('neutral elements listed are free', 'cancel-mul', [
  ['a ≠ 0', 'given', []], ['a·b = a·c', 'given', []], ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [2]],
  ['b = c', 'ax8,ax7,ax7', [3, 1]],
]);
acceptSteps('cancellation on b + 0 written as b', { level: 2, givens: ['b·0 + b·0 = b·0'] }, [
  ['b·0 + b·0 = b·0', 'given', []], ['b·0 = 0', 'cancelAdd', [1]],
]);
acceptSteps('a chain whose links differ by + 0', { level: 2, givens: ['a = b + 0', 'b = c'] }, [
  ['a = b + 0', 'given', []], ['b = c', 'given', []], ['a = c', 'trans', [1, 2]],
]);
acceptSteps('order and brackets need no law', 'neg-sum', [['(a + b) + ((-a) + (-b)) = (b + (-a)) + ((-b) + a)', 'rearrange', []]]);
acceptSteps('one instance at two places counts once', { level: 2, givens: ['a ≠ 0', 'a·a⁻¹·b = a·a⁻¹·c'] }, [
  ['a ≠ 0', 'given', []], ['a·a⁻¹·b = a·a⁻¹·c', 'given', []], ['1·b = 1·c', 'ax8', [2, 1]],
]);
acceptSteps('listed commutativity supplies the swap', 'neg-neg', [['(-a) + a = 0', 'ax4,ax1', []]]);
acceptSteps('a law used backwards (factoring)', 'zero-mul', [['b·0 + b·0 = b·(0 + 0)', 'ax9', []]]);

// ---------- the two helps, switched off and on; the help each row reports ----------

const OFF = { several: false, tidy: false };
// Run a table with the given helps. Returns { finish (row number or 0), help (per row) },
// and exports it to Lean as a theorem of its goal when it finishes.
function runEase(label, qid, rows, ease) {
  const q = typeof qid === 'string' ? Q[qid] : qid;
  const givens = givensOf(q);
  const goal = parseClaim(q.goal);
  const mode = modeOf(q, ease);
  const steps = [];
  const help = [];
  let finish = null;
  let finishRow = 0;
  for (const [i, [src, reason, cited]] of rows.entries()) {
    const claim = parseClaim(src);
    const res = checkStep(claim, reason, cited.map(n => steps[n - 1]), givens, { ...mode, verified: steps });
    if (!res.ok) throw new Error(`${label}: row ${i + 1} (${show(claim)}, ${reason}): ${res.msg.en}`);
    steps.push(checkedRow(claim, res, steps));
    help.push(res.help);
    if (!finish) {
      finish = closesGoal(claim, goal, `r${i + 1}`, mode);
      if (finish) finishRow = i + 1;
    }
  }
  if (finish) leanThms.push(exportLean(`ease_${leanThms.length}`, givens, goal, steps.slice(0, finishRow), finish, modeOf(q, ease)));
  return { finish: finishRow, help };
}
const expect = (label, cond, detail) => (cond ? console.log(`ok   ${label}`) : fail(`${label}: ${detail}`));

// The −(−a) = a table a user wrote, exactly as written (10 rows).
const USER_TABLE = [
  ['a+(-a)=0', 'ax4', []], ['(-a)+a=0', 'ax1', [1]], ['-(-a)+((-a)+a)=-(-a)+0', 'addBoth', [2]],
  ['(-(-a)+(-a))+a=-(-a)+0', 'ax2', [3]], ['0+a=-(-a)+0', 'ax4', [4]], ['a+0=-(-a)+0', 'ax1', [5]],
  ['a=a+0', 'ax3', []], ['-(-a)+0=-(-a)', 'ax3', []], ['-(-a)+0=-(-a)', 'ax3', []], ['a=-(-a)', 'trans', [9, 7, 6]],
];
try {
  // With the helps off, row 5 applies axiom 4 to (−(−a)) + (−a), which is (−x) + x: it needs
  // commutativity first, so the strict check refuses it. With that row written out, it finishes.
  try { runEase('the user table, helps off', 'neg-neg', USER_TABLE, OFF); fail('the user table passed with the helps off'); } catch (e) {
    expect('with the helps off the user table stops at row 5', e.message.includes('row 5'), e.message);
  }
  const fixed = [...USER_TABLE.slice(0, 4), ['((-a)+(-(-a)))+a=-(-a)+0', 'ax1', [4]], ['0+a=-(-a)+0', 'ax4', [5]],
    ['a+0=-(-a)+0', 'ax1', [6]], ['a=a+0', 'ax3', []], ['-(-a)+0=-(-a)', 'ax3', []], ['a=-(-a)', 'trans', [9, 8, 7]]];
  const off = runEase('the user table written out, helps off', 'neg-neg', fixed, OFF);
  expect('written out, it finishes at row 10 with the helps off', off.finish === 10, `finished at ${off.finish}`);
  expect('with the helps off no row reports help', off.help.every((h) => !h.length), JSON.stringify(off.help));
  const on = runEase('the user table, helps on', 'neg-neg', USER_TABLE, EASE_ON);
  expect('the user table with the helps on finishes at row 5', on.finish === 5, `finished at ${on.finish}`);
  const short = runEase('ending in one row', 'neg-neg', [...USER_TABLE.slice(0, 3), ['a = -(-a)', 'ax4', [3]]], EASE_ON);
  expect('ending in one row reports order and 0', short.help[3].includes('order') && short.help[3].includes('zero'), JSON.stringify(short.help[3]));
  const sev = runEase('three laws', 'neg-mul-neg', [['(-a)·(-b) = a·b', 'signs,signs,negNeg', []]], EASE_ON);
  expect('three laws in a row report "several"', sev.help[0].includes('several'), JSON.stringify(sev.help[0]));
  const strictSev = runEase('three laws, no free bookkeeping', 'neg-mul-neg',
    [['(-a)·(-b) = -(a·(-b))', 'signs', []], ['-(a·(-b)) = a·b', 'signs,negNeg', []], ['(-a)·(-b) = a·b', 'trans', [1, 2]]],
    { several: true, tidy: false });
  expect('several laws work with the bookkeeping help off', strictSev.finish === 3, `finished at ${strictSev.finish}`);
  const oneEach = runEase('one law per row, bookkeeping free', 'neg-neg', [['(-a) + a = 0', 'ax4', []], ['a = -(-a)', 'negDef', [1]]],
    { several: false, tidy: true });
  expect('one law per row with free bookkeeping still reads −a + a', oneEach.finish === 2, `finished at ${oneEach.finish}`);
} catch (e) { fail(e.message); }
const refusedWith = (label, qid, rows, ease, needle) => {
  try { runEase(label, qid, rows, ease); fail(`accepted with the help off: ${label}`); } catch (e) {
    if (e.message.includes(needle)) console.log(`ok   rejected: ${label}`); else fail(`${label}: ${e.message}`);
  }
};
refusedWith('three laws with "several" off', 'neg-mul-neg', [['(-a)·(-b) = a·b', 'signs,signs,negNeg', []]],
  { several: false, tidy: true }, 'each row is one law');
refusedWith('order needed with "tidy" off', 'neg-neg', [['(-a) + a = 0', 'ax4', []]], { several: true, tidy: false }, 'does not follow');
refusedWith('the order tool with "tidy" off', 'neg-neg', [['a + b = b + a', 'rearrange', []]], { several: true, tidy: false }, 'is off');
refusedWith('both helps off: one reason per row', 'neg-neg', [['a + (-a) = 0', 'ax4,ax1', []]], OFF, 'one reason per row');

// ---------- the transition rules: proved in their own questions, then reasons ----------
reject('moving a term before it is proved', 'move-term', [['a + b = c', 'given', []], ['a = c - b', 'moveTerm', [1]]]);
reject('multiplying two equations before it is proved', 'mul-eqs', [['a = b', 'given', []], ['c = d', 'given', []], ['a·c = b·d', 'mulEqs', [1, 2]]]);
expect('a² = b² allows the transition rules', ['moveTerm', 'diffSq', 'subZero', 'mulEqs'].every((r) => Q['sq-eq'].allowed.includes(r)), Q['sq-eq'].allowed.join());
acceptSteps('the user\'s a² = b² row "moving a term across", and the rest without computation', 'sq-eq', [
  ['a^2=b^2', 'given', []],
  ['a^2-b^2=0', 'moveTerm', [1]],
  ['(a - b)·(a + b) = 0', 'diffSq', [2]],
  ['a - b = 0 ∨ a + b = 0', 'noZeroDiv', [3]],
  ['a = b ∨ a + b = 0', 'subZero', [4]],
  ['a = b ∨ a = -b', 'moveTerm', [5]],
]);
acceptSteps('the user\'s (a − a)·(b − b) = 0·0: multiplying two equations', 'move-factor', [
  ['a+(-a)=0', 'ax4', []],
  ['b+(-b)=0', 'ax4', []],
  ['(a+(-a))*(b+(-b)) = 0*0', 'mulEqs', [1, 2]],
]);
rejectLast('two equations with "multiplying both sides" points to the rule', 'move-factor', [
  ['a+(-a)=0', 'ax4', []], ['b+(-b)=0', 'ax4', []], ['(a+(-a))*(b+(-b)) = 0*0', 'mulBoth', [1, 2]],
], 'Multiplying two equations');
const MOVES = { level: 2, givens: ['c = a + b', 'a + b + c = d', 'a = b', 'c = d', 'a ≠ 0', 'a·b = c'] };
acceptSteps('moving a term from the right side', MOVES, [['c = a + b', 'given', []], ['c - b = a', 'moveTerm', [1]]]);
acceptSteps('moving a term out of a longer sum', MOVES, [['a + b + c = d', 'given', []], ['a + c = d - b', 'moveTerm', [1]]]);
acceptSteps('everything on one side, the other way round', MOVES, [['a = b', 'given', []], ['b - a = 0', 'moveTerm', [1]]]);
rejectLast('moving a term without changing its sign', MOVES, [['a + b + c = d', 'given', []], ['a + c = d + b', 'moveTerm', [1]]], 'does not follow');
acceptSteps('adding two equations, in any order', MOVES, [['a = b', 'given', []], ['c = d', 'given', []], ['d + b = c + a', 'addEqs', [2, 1]]]);
acceptSteps('moving a factor across', MOVES, [['a ≠ 0', 'given', []], ['a·b = c', 'given', []], ['b = a⁻¹·c', 'moveFactor', [2, 1]]]);
rejectLast('moving a factor without a ≠ 0', MOVES, [['a·b = c', 'given', []], ['b = a⁻¹·c', 'moveFactor', [1]]], 'establish a ≠ 0');
acceptSteps('the negative of a sum as a law, with another law in the row', MOVES, [['-(a + b) + a = -b', 'negAdd,ax4', []]]);
acceptSteps('the difference of squares as a law', MOVES, [['(a - b)·(a + b) = a·a - b·b', 'diffSq', []]]);
{
  // Every reason the game names in the catalog is in the site's reason list (data/reasons.json).
  const ids = new Set(JSON.parse(readFileSync(new URL('../linear-algebra/data/reasons.json', import.meta.url), 'utf8')).map((r) => r.id));
  const missing = REASONS.filter((r) => r.catalog && !ids.has(r.catalog)).map((r) => `${r.id} → ${r.catalog}`);
  expect('every catalog id of the game is in data/reasons.json', !missing.length, missing.join(', '));
}

// ---------- lesson 2: ℤₙ and contradiction ----------
rejectLast('a calculation in ℤ₅ that is wrong', 'z5-neg-two', [['2 + 3 = 1', 'evalZn', []]], 'the left side is 0 and the right side is 1');
rejectLast('the negative is not read off a table', 'z5-neg-two', [['-2 = 3', 'evalZn', []]], 'defined by the axioms');
rejectLast('a calculation in ℤₙ has no variables', 'z7-linear', [['3x + 4 = 4 + 3x', 'evalZn', []]], 'no variables');
rejectLast('a calculation in ℤₙ outside its world', { level: 2, givens: [] }, [['1 + 1 = 0', 'evalZn', []]], 'questions set in ℤₙ');
rejectLast('a contradiction from rows that do not clash', 'z12-not-field', [
  ['3·4 = 0', 'evalZn', []], ['4 ≠ 0', 'evalZn', []], ['⊥', 'contra', [1, 2]],
], 'the same x and y');
rejectLast('3 ≠ 0 in ℤ₃ is false', { level: 2, zmod: 3, givens: [] }, [['3 ≠ 0', 'evalZn', []]], 'the left side is 0');
try {
  const z7 = runEase('ℤ₇, helps on', 'z7-linear', Q['z7-linear'].model, EASE_ON);
  expect('in ℤ₇ the arithmetic of 5·3·x and 5·4 is named as help', z7.help[2].includes('arith'), JSON.stringify(z7.help));
  expect('in ℤ₇ the last row is the goal after the arithmetic 6 + 1 = 0', z7.finish === 4, `finished at ${z7.finish}`);
} catch (e) { fail(e.message); }
refusedWith('in ℤ₇ with "tidy" off, the arithmetic must be written out', 'z7-linear', Q['z7-linear'].model, { several: true, tidy: false }, 'row 3');
acceptSteps('in ℤ₇ with tidy off: the arithmetic written as rows', { level: 2, zmod: 7, givens: ['5·3 = 1'] }, [
  ['5·3 = 1', 'evalZn', []], ['5·4 = 6', 'evalZn', []],
]);

// ---------- 3. Lean ----------

const out = fileURLToPath(new URL('./out/', import.meta.url));
mkdirSync(out, { recursive: true });
writeFileSync(`${out}GamePilot.lean`, [
  'import LeanGame.University.LinearAlgebra.Questions.Moves',
  'import Mathlib.Tactic.ReduceModChar',
  '',
  '/-! The model solutions of the linear algebra pilot, exported by tests/game.mjs. -/',
  '',
  'set_option linter.unusedVariables false',
  'set_option linter.unusedSimpArgs false',
  'set_option linter.unusedTactic false',
  'set_option linter.unreachableTactic false',
  'set_option linter.unnecessarySeqFocus false',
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
