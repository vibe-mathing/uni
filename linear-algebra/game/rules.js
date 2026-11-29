// The reasons a student may cite in the claim | reason table, and the step checker.
//
// One row = one step. A law (an axiom or a proved identity) may be applied once, at one place,
// either to get the right side of the claim from its left side, or to get the claim from one
// cited row. A theorem with premises needs its premises as cited rows. Logic rules chain or
// combine rows. Every accepted step also gets an exact Lean proof term, so a finished table
// becomes a Lean proof (`exportLean`).
//
// A law uses one instance (fixed a, b, c). The first exercise also limits each
// rewrite to one occurrence, even when the same instance appears on both sides.
//
// Two Lean contexts. 'axioms' (levels 1 and 2): `(h : LinAlg.FieldAxioms F) (hneg : ∀ x, x + -x = 0)
// (hinv : ∀ x, x ≠ 0 → x * x⁻¹ = 1)`, as in Questions/Ex1.lean. 'field' (level 3): a Mathlib
// `[Field F]`, with h, hneg, hinv derived from it, so every reason keeps its proof term, and the
// computation tool (`linear_combination`) and the numerals 2, 3, … become available.
// Rows are `r1, r2, …`.

import {
  parseLaw, show, lean, same, positions, match, inst, diffPositions, abstractAt, vars, hasNum,
} from './expr.js';
import { eqPoly, combination, leanCombination } from './poly.js';
import { checkFieldMember, inverseBases, inverseNonzeroRows, missingInverseCondition } from './inverse-conditions.js';
import { connect, discoverLaws, usesOf, unflat, nkey, bridge, matchAll, withStrict, withMod, collectHelp } from './multi.js';

const L = (s) => parseLaw(s);
const law = (l, r, leanFn, cond) => ({ l: L(l), r: L(r), lean: leanFn, cond });
const thm = (premises, concl, leanFn) => ({ premises: premises.map(L), concl: L(concl), lean: leanFn });

// σ is a Map of pattern variables to terms; `s.x` is the Lean text of the term bound to x.
const S = (σ) => Object.fromEntries([...σ].map(([k, v]) => [k, lean(v)]));

