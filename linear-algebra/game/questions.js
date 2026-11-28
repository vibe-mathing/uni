// The pilot: proofs from the field axioms (lesson 1 and exercise sheet 1).
// Each question lists its givens, its goal, the reasons it allows (logic + axioms + the claims
// proved so far), a hint, and a model solution in the same claim | reason form the student uses.
// The model solutions are checked by tests/game.mjs and compiled in Lean.

const LOGIC = ['given', 'trans', 'symm', 'subst', 'addBoth', 'mulBoth', 'elim'];
const AXIOMS = ['ax1', 'ax2', 'ax3', 'ax4', 'ax5', 'ax6', 'ax7', 'ax8', 'ax9'];
const BASIC = [...LOGIC, ...AXIOMS];
const THMS = ['cancelAdd', 'zeroAdd', 'mulOne', 'addMul', 'mulZero', 'negDef', 'negNeg', 'signs',
  'cancelMul', 'invDef', 'noZeroDiv', 'subZero'];

// Each question has a level, the teacher's choice (one field per question):
//   1  one step per row: one axiom or proved claim, applied once (the first question only);
//   2  up to `perRow` laws per row (3 unless the question says otherwise), each applied exactly
//      once; bookkeeping is free (order, brackets, 0 in sums, 1 in products), also for the
//      claims with conditions, transitivity and the final row;
//   3  as 2, plus the computation tool and the numerals 2, 3, … (a Mathlib field in Lean).
// A model solution's reason may list several laws: 'ax9,ax3,ax3'.
export const LEVELS = {
  1: { he: 'שלב 1 · צעד אחד בשורה', en: 'Level 1 · one step per row', ctx: 'axioms', tools: [], multi: false },
  2: { he: 'שלב 2 · עד 3 חוקים בשורה', en: 'Level 2 · up to 3 laws per row', ctx: 'axioms', tools: ['rearrange'], multi: true },
  3: { he: 'שלב 3 · חשבון', en: 'Level 3 · computation', ctx: 'field', tools: ['rearrange', 'calc'], multi: true },
};
export const ctxOf = (q) => LEVELS[q.level || 1].ctx;
/**
 * The two kinds of help from level 2 on, each of which the student can switch off and on:
 *   several  up to perRow laws per row (3 unless the question says otherwise; off: one law);
 *   tidy     order, brackets, 0 in sums and 1 in products are free (off: every such step is
 *            written with its axiom: 1, 2, 3, 5, 6, 7).
 */
export const EASE_ON = { several: true, tidy: true };
/** How rows of this question are checked, with these helps on: the mode argument of checkStep. */
export const modeOf = (q, ease = EASE_ON) => {
  const helps = LEVELS[q.level || 1].multi;
  return {
    ctx: ctxOf(q),
    multi: helps && (ease.several || ease.tidy),
    perRow: helps && ease.several ? (q.perRow || 3) : 1,
    free: helps && ease.tidy,
  };
};