export const REASONS = [
  // ---------- logic ----------
  { id: 'given', group: 'logic', kind: 'given', he: 'נתון', en: 'Given',
    st: { he: 'הטענה היא אחד הנתונים.', en: 'The claim is one of the givens.' } },
  { id: 'fieldMember', group: 'logic', kind: 'fieldMember', he: 'שייכות לשדה וקיום הפכי', en: 'Field membership and existence of an inverse',
    st: { he: 'אם x ≠ 0 בשדה F, ההופכי הכפלי שלו קיים ואפשר לכתוב x⁻¹ ∈ F.', en: 'If x ≠ 0 in the field F, its multiplicative inverse exists and you can write x⁻¹ ∈ F.' } },
  { id: 'trans', group: 'logic', kind: 'trans', he: 'טרנזיטיביות', en: 'Transitivity',
    st: { he: 'אם x = y ו-y = z, אז x = z (שרשרת של שורות).', en: 'If x = y and y = z, then x = z (a chain of rows).' } },
  { id: 'symm', group: 'logic', kind: 'symm', he: 'סימטריה', en: 'Symmetry',
    st: { he: 'אם x = y, אז y = x.', en: 'If x = y, then y = x.' } },
  { id: 'subst', group: 'logic', kind: 'subst', he: 'הצבה', en: 'Substitution',
    st: { he: 'אם s = t, מחליפים את s ב-t בשורה אחרת.', en: 'If s = t, replace s by t in another row.' } },
  { id: 'addBoth', group: 'logic', kind: 'both', op: '+', he: 'הוספה לשני האגפים', en: 'Adding to both sides',
    st: { he: 'אם x = y, אז x + t = y + t ו-t + x = t + y.', en: 'If x = y, then x + t = y + t and t + x = t + y.' } },
  { id: 'mulBoth', group: 'logic', kind: 'both', op: '*', he: 'כפל שני האגפים', en: 'Multiplying both sides',
    st: { he: 'אם x = y, אז x·t = y·t ו-t·x = t·y.', en: 'If x = y, then x·t = y·t and t·x = t·y.' } },
  { id: 'elim', group: 'logic', kind: 'elim', he: 'סילוק מקרה', en: 'Ruling out a case',
    st: { he: 'אם A או B, ו-A לא נכון (שורה x ≠ y), אז B. מציינים את שורת ה"או" ואת שורת ה-≠.',
      en: 'If A or B, and A is false (a row x ≠ y), then B. Cite the "or" row and the ≠ row.' } },

  { id: 'contra', group: 'logic', kind: 'contra', he: 'סתירה', en: 'Contradiction',
    st: { he: 'אם x = y וגם x ≠ y, הגענו לסתירה: ⊥. מציינים את שתי השורות. (כך מוכיחים בשלילה: מניחים, ומגיעים לסתירה.)',
      en: 'If x = y and x ≠ y, we have a contradiction: ⊥. Cite both rows. (This is proof by contradiction: assume, and reach a contradiction.)' } },

  // ---------- the arithmetic of ℤₙ (lesson 2) ----------
  { id: 'evalZn', group: 'zn', kind: 'evalZn', he: 'חישוב ב-ℤₙ', en: 'Calculation in ℤₙ',
    st: { he: 'שוויון או אי-שוויון בין מספרים, שמחשבים בטבלאות החיבור והכפל של ℤₙ (שארית החלוקה ב-n). בלי משתנים, ובלי − ו-⁻¹: אותם מגדירים באקסיומות (קיום נגדי, קיום הפכי).',
      en: 'An equation or inequation between numbers, calculated with the addition and multiplication tables of ℤₙ (the remainder mod n). No variables, and no − or ⁻¹: those are defined by the axioms (additive and multiplicative inverse).' } },

  // ---------- tools (levels 2 and 3) ----------
  { id: 'rearrange', group: 'tool', kind: 'rearrange', he: 'סידור ופישוט', en: 'Order and simplification',
    st: { he: 'משנים סדר וסוגריים בסכומים ובמכפלות, ומשמיטים 0 בסכום ו-1 במכפלה (אקסיומות 1, 2, 3, 5, 6, 7), כמה פעמים שצריך. בלי שורה: שני אגפי הטענה. עם שורה: השורה כולה.',
      en: 'Change order and brackets of sums and products, and drop 0 in sums and 1 in products (axioms 1, 2, 3, 5, 6, 7), as often as needed. With no row: the two sides of the claim. With a row: the whole row.' } },
  { id: 'calc', group: 'tool', kind: 'calc', he: 'חשבון', en: 'Computation',
    st: { he: 'פתיחת סוגריים, כינוס איברים, וחיבור או כפל של השורות שצוינו, בשורה אחת. אסור לחלק במספר (בשדה ℤ₂ מתקיים 2 = 0). את a·a⁻¹ = 1 מציינים כשורה (אקסיומה 8).',
      en: 'Expanding, collecting terms, and adding or multiplying the cited rows, in one row. Dividing by a number is not allowed (in the field ℤ₂, 2 = 0). Cite a·a⁻¹ = 1 as a row (axiom 8).' } },

  // ---------- the field axioms (course numbering) ----------
  { id: 'ax1', group: 'axiom', kind: 'law', catalog: 'field_add_comm', he: 'חוק החילוף לחיבור (1)', en: 'Commutativity of addition (1)',
    st: { he: 'a + b = b + a', en: 'a + b = b + a' },
    laws: [law('x + y', 'y + x', (s) => `h.add_comm ${s.x} ${s.y}`)] },
  { id: 'ax2', group: 'axiom', kind: 'law', catalog: 'field_add_assoc', he: 'חוק הקיבוץ לחיבור (2)', en: 'Associativity of addition (2)',
    st: { he: '(a + b) + c = a + (b + c)', en: '(a + b) + c = a + (b + c)' },
    laws: [law('(x + y) + z', 'x + (y + z)', (s) => `h.add_assoc ${s.x} ${s.y} ${s.z}`)] },
  { id: 'ax3', group: 'axiom', kind: 'law', catalog: 'field_add_zero', he: 'קיום ניטרלי לחיבור (3)', en: 'Additive identity (3)',
    st: { he: 'a + 0 = a', en: 'a + 0 = a' },
    laws: [law('x + 0', 'x', (s) => `h.add_zero ${s.x}`)] },
  { id: 'ax4', group: 'axiom', kind: 'law', catalog: 'field_exists_neg', he: 'קיום נגדי (4)', en: 'Additive inverse (4)',
    st: { he: 'a + (−a) = 0', en: 'a + (−a) = 0' },
    laws: [law('x + (-x)', '0', (s) => `hneg ${s.x}`)] },
  { id: 'ax5', group: 'axiom', kind: 'law', catalog: 'field_mul_comm', he: 'חוק החילוף לכפל (5)', en: 'Commutativity of multiplication (5)',
    st: { he: 'a·b = b·a', en: 'a·b = b·a' },
    laws: [law('x·y', 'y·x', (s) => `h.mul_comm ${s.x} ${s.y}`)] },
  { id: 'ax6', group: 'axiom', kind: 'law', catalog: 'field_mul_assoc', he: 'חוק הקיבוץ לכפל (6)', en: 'Associativity of multiplication (6)',
    st: { he: '(a·b)·c = a·(b·c)', en: '(a·b)·c = a·(b·c)' },
    laws: [law('(x·y)·z', 'x·(y·z)', (s) => `h.mul_assoc ${s.x} ${s.y} ${s.z}`)] },
  { id: 'ax7', group: 'axiom', kind: 'law', catalog: 'field_one_mul', he: 'קיום ניטרלי לכפל (7)', en: 'Multiplicative identity (7)',
    st: { he: '1·a = a', en: '1·a = a' },
    laws: [law('1·x', 'x', (s) => `h.one_mul ${s.x}`)] },
  { id: 'ax8', group: 'axiom', kind: 'law', catalog: 'field_exists_inv', he: 'קיום הפכי (8)', en: 'Multiplicative inverse (8)',
    st: { he: 'אם a ≠ 0, אז a·a⁻¹ = 1 (מציינים את השורה a ≠ 0).', en: 'If a ≠ 0, then a·a⁻¹ = 1 (cite the row a ≠ 0).' },
    laws: [law('x·x⁻¹', '1', (s, hx) => `hinv ${s.x} ${hx}`, 'x')] },
  { id: 'ax9', group: 'axiom', kind: 'law', catalog: 'field_mul_add', he: 'חוק הפילוג (9)', en: 'Distributivity (9)',
    st: { he: 'a·(b + c) = a·b + a·c', en: 'a·(b + c) = a·b + a·c' },
    laws: [law('x·(y + z)', 'x·y + x·z', (s) => `h.mul_add ${s.x} ${s.y} ${s.z}`)] },

  // ---------- proved claims ----------
  { id: 'cancelAdd', group: 'theorem', kind: 'thm', catalog: 'field_add_cancel', he: 'צמצום בחיבור', en: 'Cancellation for addition',
    st: { he: 'אם a + b = a + c, אז b = c.', en: 'If a + b = a + c, then b = c.' },
    thm: thm(['x + y = x + z'], 'y = z', (s, [r]) => `h.add_left_cancel ${r}`) },
  { id: 'zeroAdd', group: 'theorem', kind: 'law', catalog: 'field_zero_add', he: 'ניטרלי משמאל לחיבור', en: 'Zero on the left',
    st: { he: '0 + a = a', en: '0 + a = a' },
    laws: [law('0 + x', 'x', (s) => `h.zero_add ${s.x}`)] },
  { id: 'mulOne', group: 'theorem', kind: 'law', catalog: 'field_mul_one', he: 'ניטרלי מימין לכפל', en: 'One on the right',
    st: { he: 'a·1 = a', en: 'a·1 = a' },
    laws: [law('x·1', 'x', (s) => `h.mul_one ${s.x}`)] },
  { id: 'addMul', group: 'theorem', kind: 'law', catalog: 'field_add_mul', he: 'חוק הפילוג מימין', en: 'Distributivity from the right',
    st: { he: '(a + b)·c = a·c + b·c', en: '(a + b)·c = a·c + b·c' },
    laws: [law('(x + y)·z', 'x·z + y·z', (s) => `h.add_mul ${s.x} ${s.y} ${s.z}`)] },
  { id: 'mulZero', group: 'theorem', kind: 'law', catalog: 'field_mul_zero', he: 'כפל באפס', en: 'Multiplying by zero',
    st: { he: 'a·0 = 0 ו-0·a = 0', en: 'a·0 = 0 and 0·a = 0' },
    laws: [law('x·0', '0', (s) => `h.mul_zero ${s.x}`), law('0·x', '0', (s) => `h.zero_mul ${s.x}`)] },
  { id: 'negDef', group: 'theorem', kind: 'thm', catalog: 'field_neg_unique', he: 'הגדרת הנגדי', en: 'Definition of the negative',
    st: { he: 'אם a + b = 0, אז b = −a (הנגדי יחיד).', en: 'If a + b = 0, then b = −a (the negative is unique).' },
    thm: thm(['x + y = 0'], 'y = -x', (s, [r]) => `h.neg_unique ${r} (hneg ${s.x})`) },
  { id: 'negNeg', group: 'theorem', kind: 'law', catalog: 'ex1_neg_neg', he: 'הנגדי של הנגדי', en: 'The negative of the negative',
    st: { he: '−(−a) = a', en: '−(−a) = a' },
    laws: [law('-(-x)', 'x', (s) => `LinAlg.Ex1.q1_b h hneg ${s.x}`)] },
  { id: 'signs', group: 'theorem', kind: 'law', catalog: 'sign_rules', he: 'כללי הסימנים', en: 'Sign rules',
    st: { he: '(−a)·b = −(a·b), ‏a·(−b) = −(a·b), ‏(−1)·a = −a', en: '(−a)·b = −(a·b), a·(−b) = −(a·b), (−1)·a = −a' },
    laws: [
      law('(-x)·y', '-(x·y)', (s) => `LinAlg.Ex1.neg_mul_eq h hneg ${s.x} ${s.y}`),
      law('x·(-y)', '-(x·y)', (s) => `LinAlg.Ex1.mul_neg_eq h hneg ${s.x} ${s.y}`),
      law('(-1)·x', '-x', (s) => `LinAlg.Ex1.neg_one_mul_eq h hneg ${s.x}`),
    ] },
  { id: 'cancelMul', group: 'theorem', kind: 'thm', catalog: 'field_mul_cancel', he: 'צמצום בכפל', en: 'Cancellation for multiplication',
    st: { he: 'אם a ≠ 0 ו-a·b = a·c, אז b = c.', en: 'If a ≠ 0 and a·b = a·c, then b = c.' },
    thm: thm(['x ≠ 0', 'x·y = x·z'], 'y = z', (s, [r1, r2]) => `h.mul_left_cancel ${r1} ${r2}`) },
  { id: 'invDef', group: 'theorem', kind: 'thm', catalog: 'field_inv_unique', he: 'הגדרת ההפכי', en: 'Definition of the inverse',
    st: { he: 'אם a ≠ 0 ו-a·b = 1, אז b = a⁻¹ (ההפכי יחיד).', en: 'If a ≠ 0 and a·b = 1, then b = a⁻¹ (the inverse is unique).' },
    thm: thm(['x ≠ 0', 'x·y = 1'], 'y = x⁻¹', (s, [r1, r2]) => `h.inv_unique ${r2} (hinv ${s.x} ${r1})`) },
  { id: 'noZeroDiv', group: 'theorem', kind: 'thm', catalog: 'field_no_zero_div', he: 'אין מחלקי אפס', en: 'No zero divisors',
    st: { he: 'אם a·b = 0, אז a = 0 או b = 0.', en: 'If a·b = 0, then a = 0 or b = 0.' },
    thm: thm(['x·y = 0'], 'x = 0 ∨ y = 0', (s, [r]) => `h.eq_zero_or_eq_zero_of_mul_eq_zero ${r}`) },
  { id: 'subZero', group: 'theorem', kind: 'thm', catalog: 'ex1_sub_eq_zero', he: 'הפרש אפס', en: 'Zero difference',
    st: { he: 'אם a − b = 0, אז a = b.', en: 'If a − b = 0, then a = b.' },
    thm: thm(['x + (-y) = 0'], 'x = y', (s, [r]) => `LinAlg.Ex1.eq_of_add_neg_eq_zero h hneg ${r}`) },

  // ---------- transition rules (Lean: Questions/Moves.lean), each proved in its own question ----------
  { id: 'moveTerm', group: 'theorem', kind: 'thm', catalog: 'move_term', he: 'העברת אגפים', en: 'Moving a term across',
    st: { he: 'אם a + b = c, אז a = c − b: מחובר עובר לצד השני בסימן הפוך. בפרט, אם a = b, אז a − b = 0.',
      en: 'If a + b = c, then a = c − b: a term moves to the other side with the opposite sign. In particular, if a = b, then a − b = 0.' },
    thm: [
      thm(['x + y = z'], 'x = z - y', (s, [r]) => `LinAlg.Moves.eq_sub_of_add_eq h hneg ${r}`),
      thm(['x = y'], 'x - y = 0', (s, [r]) => `LinAlg.Moves.sub_eq_zero_of_eq hneg ${r}`),
    ] },
  { id: 'addEqs', group: 'theorem', kind: 'thm', catalog: 'add_eqs', he: 'חיבור שוויונות', en: 'Adding two equations',
    st: { he: 'אם a = b ו-c = d, אז a + c = b + d: מחברים אגף לאגף. מציינים את שתי השורות.',
      en: 'If a = b and c = d, then a + c = b + d: add side to side. Cite both rows.' },
    thm: thm(['x = y', 'z = w'], 'x + z = y + w', (s, [r1, r2]) => `LinAlg.Moves.add_eqs ${r1} ${r2}`) },
  { id: 'mulEqs', group: 'theorem', kind: 'thm', catalog: 'mul_eqs', he: 'כפל שוויונות', en: 'Multiplying two equations',
    st: { he: 'אם a = b ו-c = d, אז a·c = b·d: כופלים אגף באגף. מציינים את שתי השורות.',
      en: 'If a = b and c = d, then a·c = b·d: multiply side by side. Cite both rows.' },
    thm: thm(['x = y', 'z = w'], 'x·z = y·w', (s, [r1, r2]) => `LinAlg.Moves.mul_eqs ${r1} ${r2}`) },
  { id: 'moveFactor', group: 'theorem', kind: 'thm', catalog: 'move_factor', he: 'העברת גורם', en: 'Moving a factor across',
    st: { he: 'אם a ≠ 0 ו-a·b = c, אז b = a⁻¹·c: מחלקים את שני האגפים ב-a. מציינים את שתי השורות.',
      en: 'If a ≠ 0 and a·b = c, then b = a⁻¹·c: divide both sides by a. Cite both rows.' },
    thm: thm(['x ≠ 0', 'x·y = z'], 'y = x⁻¹·z', (s, [r1, r2]) => `LinAlg.Moves.eq_inv_mul_of_mul_eq h hinv ${r1} ${r2}`) },
  { id: 'negAdd', group: 'theorem', kind: 'law', catalog: 'neg_add', he: 'הנגדי של סכום', en: 'The negative of a sum',
    st: { he: '−(a + b) = (−a) + (−b)', en: '−(a + b) = (−a) + (−b)' },
    laws: [law('-(x + y)', '(-x) + (-y)', (s) => `LinAlg.Moves.neg_add_eq h hneg ${s.x} ${s.y}`)] },
  { id: 'diffSq', group: 'theorem', kind: 'law', catalog: 'diff_sq', he: 'הפרש ריבועים', en: 'Difference of squares',
    st: { he: '(a − b)·(a + b) = a² − b²', en: '(a − b)·(a + b) = a² − b²' },
    laws: [law('(x - y)·(x + y)', 'x·x - y·y', (s) => `LinAlg.Moves.diff_sq h hneg ${s.x} ${s.y}`)] },
];

export const REASON = Object.fromEntries(REASONS.map((r) => [r.id, r]));

// ---------- results ----------

const ok = (leanTerm) => ({ ok: true, lean: leanTerm });
const no = (he, en) => ({ ok: false, msg: { he, en } });
const citation = (he, en) => ({ ...no(he, en), issue: 'citation' });
function needsNonzero(term, he, en) {
  if (term.k === '0') return no('הצעד דורש איבר שונה מאפס. לא ניתן להציב אפס במקום האיבר הזה.', 'This step requires a nonzero element. Zero does not satisfy that condition.');
  return { ...citation(he, en), nonzero: term };
}
const name = (r) => r.name;

// The proof that M(from) = M(to) as a Lean term, given `e : from = to` (terms), for the motive
// obtained from `whole` by abstracting `paths`. Used for rewriting inside claims.
const motive = (whole, paths) => `fun (ξ : F) => ${lean(abstractAt(whole, paths))}`;

// ---------- laws ----------

const repeatedRewrite = () => ({
  ...no('הביטוי הוחלף בכמה מקומות. בשורה הזאת החליפו מופע אחד שלו, ואת המופע הבא החליפו בשורה נפרדת.',
    'The expression was replaced in several places. Replace one occurrence in this row and the next occurrence in a separate row.'),
  repeatedRewrite: true,
});

function checkLaw(reason, claim, rows, singleOccurrence = false) {
  const neRows = rows.filter((r) => r.claim.k === '≠');
  const main = rows.filter((r) => r.claim.k !== '≠');
  if (main.length > 1) {
    return citation('חוק מופעל על שורה אחת לכל היותר.', 'A law applies to at most one row.');
  }
  let missingCond = null;
  let repeated = false;
  // One instance s = t of the law turns `source` into `target`, at one or more places.
  // Returns { paths, e } with e : s = t.
  const attempt = (lw, fwd, source, target) => {
    const from = fwd ? lw.l : lw.r;
    const to = fwd ? lw.r : lw.l;
    const tried = new Set();
    const σs = [
      ...positions(source).map(([, sub]) => match(from, sub)),
      ...positions(target).map(([, sub]) => match(to, sub)),
    ].filter(Boolean);
    for (const σ of σs) {
      let s0;
      let t0;
      try { s0 = inst(from, σ); t0 = inst(to, σ); } catch { continue; }
      const k = JSON.stringify([s0, t0]);
      if (tried.has(k)) continue;
      tried.add(k);
      const paths = diffPositions(source, target, s0, t0);
      if (!paths || !paths.length) continue;
      if (singleOccurrence && paths.length > 1) { repeated = true; continue; }
      let hx = null;
      if (lw.cond) {
        const c = σ.get(lw.cond);
        const row = neRows.find((r) => same(r.claim.a, c) && r.claim.b.k === '0');
        if (!row) { missingCond = c; continue; }
        hx = row.name;
      }
      const e = lw.lean(S(σ), hx);
      return { paths, e: fwd ? `(${e})` : `(${e}).symm` };
    }
    return null;
  };
  const isRoot = (paths) => paths.length === 1 && paths[0].length === 0;
  for (const lw of reason.laws) {
    for (const fwd of [true, false]) {
      if (main.length === 0) {
        if (claim.k !== '=') continue;
        const a = attempt(lw, fwd, claim.a, claim.b);
        if (a) return ok(isRoot(a.paths) ? a.e : `congrArg (${motive(claim.a, a.paths)}) ${a.e}`);
      } else {
        const P = main[0];
        const a = attempt(lw, fwd, P.claim, claim);
        if (a) return ok(`Eq.mp (congrArg (${motive(P.claim, a.paths)}) ${a.e}) ${P.name}`);
      }
    }
  }
  if (missingCond) {
    return needsNonzero(missingCond, `כדי להשתמש ב${reason.he} צריך לציין שורה שבה ${show(missingCond)} ≠ 0.`,
      `To use ${reason.en}, cite a row with ${show(missingCond)} ≠ 0.`);
  }
  if (repeated) return repeatedRewrite();
  return main.length
    ? no(`הטענה לא מתקבלת מהשורה שצוינה בהפעלה אחת של ${reason.he}.`,
      `The claim does not follow from the cited row by one application of ${reason.en}.`)
    : no(`הטענה אינה הפעלה אחת של ${reason.he} (צד אחד של השוויון צריך להתקבל מהצד השני).`,
      `The claim is not one application of ${reason.en} (one side must turn into the other).`);
}

// ---------- theorems with premises ----------

function permutations(xs) {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}

// A theorem may have several forms (`thm` is then a list), all with the same number of premises.
const formsOf = (reason) => (Array.isArray(reason.thm) ? reason.thm : [reason.thm]);

// A cited equation may be read either way round, as the claim may: x = y is also y = x (and
// x ≠ y is y ≠ x). Every reading of the rows, the rows as written first.
function readings(rows) {
  let out = [[]];
  for (const r of rows) {
    const alts = [r];
    if ((r.claim.k === '=' || r.claim.k === '≠') && !same(r.claim.a, r.claim.b)) {
      alts.push({ name: `(${r.name}).symm`, claim: { k: r.claim.k, a: r.claim.b, b: r.claim.a } });
    }
    out = out.flatMap((o) => alts.map((a) => [...o, a]));
  }
  return out;
}