const RAW = [
  {
    id: 'cancel-add', sheet: 'ex1', part: '1א', source: { he: 'תרגיל 1, שאלה 1א', en: 'Sheet 1, question 1א' },
    title: { he: 'חוק הצמצום לחיבור', en: 'Cancellation for addition' },
    text: { he: 'יהי F שדה ויהיו a, b, c ∈ F. הוכיחו: אם a + b = a + c, אז b = c. מותר להשתמש רק באקסיומות השדה.',
      en: 'Let F be a field and a, b, c ∈ F. Prove: if a + b = a + c, then b = c. Use only the field axioms.' },
    givens: ['a + b = a + c'], goal: 'b = c',
    uses: [],
    hint: { he: 'הוסיפו לשני האגפים את −a, מצד ימין, והשתמשו בחוק הקיבוץ.',
      en: 'Add −a to both sides, on the right, and use associativity.' },
    unlocks: 'cancelAdd',
    model: [
      ['a + b = a + c', 'given', []],
      ['b + 0 = b', 'ax3', []],
      ['b + (a + (-a)) = b + 0', 'ax4', []],
      ['(b + a) + (-a) = b + (a + (-a))', 'ax2', []],
      ['(b + a) + (-a) = (a + b) + (-a)', 'ax1', []],
      ['(a + b) + (-a) = (a + c) + (-a)', 'addBoth', [1]],
      ['(a + c) + (-a) = (c + a) + (-a)', 'ax1', []],
      ['(c + a) + (-a) = c + (a + (-a))', 'ax2', []],
      ['c + (a + (-a)) = c + 0', 'ax4', []],
      ['c + 0 = c', 'ax3', []],
      ['b = c', 'trans', [2, 3, 4, 5, 6, 7, 8, 9, 10]],
    ],
  },
  {
    id: 'zero-mul', level: 2, source: { he: 'שיעור 1, המשפט על מחלקי אפס', en: 'Lesson 1, the zero-divisor theorem' },
    title: { he: 'כפל באפס', en: 'Multiplying by zero' },
    text: { he: 'הוכיחו: לכל b ∈ F מתקיים 0·b = 0.', en: 'Prove: for every b ∈ F, 0·b = 0.' },
    givens: [], goal: '0·b = 0',
    uses: ['cancelAdd'],
    hint: { he: 'הראו ש-0·b + 0·b = 0·b (חוק הפילוג, ו-0 + 0 = 0 חופשי), והשתמשו בצמצום בחיבור.',
      en: 'Show that 0·b + 0·b = 0·b (distributivity; 0 + 0 = 0 is free), and use cancellation for addition.' },
    unlocks: 'mulZero',
    model: [
      ['0·b + 0·b = 0·b + 0', 'ax9', []],
      ['0·b = 0', 'cancelAdd', [1]],
    ],
  },
  {
    id: 'neg-neg', level: 2, sheet: 'ex1', part: '1ב', source: { he: 'תרגיל 1, שאלה 1ב', en: 'Sheet 1, question 1ב' },
    title: { he: 'הנגדי של הנגדי', en: 'The negative of the negative' },
    text: { he: 'הוכיחו: ‎−(−a) = a.', en: 'Prove: −(−a) = a.' },
    givens: [], goal: '-(-a) = a',
    uses: ['cancelAdd', 'mulZero', 'negDef'],
    hint: { he: 'הראו ש-(−a) + a = 0, והשתמשו בהגדרת הנגדי.', en: 'Show that (−a) + a = 0 and use the definition of the negative.' },
    unlocks: 'negNeg',
    model: [
      ['(-a) + a = 0', 'ax4', []],
      ['a = -(-a)', 'negDef', [1]],
    ],
  },
  {
    id: 'neg-mul-neg', level: 2, sheet: 'ex1', part: '1ג', source: { he: 'תרגיל 1, שאלה 1ג', en: 'Sheet 1, question 1ג' },
    title: { he: 'מכפלת שני נגדיים', en: 'The product of two negatives' },
    text: { he: 'הוכיחו: ‎(−a)·(−b) = a·b. מותר להשתמש בכללי הסימנים מהתרגול.',
      en: 'Prove: (−a)·(−b) = a·b. You may use the sign rules from the tutorial.' },
    givens: [], goal: '(-a)·(-b) = a·b',
    uses: ['cancelAdd', 'mulZero', 'negDef', 'negNeg', 'signs'],
    hint: { he: 'כללי הסימנים פעמיים, ואז הנגדי של הנגדי: שלושה חוקים, שורה אחת.',
      en: 'The sign rules twice, then the negative of the negative: three laws, one row.' },
    model: [
      ['(-a)·(-b) = a·b', 'signs,signs,negNeg', []],
    ],
  },
  {
    id: 'cancel-mul', level: 2, sheet: 'ex1', part: '1ד', source: { he: 'תרגיל 1, שאלה 1ד', en: 'Sheet 1, question 1ד' },
    title: { he: 'חוק הצמצום לכפל', en: 'Cancellation for multiplication' },
    text: { he: 'הוכיחו: אם a ≠ 0 ו-a·b = a·c, אז b = c.', en: 'Prove: if a ≠ 0 and a·b = a·c, then b = c.' },
    givens: ['a ≠ 0', 'a·b = a·c'], goal: 'b = c',
    uses: ['cancelAdd', 'zeroAdd', 'mulOne', 'mulZero', 'negDef', 'negNeg', 'signs'],
    hint: { he: 'כפלו את שני האגפים ב-a⁻¹ משמאל.', en: 'Multiply both sides by a⁻¹ on the left.' },
    unlocks: 'cancelMul',
    model: [
      ['a ≠ 0', 'given', []],
      ['a·b = a·c', 'given', []],
      ['a⁻¹·(a·b) = a⁻¹·(a·c)', 'mulBoth', [2]],
      ['b = c', 'ax8', [3, 1]],
    ],
  },
  {
    id: 'neg-sum', level: 2, source: { he: 'שאלה נוספת', en: 'Extra question' },
    title: { he: 'הנגדי של סכום', en: 'The negative of a sum' },
    text: { he: 'הוכיחו: ‎−(a + b) = (−a) + (−b).', en: 'Prove: −(a + b) = (−a) + (−b).' },
    givens: [], goal: '-(a + b) = (-a) + (-b)',
    uses: ['cancelAdd', 'zeroAdd', 'mulZero', 'negDef', 'negNeg', 'signs'],
    hint: { he: 'הראו ש-(a + b) + ((−a) + (−b)) = 0, והשתמשו בהגדרת הנגדי.',
      en: 'Show that (a + b) + ((−a) + (−b)) = 0, and use the definition of the negative.' },
    model: [
      ['(a + b) + ((-a) + (-b)) = 0', 'ax4,ax4', []],
      ['(-a) + (-b) = -(a + b)', 'negDef', [1]],
    ],
  },
  {
    id: 'diff-sq', level: 2, source: { he: 'שאלה נוספת', en: 'Extra question' },
    title: { he: 'הפרש ריבועים', en: 'Difference of squares' },
    text: { he: 'הוכיחו: ‎(a − b)·(a + b) = a² − b².', en: 'Prove: (a − b)·(a + b) = a² − b².' },
    givens: [], goal: '(a - b)·(a + b) = a² - b²',
    uses: ['zeroAdd', 'mulOne', 'addMul', 'mulZero', 'negDef', 'negNeg', 'signs'],
    hint: { he: 'פתחו סוגריים (3 חוקי פילוג), הוציאו את המינוסים (כללי הסימנים), ואז קיום נגדי וניטרלי.',
      en: 'Expand (3 distributive laws), pull out the minus signs (sign rules), then the negative and zero.' },
    model: [
      ['(a - b)·(a + b) = a·a + a·b + (-b)·a + (-b)·b', 'addMul,ax9,ax9', []],
      ['(a - b)·(a + b) = a·a + a·b - b·a - b·b', 'signs,signs', [1]],
      ['(a - b)·(a + b) = a·a - b·b', 'ax4', [2]],
    ],
  },
  {
    id: 'linear', level: 3, sheet: 'ex1', part: '1ה', source: { he: 'תרגיל 1, שאלה 1ה', en: 'Sheet 1, question 1ה' },
    title: { he: 'משוואה ממעלה ראשונה', en: 'A linear equation' },
    text: { he: 'יהי a ≠ 0. הוכיחו: אם a·x + b = 0, אז x = −(a⁻¹·b) (הפתרון יחיד).',
      en: 'Let a ≠ 0. Prove: if a·x + b = 0, then x = −(a⁻¹·b) (the solution is unique).' },
    givens: ['a ≠ 0', 'a·x + b = 0'], goal: 'x = -(a⁻¹·b)',
    uses: THMS,
    hint: { he: 'כתבו את a·a⁻¹ = 1 כשורה, ואז חשבון אחד מספיק.', en: 'Write a·a⁻¹ = 1 as a row; then one computation is enough.' },
    model: [
      ['a ≠ 0', 'given', []],
      ['a·x + b = 0', 'given', []],
      ['a·a⁻¹ = 1', 'ax8', [1]],
      ['x = -(a⁻¹·b)', 'calc', [2, 3]],
    ],
  },
  {
    id: 'linear-exists', level: 3, source: { he: 'תרגיל 1, שאלה 1ה (קיום)', en: 'Sheet 1, question 1ה (existence)' },
    title: { he: 'משוואה ממעלה ראשונה: יש פתרון', en: 'A linear equation: a solution exists' },
    text: { he: 'יהי a ≠ 0. הוכיחו ש-x = −(a⁻¹·b) פותר את a·x + b = 0.', en: 'Let a ≠ 0. Prove that x = −(a⁻¹·b) solves a·x + b = 0.' },
    givens: ['a ≠ 0'], goal: 'a·(-(a⁻¹·b)) + b = 0',
    uses: THMS,
    hint: { he: 'אקסיומה 8, ואז חשבון.', en: 'Axiom 8, then a computation.' },
    model: [
      ['a ≠ 0', 'given', []],
      ['a·a⁻¹ = 1', 'ax8', [1]],
      ['a·(-(a⁻¹·b)) + b = 0', 'calc', [2]],
    ],
  },
  {
    id: 'sq-one', level: 3, sheet: 'ex1', part: '2א', source: { he: 'תרגיל 1, שאלה 2א', en: 'Sheet 1, question 2א' },
    title: { he: 'אם a² = 1', en: 'If a² = 1' },
    text: { he: 'הוכיחו: אם a² = 1, אז a = 1 או a = −1. (כאן a² := a·a.)',
      en: 'Prove: if a² = 1, then a = 1 or a = −1. (Here a² := a·a.)' },
    givens: ['a² = 1'], goal: 'a = 1 ∨ a = -1',
    uses: THMS,
    hint: { he: 'חשבו ש-(a − 1)·(a + 1) = 0, והשתמשו בכך שאין מחלקי אפס.',
      en: 'Compute that (a − 1)·(a + 1) = 0, and use that there are no zero divisors.' },
    model: [
      ['a·a = 1', 'given', []],
      ['(a - 1)·(a + 1) = 0', 'calc', [1]],
      ['a - 1 = 0 ∨ a + 1 = 0', 'noZeroDiv', [2]],
      ['a = 1 ∨ a = -1', 'calc', [3]],
    ],
  },
  {
    id: 'sq-self', level: 3, sheet: 'ex1', part: '2ב', source: { he: 'תרגיל 1, שאלה 2ב', en: 'Sheet 1, question 2ב' },
    title: { he: 'אם a² = a', en: 'If a² = a' },
    text: { he: 'הוכיחו: אם a² = a, אז a = 0 או a = 1.', en: 'Prove: if a² = a, then a = 0 or a = 1.' },
    givens: ['a² = a'], goal: 'a = 0 ∨ a = 1',
    uses: THMS,
    hint: { he: 'חשבו את a·(a − 1).', en: 'Compute a·(a − 1).' },
    model: [
      ['a·a = a', 'given', []],
      ['a·(a - 1) = 0', 'calc', [1]],
      ['a = 0 ∨ a - 1 = 0', 'noZeroDiv', [2]],
      ['a = 0 ∨ a = 1', 'calc', [3]],
    ],
  },
  {
    id: 'cube', level: 3, sheet: 'ex1', part: '2ג', source: { he: 'תרגיל 1, שאלה 2ג', en: 'Sheet 1, question 2ג' },
    title: { he: 'אם a³ = a', en: 'If a³ = a' },
    text: { he: 'הוכיחו: אם a³ = a, אז a = 0 או a = 1 או a = −1. (כאן a³ := a·a².)',
      en: 'Prove: if a³ = a, then a = 0 or a = 1 or a = −1. (Here a³ := a·a².)' },
    givens: ['a³ = a'], goal: 'a = 0 ∨ a = 1 ∨ a = -1',
    uses: THMS,
    hint: { he: 'חשבו ש-a(a − 1)(a + 1) = 0, ופרקו פעמיים לפי "אין מחלקי אפס".',
      en: 'Compute that a(a − 1)(a + 1) = 0, and split twice by "no zero divisors".' },
    model: [
      ['a³ = a', 'given', []],
      ['a(a - 1)(a + 1) = 0', 'calc', [1]],
      ['a(a - 1) = 0 ∨ a + 1 = 0', 'noZeroDiv', [2]],
      ['a = 0 ∨ a - 1 = 0 ∨ a + 1 = 0', 'noZeroDiv', [3]],
      ['a = 0 ∨ a = 1 ∨ a = -1', 'calc', [4]],
    ],
  },
  {
    id: 'sq-eq', level: 3, source: { he: 'שאלה נוספת', en: 'Extra question' },
    title: { he: 'אם a² = b²', en: 'If a² = b²' },
    text: { he: 'הוכיחו: אם a² = b², אז a = b או a = −b.', en: 'Prove: if a² = b², then a = b or a = −b.' },
    givens: ['a² = b²'], goal: 'a = b ∨ a = -b',
    uses: THMS,
    hint: { he: 'הפרש ריבועים.', en: 'Difference of squares.' },
    model: [
      ['a·a = b·b', 'given', []],
      ['(a - b)·(a + b) = 0', 'calc', [1]],
      ['a - b = 0 ∨ a + b = 0', 'noZeroDiv', [2]],
      ['a = b ∨ a = -b', 'calc', [3]],
    ],
  },
  {
    id: 'six-a', level: 3, sheet: 'quiz1', part: '3א', source: { he: 'בוחן 1, שאלה 3א', en: 'Quiz 1, question 3א' },
    title: { he: '6a = 0 בשדה', en: '6a = 0 in a field' },
    text: { he: 'הוכיחו: אם a + a + a + a + a + a = 0, אז a + a = 0 או a + a + a = 0.',
      en: 'Prove: if a + a + a + a + a + a = 0, then a + a = 0 or a + a + a = 0.' },
    givens: ['a + a + a + a + a + a = 0'], goal: 'a + a = 0 ∨ a + a + a = 0',
    uses: THMS,
    hint: { he: 'כתבו את הסכום כמכפלה (a + a)·(1 + 1 + 1).', en: 'Write the sum as the product (a + a)·(1 + 1 + 1).' },
    model: [
      ['a + a + a + a + a + a = 0', 'given', []],
      ['(a + a)·(1 + 1 + 1) = 0', 'calc', [1]],
      ['a + a = 0 ∨ 1 + 1 + 1 = 0', 'noZeroDiv', [2]],
      ['a + a = 0 ∨ a + a + a = 0', 'calc', [3]],
    ],
  },
  {
    id: 'neg-self', level: 3, source: { he: 'שאלה נוספת', en: 'Extra question' },
    title: { he: 'אם a = −a', en: 'If a = −a' },
    text: { he: 'יהי F שדה שבו 2 ≠ 0. הוכיחו: אם a = −a, אז a = 0. (בשדה ℤ₂ זה לא נכון: שם 1 = −1.)',
      en: 'Let F be a field with 2 ≠ 0. Prove: if a = −a, then a = 0. (In ℤ₂ this fails: there 1 = −1.)' },
    givens: ['2 ≠ 0', 'a = -a'], goal: 'a = 0',
    uses: THMS,
    hint: { he: 'חשבו ש-2a = 0, ואז סלקו את המקרה 2 = 0.', en: 'Compute that 2a = 0, then rule out the case 2 = 0.' },
    model: [
      ['2 ≠ 0', 'given', []],
      ['a = -a', 'given', []],
      ['2a = 0', 'calc', [2]],
      ['2 = 0 ∨ a = 0', 'noZeroDiv', [3]],
      ['a = 0', 'elim', [4, 1]],
    ],
  },
];

// The reasons allowed in a question: logic, the axioms, the tools of its level, and the claims
// it lists in `uses` (those proved earlier).
export const QUESTIONS = RAW.map((q) => ({
  ...q,
  level: q.level || 1,
  allowed: [...BASIC, ...LEVELS[q.level || 1].tools, ...(q.uses || [])],
}));