function checkThmPlain(reason, claim, rows, loose = false) {
  for (const form of formsOf(reason)) {
    const res = checkForm(form, claim, rows, loose);
    if (res) return res;
  }
  return null;
}

// With `loose` (level 2 on), the cited rows and the claim may differ from the theorem's form by
// bookkeeping: order, brackets, 0 in sums, 1 in products. Lean gets the bridges.
function checkForm(form, claim, rows, loose) {
  const { premises, concl } = form;
  if (rows.length !== premises.length) return null;
  for (const perm of permutations(rows).flatMap(readings)) {
    if (!loose) {
      let σ = new Map();
      for (let i = 0; i < premises.length && σ; i++) σ = match(premises[i], perm[i].claim, σ);
      if (!σ) continue;
      let c;
      try { c = inst(concl, σ); } catch { continue; }
      if (same(c, claim)) return ok(form.lean(S(σ), perm.map(name)));
      continue;
    }
    let σs = [new Map()];
    premises.forEach((p, i) => { σs = σs.flatMap((σ) => matchAll(p, perm[i].claim, σ)); });
    for (const σ of σs) {
      let c;
      try { c = inst(concl, σ); } catch { continue; }
      if (nkey(c) !== nkey(claim)) continue;
      const args = perm.map((r, i) => {
        const want = inst(premises[i], σ);
        const b = bridge(r.claim, want);
        return b ? `(Eq.mp ${b} ${r.name})` : r.name;
      });
      const t = form.lean(S(σ), args);
      const b = bridge(c, claim);
      return ok(b ? `Eq.mp ${b} (${t})` : t);
    }
  }
  return null;
}

function checkThm(reason, claim, rows, loose = false) {
  const direct = checkThmPlain(reason, claim, rows, loose);
  if (direct) return direct;
  // Case by case: apply the theorem to one side of a cited "or" row.
  if (claim.k === 'or') {
    for (const row of rows.filter((r) => r.claim.k === 'or')) {
      for (const [side, other] of [['a', 'b'], ['b', 'a']]) {
        if (!same(row.claim[other], claim[other])) continue;
        const sub = rows.map((r) => (r === row ? { name: 'hp', claim: row.claim[side] } : r));
        const res = checkThmPlain(reason, claim[side], sub, loose);
        if (res) {
          const f = `fun hp => ${res.lean}`;
          return ok(side === 'a' ? `${row.name}.imp (${f}) id` : `${row.name}.imp id (${f})`);
        }
      }
    }
  }
  const need = formsOf(reason)[0].premises.length;
  if (rows.length === 1 && need === 2 && rows[0].claim.k === '=') {
    const forms = Array.isArray(reason.thm) ? reason.thm : [reason.thm];
    for (const form of forms) {
      const condition = form.premises.find((p) => p.k === '≠' && p.b.k === '0');
      const equation = form.premises.find((p) => p.k === '=');
      if (!condition || !equation) continue;
      const matches = loose ? matchAll(equation, rows[0].claim, new Map()) : [match(equation, rows[0].claim)];
      for (const bindings of matches) {
        const term = bindings?.get(condition.a.n);
        if (!term) continue;
        const premise = { k: '≠', a: term, b: { k: '0' } };
        if (checkThmPlain(reason, claim, [...rows, { name: 'hypothetical', claim: premise }], loose)) {
          return needsNonzero(term, `כדי להשתמש ב${reason.he} הפנו גם לשורה שבה ⁦${show(premise)}⁩.`,
            `To use ${reason.en}, also cite a row with ${show(premise)}.`);
        }
      }
    }
  }
  if (rows.length !== need) {
    return citation(`${reason.he} צריך ${need === 1 ? 'שורה אחת' : `${need} שורות`} מצוינות.`,
      `${reason.en} needs ${need} cited row${need === 1 ? '' : 's'}.`);
  }
  return no(`הטענה לא נובעת מהשורות שצוינו לפי ${reason.he}.`,
    `The claim does not follow from the cited rows by ${reason.en}.`);
}

// ---------- logic ----------

const key = (e) => JSON.stringify(e);

// With `loose` (level 2 on), the links of the chain need only agree up to bookkeeping (order,
// brackets, 0 in sums, 1 in products); Lean gets a bridge at each such joint.
export function transPath(claim, rows, loose) {
  const kf = loose ? nkey : key;
  // Breadth-first search from the left side to the right side; each row is an edge.
  const start = kf(claim.a);
  const goal = kf(claim.b);
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length) {
    const u = queue.shift();
    if (u === goal) break;
    for (const r of rows) {
      for (const [x, y, sym] of [[r.claim.a, r.claim.b, false], [r.claim.b, r.claim.a, true]]) {
        if (kf(x) !== u || prev.has(kf(y))) continue;
        prev.set(kf(y), { from: u, row: r, step: sym ? `${r.name}.symm` : r.name, x, y });
        queue.push(kf(y));
      }
    }
  }
  if (!prev.has(goal)) return null;
  const steps = [];
  for (let v = goal; prev.get(v); v = prev.get(v).from) steps.unshift(prev.get(v));
  return steps;
}

function checkTrans(claim, rows, loose = false) {
  if (claim.k !== '=') return no('טרנזיטיביות נותנת שוויון.', 'Transitivity gives an equation.');
  if (!rows.length || rows.some((r) => r.claim.k !== '=')) {
    return citation('בטרנזיטיביות מציינים שורות של שוויונות.', 'Transitivity cites rows that are equations.');
  }
  const steps = transPath(claim, rows, loose);
  if (!steps) return no('השורות שצוינו לא יוצרות שרשרת מהאגף השמאלי של הטענה לאגף הימני שלה.',
    'The cited rows do not form a chain from the left side of the claim to its right side.');
  if (!steps.length) return ok(bridge(claim.a, claim.b) || 'rfl');
  // The chain, with a bridge wherever one link ends in a different form than the next begins.
  const links = [];
  let at = claim.a;
  for (const s of steps) {
    links.push(bridge(at, s.x), s.step);
    at = s.y;
  }
  links.push(bridge(at, claim.b));
  const ls = links.filter(Boolean);
  return ok(ls.slice(1).reduce((acc, s) => `(${acc}).trans (${s})`, ls[0]));
}

function checkSymm(claim, rows) {
  if (claim.k !== '=') return no('סימטריה של שוויון נותנת שוויון.', 'Swapping the sides of an equation gives an equation.');
  if (rows.length !== 1 || rows[0].claim.k !== '=') {
    return citation('בסימטריה מציינים שורה אחת של שוויון.', 'Symmetry cites one row that is an equation.');
  }
  const r = rows[0];
  if (same(r.claim.a, claim.b) && same(r.claim.b, claim.a)) return ok(`${r.name}.symm`);
  return no('הטענה אינה השורה שצוינה בהיפוך האגפים.', 'The claim is not the cited row with its sides swapped.');
}

function checkSubst(claim, rows, singleOccurrence) {
  if (rows.length !== 2) {
    return citation('בהצבה מציינים שתי שורות: שוויון s = t, ושורה שבה מחליפים את s ב-t.',
      'Substitution cites two rows: an equation s = t, and a row where s is replaced by t.');
  }
  let repeated = false;
  for (const [E, P] of [[rows[0], rows[1]], [rows[1], rows[0]]]) {
    if (E.claim.k !== '=') continue;
    for (const [s, t, eq] of [[E.claim.a, E.claim.b, E.name], [E.claim.b, E.claim.a, `${E.name}.symm`]]) {
      const paths = diffPositions(P.claim, claim, s, t);
      if (singleOccurrence && paths?.length > 1) { repeated = true; continue; }
      if (paths && paths.length) {
        return ok(`Eq.mp (congrArg (${motive(P.claim, paths)}) ${eq}) ${P.name}`);
      }
    }
  }
  if (repeated) return repeatedRewrite();
  return no('הטענה אינה אחת השורות שבה ביטוי הוחלף בביטוי השווה לו לפי השורה האחרת.',
    'The claim is not one of the rows with an expression replaced by its equal from the other row.');
}

function checkBoth(op, claim, rows) {
  const word = op === '+' ? { he: 'הוספה לשני האגפים', en: 'adding' } : { he: 'כפל שני האגפים', en: 'multiplying' };
  // Two equations side by side is its own rule, proved in its own question.
  if (rows.length === 2 && rows.every((r) => r.claim.k === '=') && claim.k === '=') {
    const both = op === '+' ? REASON.addEqs : REASON.mulEqs;
    return no(`ב${word.he} מציינים שורה אחת, ובשני האגפים ${op === '+' ? 'מוסיפים' : 'כופלים ב'}אותו איבר. כדי ${op === '+' ? 'לחבר' : 'לכפול'} שני שוויונות אגף ${op === '+' ? 'לאגף' : 'באגף'}, הנימוק הוא "${both.he}" (מוכיחים אותו בשאלה משלו).`,
      `When ${word.en} both sides, cite one row and ${op === '+' ? 'add' : 'multiply by'} the same element on both sides. To ${op === '+' ? 'add' : 'multiply'} two equations side by side, the reason is "${both.en}" (it has its own question, where it is proved).`);
  }
  if (claim.k !== '=') return no('הפעולה על שני אגפי השוויון נותנת שוויון.', 'Applying this operation to both sides gives an equation.');
  if (rows.length !== 1 || rows[0].claim.k !== '=') {
    return citation(`ב${word.he} מציינים שורה אחת של שוויון.`,
      `When ${word.en} both sides, cite one row that is an equation.`);
  }
  const r = rows[0];
  const { a: x, b: y } = r.claim;
  const A = claim.a;
  const B = claim.b;
  if (A.k === op && B.k === op) {
    if (same(A.a, x) && same(B.a, y) && same(A.b, B.b)) {
      return ok(`congrArg (fun (ξ : F) => ${op === '+' ? `ξ + ${lean(A.b)}` : `ξ * ${lean(A.b)}`}) ${r.name}`);
    }
    if (same(A.b, x) && same(B.b, y) && same(A.a, B.a)) {
      return ok(`congrArg (fun (ξ : F) => ${op === '+' ? `${lean(A.a)} + ξ` : `${lean(A.a)} * ξ`}) ${r.name}`);
    }
  }
  return no(`הטענה אינה השורה שצוינה, כשבשני האגפים ${op === '+' ? 'מוסיפים' : 'כופלים ב'}אותו איבר באותו צד.`,
    `The claim is not the cited row with the same element ${op === '+' ? 'added' : 'multiplied'} on the same side of both sides.`);
}

// ---------- ruling out a case ----------

// A proof of ¬leaf from the row ne : x ≠ y, if leaf is x = y or y = x.
function refutes(leaf, ne, neName) {
  if (leaf.k !== '=') return null;
  if (same(leaf.a, ne.a) && same(leaf.b, ne.b)) return neName;
  if (same(leaf.a, ne.b) && same(leaf.b, ne.a)) return `(fun e => ${neName} e.symm)`;
  return null;
}

// Every claim obtained from the "or" tree `tree` (proved by `name`) by dropping one refuted case.
export function dropCase(tree, name, ne, neName, d = 0) {
  if (tree.k !== 'or') return [];
  const out = [];
  const na = refutes(tree.a, ne, neName);
  if (na) out.push({ claim: tree.b, lean: `(${name}).resolve_left ${na}` });
  const nb = refutes(tree.b, ne, neName);
  if (nb) out.push({ claim: tree.a, lean: `(${name}).resolve_right ${nb}` });
  for (const r of dropCase(tree.a, `hl${d}`, ne, neName, d + 1)) {
    out.push({ claim: { k: 'or', a: r.claim, b: tree.b }, lean: `Or.imp_left (fun hl${d} => ${r.lean}) (${name})` });
  }
  for (const r of dropCase(tree.b, `hr${d}`, ne, neName, d + 1)) {
    out.push({ claim: { k: 'or', a: tree.a, b: r.claim }, lean: `Or.imp_right (fun hr${d} => ${r.lean}) (${name})` });
  }
  return out;
}

function checkElim(claim, rows) {
  const or = rows.find((r) => r.claim.k === 'or');
  const ne = rows.find((r) => r.claim.k === '≠');
  if (rows.length !== 2 || !or || !ne) {
    return citation('בסילוק מקרה מציינים שתי שורות: שורה עם "או", ושורה x ≠ y שסותרת את אחד המקרים.',
      'Ruling out a case cites two rows: an "or" row, and a row x ≠ y that contradicts one of the cases.');
  }
  const hit = dropCase(or.claim, or.name, ne.claim, ne.name).find((r) => same(r.claim, claim));
  if (hit) return ok(hit.lean);
  return no('הטענה אינה שורת ה"או" בלי המקרה ששורת ה-≠ שוללת.',
    'The claim is not the "or" row without the case that the ≠ row rules out.');
}

// ---------- contradiction, and the arithmetic of ℤₙ ----------

function checkContra(claim, rows) {
  if (claim.k !== 'false') return no('סתירה נותנת ⊥ (כתבו: סתירה).', 'A contradiction gives ⊥ (write: ⊥).');
  const eq = rows.find((r) => r.claim.k === '=');
  const ne = rows.find((r) => r.claim.k === '≠');
  if (rows.length === 2 && eq && ne) {
    if (same(eq.claim.a, ne.claim.a) && same(eq.claim.b, ne.claim.b)) return ok(`absurd ${eq.name} ${ne.name}`);
    if (same(eq.claim.a, ne.claim.b) && same(eq.claim.b, ne.claim.a)) return ok(`absurd (${eq.name}).symm ${ne.name}`);
  }
  const reject = rows.length === 2 && eq && ne ? no : citation;
  return reject('בסתירה מציינים שתי שורות: x = y, ו-x ≠ y עם אותם x ו-y.', 'A contradiction cites two rows: x = y, and x ≠ y with the same x and y.');
}

// The value mod n of a term built from numerals with + and ·, or a reason why it has none.
function znValue(e, n) {
  switch (e.k) {
    case '0': return { v: 0 };
    case '1': return { v: 1 % n };
    case 'num': return { v: e.v % n };
    case '+': case '*': {
      const a = znValue(e.a, n);
      if (a.why) return a;
      const b = znValue(e.b, n);
      if (b.why) return b;
      return { v: (e.k === '+' ? a.v + b.v : a.v * b.v) % n };
    }
    case 'var': return { why: 'var' };
    default: return { why: 'negInv' };
  }
}

function checkEvalZn(claim, rows, n) {
  if (!n) return no('חישוב ב-ℤₙ שייך לשאלות שמתרחשות ב-ℤₙ.', 'Calculation in ℤₙ belongs to the questions set in ℤₙ.');
  if (rows.length) return citation('בחישוב ב-ℤₙ לא מציינים שורות.', 'A calculation in ℤₙ cites no rows.');
  if (claim.k !== '=' && claim.k !== '≠') return no('חישוב ב-ℤₙ נותן שוויון או אי-שוויון בין מספרים.', 'A calculation in ℤₙ gives an equation or inequation between numbers.');
  const a = znValue(claim.a, n);
  const b = znValue(claim.b, n);
  const why = a.why || b.why;
  if (why === 'var') return no('בחישוב ב-ℤₙ אין משתנים, רק מספרים.', 'A calculation in ℤₙ has no variables, only numbers.');
  if (why) {
    return no('את − ואת ⁻¹ לא מחשבים בטבלה: הם מוגדרים באקסיומות. כתבו למשל 2 + 3 = 0, ואז "הגדרת הנגדי".',
      '− and ⁻¹ are not read off a table: they are defined by the axioms. Write for example 2 + 3 = 0, then "definition of the negative".');
  }
  const holds = claim.k === '=' ? a.v === b.v : a.v !== b.v;
  if (holds) return ok(`(by decide : ${lean(claim)})`);
  return no(`ב-ℤ${sub(n)} האגף השמאלי שווה ${a.v} והאגף הימני ${b.v}.`, `In ℤ${sub(n)} the left side is ${a.v} and the right side is ${b.v}.`);
}
const sub = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);

// ---------- tools: order and simplification, and computation ----------

// Prove `claim` from the row `rowClaim` (proved by `name`) case by case: when both are "or"
// trees of the same shape, each case of the claim comes from the matching case of the row,
// by `leafFn` or unchanged.
function caseWise(claim, rowClaim, name, leafFn, d = 0) {
  if (claim.k === 'or' && rowClaim.k === 'or') {
    const l = caseWise(claim.a, rowClaim.a, `hl${d}`, leafFn, d + 1);
    const r = l && caseWise(claim.b, rowClaim.b, `hr${d}`, leafFn, d + 1);
    return r ? `(${name}).imp (fun hl${d} => ${l}) (fun hr${d} => ${r})` : null;
  }
  if (same(claim, rowClaim)) return name;
  return leafFn(claim, rowClaim, name);
}

const ascribe = (tac, claim) => `(by ${tac} : ${lean(claim)})`;

// Order and simplification: the claim is the cited row (or its two sides are equal) up to
// bookkeeping: order, brackets, 0 in sums and 1 in products.
function checkRearrange(claim, rows) {
  if (rows.length === 0) {
    if (claim.k === '=' && nkey(claim.a) === nkey(claim.b)) return ok(bridge(claim.a, claim.b) || 'rfl');
    return no('שני אגפי הטענה אינם אותו ביטוי, גם אחרי סידור, סוגריים והשמטת 0 בסכום ו-1 במכפלה.',
      'The two sides of the claim are not the same expression, even after order, brackets and dropping 0 in sums and 1 in products.');
  }
  if (rows.length === 1) {
    const P = rows[0];
    if (nkey(P.claim) === nkey(claim)) return ok(`Eq.mp ${bridge(P.claim, claim) || 'rfl'} ${P.name}`);
    if (P.claim.k === '=' && claim.k === '=') {
      const swapped = { k: '=', a: P.claim.b, b: P.claim.a };
      if (nkey(swapped) === nkey(claim)) return ok(`Eq.mp ${bridge(swapped, claim) || 'rfl'} (${P.name}).symm`);
    }
  }
  const reject = rows.length > 1 ? citation : no;
  return reject('בסידור ופישוט מציינים לכל היותר שורה אחת, ומשנים בה רק סדר, סוגריים, 0 בסכום ו-1 במכפלה.',
    'Order and simplification cites at most one row, and changes only order, brackets, 0 in sums and 1 in products.');
}

function checkCalc(claim, rows, ctx) {
  if (ctx !== 'field') return no('חשבון שייך לשלב 3.', 'Computation belongs to level 3.');
  if (rows.some((r) => r.claim.k === '≠')) {
    return citation('בחשבון מציינים רק שוויונות. שורה a ≠ 0 משמשת את אקסיומת ההפכי (8): כתבו קודם a·a⁻¹ = 1.',
      'Computation cites equations only. A row a ≠ 0 is for the inverse axiom (8): write a·a⁻¹ = 1 first.');
  }
  const ors = rows.filter((r) => r.claim.k === 'or');
  const eqs = rows.filter((r) => r.claim.k === '=');
  if (ors.length > 1 || (ors.length === 1) !== (claim.k === 'or')) {
    return no('חשבון על טענת "או" נעשה מקרה אחר מקרה: מציינים שורת "או" אחת (ואפשר גם שוויונות).',
      'Computation on an "or" claim goes case by case: cite one "or" row (and equations if needed).');
  }
  let rational = false;
  const leaf = (c, p, name) => {
    if (c.k !== '=') return null;
    const hyps = p ? [{ name, claim: p }, ...eqs] : eqs;
    if (hyps.some((x) => x.claim.k !== '=')) return null;
    const atoms = new Map();
    const target = eqPoly(c, atoms);
    const hp = hyps.map((x) => eqPoly(x.claim, atoms));
    const res = combination(target, hp, [...atoms.keys()]);
    if (!res) return null;
    if (res.rational) { rational = true; return null; }
    const comb = leanCombination(res.terms, hyps.map((x) => x.name), atoms);
    return ascribe(comb ? `linear_combination ${comb}` : 'ring', c);
  };
  const res = ors.length ? caseWise(claim, ors[0].claim, ors[0].name, leaf) : leaf(claim, null, null);
  if (res) return ok(res);
  if (rational) {
    return no('כדי לקבל את הטענה צריך לחלק במספר, וזה אסור: בשדה ℤ₂ למשל 2 = 0. אם נתון שהמספר שונה מ-0, השתמשו בסילוק מקרה.',
      'Getting the claim needs dividing by a number, which is not allowed: in ℤ₂, for example, 2 = 0. If the number is given to be nonzero, rule out a case.');
  }
  return no('הטענה לא מתקבלת בחישוב מהשורות שצוינו (פתיחת סוגריים, כינוס איברים, וחיבור וכפל של השורות).',
    'The claim does not follow by computation from the cited rows (expanding, collecting terms, adding and multiplying the rows).');
}

// ---------- entry points ----------

// ---------- several laws in one row ----------

// Bookkeeping, free from level 2 on, so never counted: commutativity and associativity, and the
// neutral elements (a + 0 = a, 0 + a = a, 1·a = a, a·1 = a).
const AC_LAWS = new Set(['ax1', 'ax2', 'ax5', 'ax6', 'ax3', 'ax7', 'zeroAdd', 'mulOne']);
const reasonName = (id, l) => (l === 'he' ? REASON[id].he : REASON[id].en);

// The laws of a row that count toward the limit: all of them, or with the bookkeeping help on,
// all but the bookkeeping ones.
const counted = (ids, free) => ids.filter((id) => !(free && AC_LAWS.has(id)));

/** Suggest an actual reason selection. Only the regular checker can accept the row. */
export function inferAxioms(q, claim, rows, opts) {
  return inferLaws(q, claim, rows, opts, true);
}

export function inferLaws(q, claim, rows, opts, axiomsOnly = false) {
  if (q.level < 2 || claim.k === 'inField') return '';
  if (rows.some(r => r.claim.k === 'inField')) {
    const certificates = rows.filter(r => r.claim.k === 'inField');
    const evidence = inverseNonzeroRows(certificates);
    if (evidence.length !== certificates.length) return '';
    rows = [...rows.filter(r => r.claim.k !== 'inField'), ...evidence];
  }
  const main = rows.filter((r) => r.claim.k !== '≠');
  if (main.length > 1 || (!main.length && claim.k !== '=')) return '';
  const from = main.length ? main[0].claim : claim.a;
  const to = main.length ? claim : claim.b;
  if (same(from, to)) return '';
  const terms = [...positions(from), ...positions(to)];
  // Automatic lookup runs during typing. Large expressions remain available to the manual checker.
  if (terms.length > 48) return '';
  const laws = q.allowed.map(id => REASON[id]).filter(r => r?.kind === 'law' && (!axiomsOnly || r.group === 'axiom'));
  const passes = (ids) => ids && checkStep(claim, ids, rows, opts.givens ?? [], opts).ok;
  // Prefer the particular axiom the student wrote, even if tidy mode also proves the equality.
  const direct = laws.find((r) => checkLaw(r, claim, rows).ok);
  // In free mode matching subsets of a long flat sum/product grows exponentially.
  const width = (e, op) => e.k === op ? width(e.a, op) + width(e.b, op) : 1;
  const wide = opts.free && terms.some(([, e]) => (e.k === '+' || e.k === '*') && width(e, e.k) > 5);
  if (direct && (!wide || AC_LAWS.has(direct.id)) && passes(direct.id)) return direct.id;
  if (opts.free && q.allowed.includes('rearrange') && nkey(from) === nkey(to) && passes('rearrange')) return 'rearrange';
  if (wide || !opts.multi) return '';
  const choices = laws.filter((r) => !opts.free || !AC_LAWS.has(r.id));
  const neRows = rows.filter((r) => r.claim.k === '≠');
  const ids = withStrict(!opts.free, () => discoverLaws(from, to, choices, neRows, Math.min(3, opts.perRow)));
  return passes(ids) ? ids : '';
}

function checkLawsRow(ids, claim, rows, opts) {
  const reasons = ids.map((id) => REASON[id]);
  if (ids.length > 1 && reasons.some((r) => r.kind !== 'law')) {
    return no('כלל היסק או טענה עם תנאים (כמו צמצום או הגדרת הנגדי) עומדים לבד בשורה. בשורה אחת אפשר לצרף רק חוקים: אקסיומות וזהויות שהוכחו.',
      'An inference rule or a claim with conditions (like cancellation) stands alone in its row. Only laws (axioms and proved identities) can share a row.');
  }
  const max = opts.perRow || 3;
  const free = Boolean(opts.free);
  // connect uses a signed 32-bit mask for the selected reasons. The UI normally has ≤3 slots.
  if (ids.length > 30) return no('פצלו את רשימת החוקים לכמה שורות.', 'Split this list of laws into several rows.');
  if (ids.length === 1 && free && AC_LAWS.has(ids[0])) {
    const direct = checkLaw(reasons[0], claim, rows);
    if (direct.ok) return direct;
  }
  if (counted(ids, free).length > max) {
    return max === 1
      ? no('בלי ההקלה "עד 3 חוקים בשורה" כל שורה היא חוק אחד. פצלו את השורה.', 'Without the help "up to 3 laws per row", each row is one law. Split the row.')
      : no(`בשורה אחת אפשר לבחור עד ${max} חוקים. פצלו לשתי שורות.`, `A row may list at most ${max} laws. Split it into two rows.`);
  }
  // A named bookkeeping law is free against the limit, but must witness an actual change.
  const laws = ids.map((id) => ({ id, uses: usesOf(REASON[id]) }));
  const neRows = rows.filter((r) => r.claim.k === '≠');
  const main = rows.filter((r) => r.claim.k !== '≠');
  if (main.length > 1) return citation('חוקים מופעלים על שורה אחת לכל היותר.', 'Laws apply to at most one row.');
  const ctx = { neRows, missingCond: null };
  const attempt = (ls) => withStrict(!free, () => {
    if (main.length) {
      const p = connect(main[0].claim, claim, ls, ctx);
      return p && (p === 'rfl' ? main[0].name : `Eq.mp (${p}) ${main[0].name}`);
    }
    return claim.k === '=' ? connect(claim.a, claim.b, ls, ctx) : null;
  }, ids);
  const res = attempt(laws);
  if (res) return ok(res);
  const from = main.length ? main[0].claim : claim.a;
  const to = main.length ? claim : claim.b;
  if (free && ids.length === 1 && (ids[0] === 'ax2' || ids[0] === 'ax6') &&
      from && to && nkey(from) === nkey(to)) {
    return no('חוק הקיבוץ משנה את הסוגריים ושומר על הסדר. בדקו אם השורה מחליפה בין איברים.',
      'Associativity changes the parentheses and preserves order. Check whether this step swaps operands.');
  }
  // Every listed law must be used: say which one the row does not need.
  for (let i = 0; laws.length > 1 && i < laws.length; i++) {
    if (attempt(laws.filter((_, j) => j !== i))) {
      return no(`הטענה מתקבלת גם בלי "${reasonName(laws[i].id, 'he')}". כל חוק שנבחר צריך להיות בשימוש: הסירו אותו.`,
        `The claim follows without "${reasonName(laws[i].id, 'en')}". Every law listed must be used: remove it.`);
    }
  }
  if (ctx.missingCond) {
    const term = unflat(ctx.missingCond);
    // A search branch can encounter an inverse unrelated to the student's proposed step.
    // Report a missing premise only when supplying it really justifies the row.
    ctx.neRows = [...neRows, { name: 'hypothetical', claim: { k: '≠', a: term, b: { k: '0' } } }];
    if (attempt(laws)) return needsNonzero(term, `כדי להשתמש בקיום הפכי צריך לציין שורה שבה ${show(term)} ≠ 0.`,
      `To use the inverse axiom, cite a row with ${show(term)} ≠ 0.`);
  }
  const what = main.length ? { he: 'מהשורה שצוינה', en: 'from the cited row' } : { he: 'מהאגף השמאלי', en: 'from the left side' };
  return free
    ? no(`הטענה לא מתקבלת ${what.he} כשמפעילים כל חוק שנבחר פעם אחת בדיוק (סדר, סוגריים, 0 ו-1 חופשיים).`,
      `The claim does not follow ${what.en} by applying each listed law exactly once (order, brackets, 0 and 1 are free).`)
    : no(`הטענה לא מתקבלת ${what.he} כשמפעילים כל חוק שנבחר פעם אחת בדיוק, בדיוק במקום שבו הוא מופיע.`,
      `The claim does not follow ${what.en} by applying each listed law exactly once, exactly where it appears.`);
}

/**
 * Check one row. `claim` is parsed; `reasonId` one of REASONS, or several law ids joined by
 * commas; `rows` the cited earlier rows as `{ name, claim }`; `givens` the question's givens as
 * `{ name, claim }`. `mode` is the Lean context ('axioms' or 'field'), or
 * `{ ctx, multi, perRow, free }`: with `multi`, a row may list up to `perRow` laws; with `free`
 * (the default when `multi` is set), the bookkeeping is free: order, brackets, 0 in sums and 1 in
 * products, for laws, claims with conditions, transitivity and the last row.
 * An accepted row comes back with `help`: the help it relied on ('several', 'order', 'zero',
 * 'one'), so the screen can show the student how they were helped.
 */
export function checkStep(claim, reasonId, rows, givens, mode = 'axioms') {
  const opts = typeof mode === 'string' ? { ctx: mode } : { ctx: 'axioms', ...mode };
  if (opts.free === undefined) opts.free = Boolean(opts.multi);
  const ids = String(reasonId || '').split(',').map((s) => s.trim()).filter(Boolean);
  const verified = opts.verified ?? rows;
  if (ids.length === 1 && ids[0] === 'fieldMember') {
    const result = checkFieldMember(claim, rows, verified, givens, opts);
    return result.ok ? { ...result, help: [] } : result;
  }
  if (claim.k === 'inField' && !(ids.length === 1 && ids[0] === 'given')) {
    return no('לטענת שייכות בחרו בנימוק שייכות לשדה.', 'For a membership claim, choose field membership.');
  }
  const bases = inverseBases(claim);
  // Membership can supply a side condition, never an equality premise.
  const usesInverseLaw = ids.includes('ax8');
  if (rows.some(r => r.claim.k === 'inField')) {
    const single = ids.length === 1 && REASON[ids[0]];
    const takesNonzero = single && (single.kind === 'elim' || [].concat(single.thm || []).some(form => form.premises.some(p => p.k === '≠')));
    if (!usesInverseLaw && !takesNonzero && ids[0] !== 'mulBoth') return citation('הנימוק שבחרתם אינו מקבל שורת שייכות.', 'This reason does not take a membership row.');
    const certificates = rows.filter(r => r.claim.k === 'inField');
    const evidence = inverseNonzeroRows(certificates);
    if (evidence.length !== certificates.length) return citation('נדרש נימוק לקיום ההופכי.', 'This inverse needs an existence proof.');
    rows = [...rows.filter(r => r.claim.k !== 'inField'), ...evidence];
  }
  if (ids.length === 1 && ids[0] === 'mulBoth' && bases.length) {
    rows = rows.filter(r => !inverseNonzeroRows([r]).some(p => bases.some(t => same(t, p.claim.a))));
  }
  if (usesInverseLaw) {
    // Explicit side conditions retain their force, even when another row would work.
    const explicit = rows.filter(r => r.claim.k === '≠');
    const sources = explicit.length || opts.explicitInverse ? explicit : verified;
    rows = [...rows.filter(r => r.claim.k !== '≠'), ...inverseNonzeroRows(sources)];
    if (!explicit.length && bases.some(t => t.k === '1')) {
      rows.push({ name: 'h.zero_ne_one.symm', claim: { k: '≠', a: { k: '1' }, b: { k: '0' } } });
    }
  }
  let [res, used] = collectHelp(() => withMod(opts.mod, () => checkStepInner(claim, ids, rows, givens, opts)));
  // An equation may be written either way round: x = y and y = x are the same statement (so are
  // x ≠ y and y ≠ x). Each try keeps its own record of the help used.
  const reason = REASON[ids[0]];
  const multi = ids.length > 1 || (opts.multi && reason?.kind === 'law');
  if (!res.ok && reason && (claim.k === '=' || claim.k === '≠') && reason.kind !== 'symm' && !(multi && !rows.length)) {
    const [r2, u2] = collectHelp(() => withMod(opts.mod, () => checkStepInner({ k: claim.k, a: claim.b, b: claim.a }, ids, rows, givens, opts)));
    if (r2.ok) { res = ok(`(${r2.lean}).symm`); used = u2; }
    else if (!res.nonzero && (r2.nonzero || r2.repeatedRewrite)) res = r2;
  }
  if (bases.length && claim.k !== 'inField' && (res.ok || (res.nonzero && bases.some(t => same(t, res.nonzero))))) {
    const missing = missingInverseCondition(claim, verified, givens, opts);
    if (missing) return missing;
  }
  if (res.ok) {
    // Named rewrites have their own proof terms. Only bridges actually used are help.
    const kinds = ['order', 'zero', 'one', 'arith'].filter((k) => used.has(k));
    res.help = [...(counted(ids, opts.free).length > 1 ? ['several'] : []), ...kinds];
  }
  return res;
}

function checkStepInner(claim, ids, rows, givens, opts) {
  const { ctx } = opts;
  const reason = REASON[ids[0]];
  if (!reason || ids.some((id) => !REASON[id])) return no('בחרו נימוק.', 'Choose a reason.');
  if (ids.length > 1 && !opts.multi) {
    return no('בשאלה הזאת כל שורה היא צעד אחד: נימוק אחד בשורה.', 'In this question each row is one step: one reason per row.');
  }
  if (ctx !== 'field' && ctx !== 'zmod' && hasNum(claim)) {
    return no('מספרים כמו 2 ו-3 מופיעים רק בשלב 3 (חשבון). כאן כותבים 1 + 1.',
      'Numbers like 2 and 3 appear only at level 3 (computation). Here write 1 + 1.');
  }
  const multi = ids.length > 1 || (opts.multi && reason.kind === 'law');
  return multi ? checkLawsRow(ids, claim, rows, opts) : checkOriented(reason, claim, rows, givens, ctx, opts.free, opts);
}

function checkOriented(reason, claim, rows, givens, ctx, loose = false, opts = {}) {
  switch (reason.kind) {
    case 'given': {
      if (rows.length) return citation('לנתון לא מציינים שורות.', 'A given cites no rows.');
      const g = givens.find((x) => same(x.claim, claim));
      return g ? ok(g.name) : no('הטענה אינה אחד הנתונים.', 'The claim is not one of the givens.');
    }
    case 'trans': return checkTrans(claim, rows, loose);
    case 'symm': return checkSymm(claim, rows);
    case 'subst': return checkSubst(claim, rows, opts.singleOccurrence);
    case 'both': return checkBoth(reason.op, claim, rows);
    case 'law': return checkLaw(reason, claim, rows, opts.singleOccurrence);
    case 'thm': return checkThm(reason, claim, rows, loose);
    case 'elim': return checkElim(claim, rows);
    case 'rearrange': return loose ? checkRearrange(claim, rows)
      : no('הכלי הזה הוא ההקלה "סידור ופישוט אוטומטיים", והיא כבויה. הפעילו אותה, או כתבו את הצעדים באקסיומות 1, 2, 3, 5, 6, 7.',
        'This tool is the help "automatic order and simplification", which is off. Turn it on, or write the steps with axioms 1, 2, 3, 5, 6, 7.');
    case 'calc': return checkCalc(claim, rows, ctx);
    case 'contra': return checkContra(claim, rows);
    case 'evalZn': return checkEvalZn(claim, rows, opts.mod);
    default: return no('נימוק לא מוכר.', 'Unknown reason.');
  }
}

/**
 * Does the row `claim` finish the proof of `goal`? Returns the Lean term or null. With a `mode`
 * whose `multi` is set (level 2 on), a row that is the goal up to bookkeeping (order, brackets,
 * 0 in sums, 1 in products) also finishes it.
 */
export function closesGoal(claim, goal, rowName, mode = null) {
  if (same(claim, goal)) return rowName;
  if (claim.k === 'inField' || goal.k === 'inField') return null;
  const swapped = claim.k === '=' ? { k: '=', a: claim.b, b: claim.a } : null;
  if (swapped && same(swapped, goal)) return `${rowName}.symm`;
  if (!mode || !(mode.free ?? mode.multi)) return null;
  return withMod(mode.mod, () => {
    if (nkey(claim) === nkey(goal)) return `Eq.mp ${bridge(claim, goal)} ${rowName}`;
    if (swapped && nkey(swapped) === nkey(goal)) return `Eq.mp ${bridge(swapped, goal)} (${rowName}).symm`;
    return null;
  });
}

/**
 * A finished table as a Lean theorem. `steps` are `{ claim, lean }`; `finish` closes the goal.
 * `mode` is the Lean context, 'axioms' or 'field', or a mode object { ctx, mod, assume } (from
 * questions.js modeOf). With ctx 'zmod', F is ZMod mod: its field axioms come from Mathlib when
 * mod is prime, or are the assumption h of a proof by contradiction (`assume`).
 */
export function exportLean(thmName, givens, goal, steps, finish, mode = 'axioms') {
  const { ctx = 'axioms', mod = 0, assume = false } = typeof mode === 'string' ? { ctx: mode } : mode;
  const vs = new Set();
  for (const g of givens) vars(g.claim, vs);
  vars(goal, vs);
  for (const step of steps) vars(step.claim, vs);
  const varList = [...vs].sort().join(' ');
  // Concrete modular facts used in a contradiction proof can be proved directly in Lean.
  const numericGivens = ctx === 'zmod' && assume ? givens.filter((g) => checkEvalZn(g.claim, [], mod).ok) : [];
  const hyps = givens.filter((g) => !numericGivens.includes(g)).map((g) => `(${g.name} : ${lean(g.claim)})`).join(' ');
  const binders = [varList ? `(${varList} : F)` : '', assume ? '(h : LinAlg.FieldAxioms F)' : '', hyps].filter(Boolean).join(' ');
  const lines = steps.map((s, i) => `  have r${i + 1} : ${lean(s.claim)} := ${s.lean}`);
  if (ctx === 'zmod') {
    const prime = `have : Fact (Nat.Prime ${mod}) := ⟨by decide⟩`;
    const inverseProof = assume ? [
      '    intro x hx',
      '    obtain ⟨b, hb⟩ := h.exists_inv x hx',
      '    exact ZMod.mul_inv_of_unit x ⟨⟨x, b, hb, (mul_comm b x).trans hb⟩, rfl⟩',
    ] : [`    ${prime}`, '    exact fun x hx => mul_inv_cancel₀ hx'];
    return [
      'section',
      `local notation "F" => ZMod ${mod}`,
      `theorem ${thmName}${binders ? ` ${binders}` : ''} :`,
      `    ${lean(goal)} := by`,
      ...numericGivens.map((g) => `  have ${g.name} : ${lean(g.claim)} := by decide`),
      ...(assume ? [] : [
        '  have h : LinAlg.FieldAxioms F := by',
        `    ${prime}`,
        '    exact LinAlg.fieldAxioms F',
      ]),
      '  have hneg : ∀ x : F, x + -x = 0 := fun x => add_neg_cancel x',
      ...(!assume || steps.some(s => s.lean.includes('hinv')) ? [
        '  have hinv : ∀ x : F, x ≠ 0 → x * x⁻¹ = 1 := by',
        ...inverseProof,
      ] : []),
      ...lines,
      `  exact ${finish}`,
      'end',
    ].join('\n');
  }
  const head = ctx === 'field'
    ? [
      `theorem ${thmName} {F : Type*} [Field F]${binders ? ` ${binders}` : ''} :`,
      `    ${lean(goal)} := by`,
      '  have h : LinAlg.FieldAxioms F := LinAlg.fieldAxioms F',
      '  have hneg : ∀ x : F, x + -x = 0 := fun x => add_neg_cancel x',
      '  have hinv : ∀ x : F, x ≠ 0 → x * x⁻¹ = 1 := fun x hx => mul_inv_cancel₀ hx',
    ]
    : [
      `theorem ${thmName} {F : Type*} [Add F] [Mul F] [Zero F] [One F] [Neg F] [Inv F]`,
      '    (h : LinAlg.FieldAxioms F) (hneg : ∀ x : F, x + -x = 0) (hinv : ∀ x : F, x ≠ 0 → x * x⁻¹ = 1)',
      `    ${binders} :`,
      `    ${lean(goal)} := by`,
    ];
  // Free order and brackets (ac_rfl) need + and · known to be associative and commutative.
  const ac = steps.some((s) => s.lean.includes('ac_rfl')) ? [
    '  have : Std.Associative (α := F) (· + ·) := ⟨h.add_assoc⟩',
    '  have : Std.Commutative (α := F) (· + ·) := ⟨h.add_comm⟩',
    '  have : Std.Associative (α := F) (· * ·) := ⟨h.mul_assoc⟩',
    '  have : Std.Commutative (α := F) (· * ·) := ⟨h.mul_comm⟩',
  ] : [];
  return [...head, ...ac, ...lines, `  exact ${finish}`].join('\n');
}
