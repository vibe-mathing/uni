// The questions of the proof game, by lesson. Lesson 1: proofs from the field axioms (with
// exercise sheet 1 and quiz 1). Lesson 2: the characteristic, and the fields ℤₚ.
// Each question lists its givens, its goal, the reasons it allows (logic + axioms + the claims
// proved so far), a hint, and a model solution in the same claim | reason form the student uses.
// The model solutions are checked by tests/game.mjs and compiled in Lean.
//
// A question set in ℤₙ has `zmod: n`: its numerals are calculated mod n, and it allows the
// reason "calculation in ℤₙ". For n prime ℤₙ is a field; with `assume: true` the question
// assumes the field axioms for ℤₙ and asks for a contradiction (⊥), which shows ℤₙ is no field.

const LOGIC = ['given', 'fieldMember', 'trans', 'symm', 'subst', 'addBoth', 'mulBoth', 'elim'];
const AXIOMS = ['ax1', 'ax2', 'ax3', 'ax4', 'ax5', 'ax6', 'ax7', 'ax8', 'ax9'];
const BASIC = [...LOGIC, ...AXIOMS];
const THMS = ['cancelAdd', 'zeroAdd', 'mulOne', 'addMul', 'mulZero', 'negDef', 'negNeg', 'signs',
  'cancelMul', 'invDef', 'noZeroDiv', 'subZero',
  'moveTerm', 'addEqs', 'mulEqs', 'moveFactor', 'negAdd', 'diffSq'];
// The claims a lesson-1 question at level 2 may use once cancellation for multiplication is proved;
// the transition rules (העברת אגפים, …) join one by one, each after the question that proves it.
const EARLY = ['cancelAdd', 'zeroAdd', 'mulOne', 'addMul', 'mulZero', 'negDef', 'negNeg', 'signs', 'cancelMul'];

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
export const ctxOf = (q) => (q.zmod ? 'zmod' : LEVELS[q.level || 1].ctx);
/** The lessons, for the list of questions. */
export const LESSONS = {
  1: { he: 'שיעור 1 · שדות', en: 'Lesson 1 · Fields' },
  2: { he: 'שיעור 2 · ℤₙ והמציין של שדה', en: 'Lesson 2 · ℤₙ and the characteristic' },
};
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
    singleOccurrence: q.singleOccurrence === true,
    free: helps && ease.tidy,
    mod: q.zmod || 0,
    assume: Boolean(q.assume),
  };
};
const ZN = ['evalZn', 'contra'];

const RAW = [
  {
    id: 'cancel-add', sheet: 'ex1', part: '1א', source: { he: 'תרגיל 1, שאלה 1א', en: 'Sheet 1, question 1א' },
    practiceConcept: 'FieldAxioms.exists_neg',
    singleOccurrence: true,
    title: { he: 'חוק הצמצום לחיבור', en: 'Cancellation for addition' },
    text: { he: 'יהי F שדה ויהיו a, b, c ∈ F. הוכיחו: אם a + b = a + c, אז b = c. מותר להשתמש רק באקסיומות השדה.',
      en: 'Let F be a field and a, b, c ∈ F. Prove: if a + b = a + c, then b = c. Use only the field axioms.' },
    givens: ['a + b = a + c'], goal: 'b = c',
    uses: [],
    proofGuide: {
      instruction:{he:'התחילו מהנתונים וסיימו בטענה שצריך להוכיח.', en:'Start from the givens and finish with the claim you need to prove.'},
      example:{
        he:'דוגמה להוכחה שגויה במספרים הממשיים. מתחילים בטענה שרוצים להוכיח, 4 = 6. מחסרים 5 משני האגפים ומקבלים −1 = 1. מעלים את שני האגפים בריבוע ומקבלים 1 = 1. השוויון האחרון נכון, אבל אי אפשר להסיק ממנו ש־−1 = 1. לשני מספרים שונים יכולים להיות ריבועים שווים. לכן לא הוכחנו ש־4 = 6.',
        en:'An invalid proof over the real numbers starts with the claim we want to prove, 4 = 6. Subtract 5 from both sides to get −1 = 1. Square both sides to get 1 = 1. This last equality is true, but it cannot tell us that −1 = 1. Two different numbers can have equal squares. So we have not proved that 4 = 6.',
      },
    },
    note: { he: 'שימו לב, בתרגיל הזה צריך להיצמד לאקסיומות בדיוק כפי שנוסחו. בכל שורה מחליפים מופע אחד בלבד של ביטוי, גם כשהוא מופיע בשני האגפים. גם הוכחה של טענה קצרה יכולה לקחת זמן! בפתרון לדוגמה יש עשר שורות, כולל שורת הנתון.',
      en: 'Use the axioms exactly as stated. Replace one occurrence of an expression per row, even when it appears on both sides. Even a short claim can take time to prove! The worked proof takes ten rows, including the given.' },
    unlocks: 'cancelAdd',
    model: [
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
    ],
    alternative: {
      title:{he:'דרך נוספת · הוספת הנגדי משמאל',en:'Another proof · Add the inverse on the left'},
      note:{he:'אחרי הקיבוץ מתקבל (−a)+a, ואחרי ביטול זוג הנגדיים מתקבל 0+b. האקסיומות בקורס נותנות a+(−a)=0 ו־b+0=b, ולכן נשתמש בחילוף במקום המתאים בכל אגף. בדרך הזאת יש 12 שורות כולל הנתון.',
        en:'Regrouping yields (−a)+a, and cancelling the inverse pair leaves 0+b. The course axioms give a+(−a)=0 and b+0=b, so we commute terms where needed on each side. This route takes 12 rows including the given.'},
      rows:[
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
      ],
    },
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
    practiceConcept: 'FieldAxioms.exists_neg',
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
    practiceConcept: 'FieldAxioms.exists_inv',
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
    unlocks: 'negAdd',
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
    unlocks: 'diffSq',
    model: [
      ['(a - b)·(a + b) = a·a + a·b + (-b)·a + (-b)·b', 'addMul,ax9,ax9', []],
      ['(a - b)·(a + b) = a·a + a·b - b·a - b·b', 'signs,signs', [1]],
      ['(a - b)·(a + b) = a·a - b·b', 'ax4', [2]],
    ],
  },

  // ---------- transition rules: each is proved here once, then it is a reason ----------
  {
    id: 'move-term', level: 2, source: { he: 'כלל מעבר', en: 'A transition rule' },
    title: { he: 'העברת אגפים', en: 'Moving a term across' },
    text: { he: 'הוכיחו: אם a + b = c, אז a = c − b. (מחובר עובר לצד השני של השוויון בסימן הפוך.)',
      en: 'Prove: if a + b = c, then a = c − b. (A term moves to the other side of the equation with the opposite sign.)' },
    givens: ['a + b = c'], goal: 'a = c - b',
    uses: [...EARLY, 'negAdd', 'diffSq'],
    hint: { he: 'הוסיפו ‎−b‏ לשני האגפים, מצד ימין, ואז קיום נגדי (4). בפרט, כש-a = 0: אם b = c, אז c − b = 0, כלומר "הכול לצד אחד".',
      en: 'Add −b to both sides, on the right, then the additive inverse (4). In particular, with a = 0: if b = c, then c − b = 0, "everything on one side".' },
    unlocks: 'moveTerm',
    model: [
      ['a + b = c', 'given', []],
      ['(a + b) + (-b) = c + (-b)', 'addBoth', [1]],
      ['a = c - b', 'ax4', [2]],
    ],
  },
  {
    id: 'sub-zero', level: 2, source: { he: 'תרגיל 1, שאלה 2א (הצעד האחרון)', en: 'Sheet 1, question 2א (the last step)' },
    title: { he: 'הפרש אפס', en: 'Zero difference' },
    text: { he: 'הוכיחו: אם a − b = 0, אז a = b.', en: 'Prove: if a − b = 0, then a = b.' },
    givens: ['a - b = 0'], goal: 'a = b',
    uses: [...EARLY, 'negAdd', 'diffSq', 'moveTerm'],
    hint: { he: 'הוסיפו b לשני האגפים, מצד ימין.', en: 'Add b to both sides, on the right.' },
    unlocks: 'subZero',
    model: [
      ['a - b = 0', 'given', []],
      ['(a - b) + b = 0 + b', 'addBoth', [1]],
      ['a = b', 'ax4', [2]],
    ],
  },
  {
    id: 'add-eqs', level: 2, source: { he: 'כלל מעבר', en: 'A transition rule' },
    title: { he: 'חיבור שוויונות', en: 'Adding two equations' },
    text: { he: 'הוכיחו: אם a = b ו-c = d, אז a + c = b + d. (מחברים שני שוויונות אגף לאגף.)',
      en: 'Prove: if a = b and c = d, then a + c = b + d. (Add two equations side to side.)' },
    givens: ['a = b', 'c = d'], goal: 'a + c = b + d',
    uses: [...EARLY, 'negAdd', 'diffSq', 'moveTerm', 'subZero'],
    hint: { he: 'הוסיפו c לשני האגפים של השוויון הראשון, הוסיפו b לשני האגפים של השני, וחברו את השתיים בטרנזיטיביות.',
      en: 'Add c to both sides of the first equation, add b to both sides of the second, and join the two by transitivity.' },
    unlocks: 'addEqs',
    model: [
      ['a = b', 'given', []],
      ['c = d', 'given', []],
      ['a + c = b + c', 'addBoth', [1]],
      ['b + c = b + d', 'addBoth', [2]],
      ['a + c = b + d', 'trans', [3, 4]],
    ],
  },
  {
    id: 'mul-eqs', level: 2, source: { he: 'כלל מעבר', en: 'A transition rule' },
    title: { he: 'כפל שוויונות', en: 'Multiplying two equations' },
    text: { he: 'הוכיחו: אם a = b ו-c = d, אז a·c = b·d. (כופלים שני שוויונות אגף באגף.)',
      en: 'Prove: if a = b and c = d, then a·c = b·d. (Multiply two equations side by side.)' },
    givens: ['a = b', 'c = d'], goal: 'a·c = b·d',
    uses: [...EARLY, 'negAdd', 'diffSq', 'moveTerm', 'subZero', 'addEqs'],
    hint: { he: 'כפלו את שני האגפים של השוויון הראשון ב-c, ואת שני האגפים של השני ב-b, וחברו בטרנזיטיביות.',
      en: 'Multiply both sides of the first equation by c and both sides of the second by b, and join them by transitivity.' },
    unlocks: 'mulEqs',
    model: [
      ['a = b', 'given', []],
      ['c = d', 'given', []],
      ['a·c = b·c', 'mulBoth', [1]],
      ['b·c = b·d', 'mulBoth', [2]],
      ['a·c = b·d', 'trans', [3, 4]],
    ],
  },
  {
    id: 'move-factor', level: 2, source: { he: 'כלל מעבר', en: 'A transition rule' },
    title: { he: 'העברת גורם', en: 'Moving a factor across' },
    text: { he: 'יהי a ≠ 0. הוכיחו: אם a·b = c, אז b = a⁻¹·c. (מחלקים את שני האגפים ב-a.)',
      en: 'Let a ≠ 0. Prove: if a·b = c, then b = a⁻¹·c. (Divide both sides by a.)' },
    givens: ['a ≠ 0', 'a·b = c'], goal: 'b = a⁻¹·c',
    uses: [...EARLY, 'negAdd', 'diffSq', 'moveTerm', 'subZero', 'addEqs', 'mulEqs'],
    hint: { he: 'כפלו את שני האגפים ב-a⁻¹ משמאל, ואז קיום הפכי (8).', en: 'Multiply both sides by a⁻¹ on the left, then the inverse axiom (8).' },
    unlocks: 'moveFactor',
    model: [
      ['a ≠ 0', 'given', []],
      ['a·b = c', 'given', []],
      ['a⁻¹·(a·b) = a⁻¹·c', 'mulBoth', [2]],
      ['b = a⁻¹·c', 'ax8', [3, 1]],
    ],
  },
  {
    id: 'linear', level: 3, sheet: 'ex1', part: '1ה', source: { he: 'תרגיל 1, שאלה 1ה', en: 'Sheet 1, question 1ה' },
    title: { he: 'יחידות הפתרון למשוואה ממעלה ראשונה', en: 'Uniqueness of the solution to a linear equation' },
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
    id: 'linear-exists', level: 3, sheet: 'ex1', part: '1ה', source: { he: 'תרגיל 1, שאלה 1ה (קיום)', en: 'Sheet 1, question 1ה (existence)' },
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
    hint: { he: 'חשבו ש-a·(a − 1)·(a + 1) = 0, ופרקו פעמיים לפי "אין מחלקי אפס".',
      en: 'Compute that a·(a − 1)·(a + 1) = 0, and split twice by "no zero divisors".' },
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
    title: { he: '6·a = 0 בשדה', en: '6·a = 0 in a field' },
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
    hint: { he: 'חשבו ש-2·a = 0, ואז סלקו את המקרה 2 = 0.', en: 'Compute that 2·a = 0, then rule out the case 2 = 0.' },
    model: [
      ['2 ≠ 0', 'given', []],
      ['a = -a', 'given', []],
      ['2a = 0', 'calc', [2]],
      ['2 = 0 ∨ a = 0', 'noZeroDiv', [3]],
      ['a = 0', 'elim', [4, 1]],
    ],
  },

  // ---------- lesson 2: the characteristic, in any field ----------
  {
    id: 'char2-double', lesson: 2, level: 2, source: { he: 'שיעור 2, המציין', en: 'Lesson 2, the characteristic' },
    title: { he: 'מציין 2: ‏a + a = 0', en: 'Characteristic 2: a + a = 0' },
    text: { he: 'יהי F שדה שבו 1 + 1 = 0 (כלומר char(F) = 2). הוכיחו: a + a = 0 לכל a ∈ F.',
      en: 'Let F be a field with 1 + 1 = 0 (that is, char(F) = 2). Prove: a + a = 0 for every a ∈ F.' },
    givens: ['1 + 1 = 0'], goal: 'a + a = 0',
    uses: THMS,
    hint: { he: 'כתבו a + a = (1 + 1)·a (פילוג מימין), הציבו את הנתון, ואז כפל באפס.',
      en: 'Write a + a = (1 + 1)·a (distributivity from the right), substitute the given, then multiplying by zero.' },
    model: [
      ['1 + 1 = 0', 'given', []],
      ['a + a = (1 + 1)·a', 'addMul', []],
      ['a + a = 0·a', 'subst', [1, 2]],
      ['a + a = 0', 'mulZero', [3]],
    ],
  },
  {
    id: 'char2-neg', lesson: 2, level: 2, source: { he: 'שיעור 2, המציין', en: 'Lesson 2, the characteristic' },
    title: { he: 'מציין 2: ‏−a = a', en: 'Characteristic 2: −a = a' },
    text: { he: 'יהי F שדה שבו 1 + 1 = 0. הוכיחו: ‎−a = a לכל a ∈ F. (למשל ב-ℤ₂: ‎−1 = 1.)',
      en: 'Let F be a field with 1 + 1 = 0. Prove: −a = a for every a ∈ F. (In ℤ₂, for example, −1 = 1.)' },
    givens: ['1 + 1 = 0'], goal: '-a = a',
    uses: THMS,
    hint: { he: 'הראו קודם ש-a + a = 0, והשתמשו בהגדרת הנגדי.', en: 'First show that a + a = 0, then use the definition of the negative.' },
    model: [
      ['1 + 1 = 0', 'given', []],
      ['a + a = (1 + 1)·a', 'addMul', []],
      ['a + a = 0·a', 'subst', [1, 2]],
      ['a + a = 0', 'mulZero', [3]],
      ['a = -a', 'negDef', [4]],
    ],
  },
  {
    id: 'char2-square', lesson: 2, level: 3, source: { he: 'שיעור 2, המציין', en: 'Lesson 2, the characteristic' },
    title: { he: 'מציין 2: ‏(a + b)² = a² + b²', en: 'Characteristic 2: (a + b)² = a² + b²' },
    text: { he: 'יהי F שדה שבו 1 + 1 = 0. הוכיחו: ‎(a + b)² = a² + b².', en: 'Let F be a field with 1 + 1 = 0. Prove: (a + b)² = a² + b².' },
    givens: ['1 + 1 = 0'], goal: '(a + b)² = a² + b²',
    uses: THMS,
    hint: { he: 'בחשבון: (a + b)² = a² + 2·a·b + b², והנתון אומר ש-2 = 0.', en: 'By computation: (a + b)² = a² + 2·a·b + b², and the given says 2 = 0.' },
    model: [
      ['1 + 1 = 0', 'given', []],
      ['(a + b)² = a² + b²', 'calc', [1]],
    ],
  },
  {
    id: 'char3-cube', lesson: 2, level: 3, source: { he: 'שיעור 2, המציין', en: 'Lesson 2, the characteristic' },
    title: { he: 'מציין 3: ‏(a + b)³ = a³ + b³', en: 'Characteristic 3: (a + b)³ = a³ + b³' },
    text: { he: 'יהי F שדה שבו 1 + 1 + 1 = 0. הוכיחו: ‎(a + b)³ = a³ + b³.', en: 'Let F be a field with 1 + 1 + 1 = 0. Prove: (a + b)³ = a³ + b³.' },
    givens: ['1 + 1 + 1 = 0'], goal: '(a + b)³ = a³ + b³',
    uses: THMS,
    hint: { he: 'בחשבון: (a + b)³ = a³ + 3·a²b + 3·a·b² + b³, והנתון אומר ש-3 = 0.', en: 'By computation: (a + b)³ = a³ + 3·a²b + 3·a·b² + b³, and the given says 3 = 0.' },
    model: [
      ['1 + 1 + 1 = 0', 'given', []],
      ['(a + b)³ = a³ + b³', 'calc', [1]],
    ],
  },
  {
    id: 'char-prime-6', lesson: 2, level: 2, source: { he: 'שיעור 2, משפט: המציין ראשוני', en: 'Lesson 2, theorem: the characteristic is prime' },
    practiceConcept: 'fieldChar_prime',
    title: { he: 'המציין ראשוני: המקרה 6 = 2·3', en: 'The characteristic is prime: the case 6 = 2·3' },
    text: { he: 'יהי F שדה שבו 1 + 1 + 1 + 1 + 1 + 1 = 0. הוכיחו: 1 + 1 = 0 או 1 + 1 + 1 = 0. (זה הצעד המרכזי בהוכחה שהמציין של שדה הוא ראשוני.)',
      en: 'Let F be a field with 1 + 1 + 1 + 1 + 1 + 1 = 0. Prove: 1 + 1 = 0 or 1 + 1 + 1 = 0. (This is the key step in the proof that the characteristic of a field is prime.)' },
    givens: ['1 + 1 + 1 + 1 + 1 + 1 = 0'], goal: '1 + 1 = 0 ∨ 1 + 1 + 1 = 0',
    uses: THMS,
    hint: { he: 'הראו ש-(1 + 1)·(1 + 1 + 1) = 1 + 1 + 1 + 1 + 1 + 1 (חוק הפילוג), ואז אין מחלקי אפס.',
      en: 'Show that (1 + 1)·(1 + 1 + 1) = 1 + 1 + 1 + 1 + 1 + 1 (distributivity), then no zero divisors.' },
    model: [
      ['1 + 1 + 1 + 1 + 1 + 1 = 0', 'given', []],
      ['(1 + 1)·(1 + 1 + 1) = 1 + 1 + 1 + 1 + 1 + 1', 'ax9', []],
      ['(1 + 1)·(1 + 1 + 1) = 0', 'trans', [2, 1]],
      ['1 + 1 = 0 ∨ 1 + 1 + 1 = 0', 'noZeroDiv', [3]],
    ],
  },

  // ---------- lesson 2: in ℤₙ ----------
  {
    id: 'z5-neg-two', lesson: 2, level: 2, zmod: 5, source: { he: 'שיעור 2, דוגמה', en: 'Lesson 2, example' },
    practiceConcept: 'zn5_neg_two',
    title: { he: 'ב-ℤ₅: ‏−2 = 3', en: 'In ℤ₅: −2 = 3' },
    text: { he: 'ב-ℤ₅ (שדה, כי 5 ראשוני) הוכיחו: ‎−2 = 3. היעזרו בטבלת החיבור של ℤ₅ ובהגדרת הנגדי.',
      en: 'In ℤ₅ (a field, since 5 is prime) prove: −2 = 3. Use the addition table of ℤ₅ and the definition of the negative.' },
    givens: [], goal: '-2 = 3',
    uses: [...THMS, ...ZN],
    hint: { he: 'חשבו את 2 + 3 ב-ℤ₅.', en: 'Calculate 2 + 3 in ℤ₅.' },
    model: [
      ['2 + 3 = 0', 'evalZn', []],
      ['3 = -2', 'negDef', [1]],
    ],
  },
  {
    id: 'z5-inv-two', lesson: 2, level: 2, zmod: 5, source: { he: 'שיעור 2, דוגמה', en: 'Lesson 2, example' },
    title: { he: 'ב-ℤ₅: ‏2⁻¹ = 3', en: 'In ℤ₅: 2⁻¹ = 3' },
    text: { he: 'ב-ℤ₅ הוכיחו: ‎2⁻¹ = 3.', en: 'In ℤ₅ prove: 2⁻¹ = 3.' },
    givens: [], goal: '2^-1 = 3',
    uses: [...THMS, ...ZN],
    hint: { he: 'חשבו את 2·3 ב-ℤ₅. להגדרת ההפכי צריך גם את 2 ≠ 0.', en: 'Calculate 2·3 in ℤ₅. The definition of the inverse also needs 2 ≠ 0.' },
    model: [
      ['2 ≠ 0', 'evalZn', []],
      ['2·3 = 1', 'evalZn', []],
      ['3 = 2⁻¹', 'invDef', [1, 2]],
    ],
  },
  {
    id: 'z7-linear', lesson: 2, level: 2, zmod: 7, source: { he: 'שיעור 2, ℤₚ שדה', en: 'Lesson 2, ℤₚ is a field' },
    title: { he: 'ב-ℤ₇: פותרים 3·x + 4 = 0', en: 'In ℤ₇: solving 3·x + 4 = 0' },
    text: { he: 'ב-ℤ₇ הוכיחו: אם 3·x + 4 = 0, אז x = 1.', en: 'In ℤ₇ prove: if 3·x + 4 = 0, then x = 1.' },
    givens: ['3x + 4 = 0'], goal: 'x = 1',
    uses: [...THMS, ...ZN],
    hint: { he: 'ב-ℤ₇: 3·5 = 1, כלומר 5 הוא ההפכי של 3. כפלו את שני האגפים ב-5.',
      en: 'In ℤ₇: 3·5 = 1, so 5 is the inverse of 3. Multiply both sides by 5.' },
    model: [
      ['3x + 4 = 0', 'given', []],
      ['5·(3x + 4) = 5·0', 'mulBoth', [1]],
      ['x + 6 = 0', 'ax9', [2]],
      ['x + 6 + 1 = 0 + 1', 'addBoth', [3]],
    ],
  },
  {
    id: 'z12-not-field', lesson: 2, level: 2, zmod: 12, assume: true, source: { he: 'שיעור 2, דוגמה: ℤ₁₂', en: 'Lesson 2, example: ℤ₁₂' },
    practiceConcept: 'zn12_not_fieldAxioms',
    title: { he: 'ℤ₁₂ אינו שדה', en: 'ℤ₁₂ is not a field' },
    text: { he: 'במערכת השאריות ℤ₁₂ החיבור והכפל נעשים מודולו 12. הוכיחו בשלילה שעם הפעולות האלה ℤ₁₂ אינו שדה.',
      en: 'In ℤ₁₂, addition and multiplication are taken modulo 12. Prove by contradiction that ℤ₁₂ with these operations is not a field.' },
    givens: ['3 ≠ 0', '4 ≠ 0'], goal: '⊥',
    uses: [...THMS, ...ZN],
    hint: { he: 'ב-ℤ₁₂: 3·4 = 0. בשדה אין מחלקי אפס, אבל 3 ≠ 0 וגם 4 ≠ 0.',
      en: 'In ℤ₁₂: 3·4 = 0. A field has no zero divisors, but 3 ≠ 0 and 4 ≠ 0.' },
    model: [
      ['3·4 = 0', 'evalZn', []],
      ['3 = 0 ∨ 4 = 0', 'noZeroDiv', [1]],
      ['3 ≠ 0', 'given', []],
      ['4 = 0', 'elim', [2, 3]],
      ['4 ≠ 0', 'given', []],
      ['⊥', 'contra', [4, 5]],
    ],
  },
  {
    id: 'unique-additive-neutral', lesson: 1, level: 2,
    practiceConcept: 'FieldAxioms.add_neutral_unique',
    source: {he:'שיעור 1 · יחידות האיבר הניטרלי', en:'Lesson 1 · Uniqueness of the additive identity'},
    title: {he:'מדוע האפס יחיד?', en:'Why is the additive identity unique?'},
    text: {he:'נניח ש־0_F ו־0_F′ שניהם ניטרליים לחיבור בשדה F. מהניטרליות של 0_F′ נקבל 0_F + 0_F′ = 0_F, ומהניטרליות של 0_F נקבל 0_F′ + 0_F = 0_F′. הוכיחו כי 0_F = 0_F′.',
      en:'Suppose 0_F and 0_F′ are both additive identities in a field F. Since 0_F′ is neutral, 0_F + 0_F′ = 0_F. Since 0_F is neutral, 0_F′ + 0_F = 0_F′. Prove that 0_F = 0_F′.'},
    identityCandidates:true,
    givens:['e + f = e','f + e = f'], goal:'e = f',
    hint: {he:'השוו בין 0_F + 0_F′ לבין 0_F′ + 0_F בעזרת חוק החילוף. מה נותנת כל אחת מהנחות הניטרליות?', en:'Compare 0_F + 0_F′ and 0_F′ + 0_F using commutativity. What does each identity assumption tell you?'},
    model:[['e + f = e','given',[]], ['f + e = f','given',[]], ['e + f = f + e','ax1',[]],
      ['e + f = f','trans',[3,2]], ['e = f','trans',[1,4]]],
  },
  {
    id: 'zero-product-factor', lesson:1, level:2,
    practiceConcept:'FieldAxioms.mul_eq_zero_iff',
    source:{he:'שיעור 1 · בשדה אין מחלקי אפס',en:'Lesson 1 · No zero divisors'},
    title:{he:'איזה גורם חייב להתאפס?',en:'Which factor must vanish?'},
    text:{he:'יהיו a ו־b איברים בשדה F. נתון a·b = 0 וכן b ≠ 0. הוכיחו ש־a = 0.',
      en:'Let a and b belong to a field F. Given a·b = 0 and b ≠ 0, prove that a = 0.'},
    givens:['a*b = 0','b ≠ 0'], goal:'a = 0', uses:['noZeroDiv'],
    hint:{he:'כתבו את שתי האפשרויות שמתקבלות מהמשפט על מחלקי אפס.',en:'Write the two possibilities given by the zero-product theorem.'},
    model:[['a*b = 0','given',[]], ['a = 0 ∨ b = 0','noZeroDiv',[1]], ['b ≠ 0','given',[]], ['a = 0','elim',[2,3]]],
  },
  {
    id: 'zero-right-factor', lesson: 1, level: 2,
    source: {he:'שיעור 1 · תרגיל 1.14', en:'Lesson 1 · Exercise 1.14'},
    title: {he:'השלימו את המקרה b = 0', en:'Complete the case b = 0'},
    text: {he:'יהיו a,b בשדה ויהי b = 0. מהמקרה הקודם מותר להשתמש ב־0·a = 0. בנו הוכחה ש־a·b = 0.',
      en:'Let a,b belong to a field and assume b = 0. The previous case supplies 0·a = 0. Construct a proof of a·b = 0.'},
    givens:['b = 0','0·a = 0'], goal:'a·b = 0', uses:['cancelAdd'],
    hint:{he:'הציבו את הערך של b והחליפו את סדר הגורמים כדי להשתמש במכפלה שכבר חושבה.',
      en:'Substitute for b, then swap the factors to use the product you already know.'},
    model:[['b = 0','given',[]], ['0·a = 0','given',[]], ['a·b = a·0','mulBoth',[1]],
      ['a·0 = 0·a','ax5',[]], ['a·b = 0','trans',[3,4,2]]],
  },
  {
    id: 'zero-product-inverse', lesson: 1, level: 2,
    practiceConcept: 'FieldAxioms.eq_zero_or_eq_zero_of_mul_eq_zero',
    source: {he:'שיעור 1 · הוכחת המשפט על מחלקי אפס',en:'Lesson 1 · Proof of the zero-product theorem'},
    title: {he:'הוכיחו את הכיוון ההפוך באמצעות ההפכי',en:'Prove the converse using an inverse'},
    text: {he:'נתון a·b = 0 בשדה F וידוע a ≠ 0. הוכיחו b = 0 מתוך האקסיומות ומהמקרה שכבר הוכח על כפל באפס.',
      en:'In a field F assume a·b = 0 and a ≠ 0. Prove b = 0 using the axioms and the previously proved zero-factor case.'},
    givens:['a·b = 0','a ≠ 0'], goal:'b = 0', uses:['mulZero'],
    hint:{he:'כפלו בהפכי של a. היכן תשתמשו בכך ש־a שונה מאפס?',en:'Multiply by the inverse of a. Where do you need the nonzero hypothesis?'},
    model:[['a·b = 0','given',[]], ['a ≠ 0','given',[]], ['a⁻¹·(a·b) = a⁻¹·0','mulBoth',[1]],
      ['b = a⁻¹·0','ax8',[3,2]], ['a⁻¹·0 = 0','mulZero',[]], ['b = 0','trans',[4,5]]],
  },
  {
    id: 'right-zero', lesson: 1, level: 2,
    source: {he:'שיעור 1 · תרגיל 2', en:'Lesson 1 · Exercise 2'},
    title: {he:'כפל באפס מימין', en:'Multiplication by zero on the right'},
    text: {he:'יהי a איבר בשדה. הוכיחו כי a·0 = 0 בעזרת פילוג וצמצום בחיבור.',
      en:'Let a belong to a field. Prove a·0 = 0 using distributivity and additive cancellation.'},
    givens: [], goal:'a·0 = 0', uses:['cancelAdd'],
    hint: {he:'פתחו את a·(0 + 0) בעזרת פילוג.', en:'Expand a·(0 + 0) using distributivity.'},
    model:[['a·0 + a·0 = a·0 + 0','ax9',[]], ['a·0 = 0','cancelAdd',[1]]],
  },
  {
    id: 'ex2-5d', sheet: 'ex2', part: '5ד', lesson: 2, level: 2, zmod: 7,
    source: { he: 'תרגיל 2 · שאלה 5ד', en: 'Sheet 2 · Question 5d' },
    title: { he: 'פתרון המשוואה 4·x + 3 = 2 בשדה ℤ₇', en: 'Solving 4·x + 3 = 2 over ℤ₇' },
    text: { he: 'יהי x איבר בשדה ℤ₇ המקיים 4·x + 3 = 2. הוכיחו כי x = 5.',
      en: 'Let x in the field ℤ₇ satisfy 4·x + 3 = 2. Prove that x = 5.' },
    givens: ['4x + 3 = 2'], goal: 'x = 5', uses: [...THMS, ...ZN],
    hint: { he: 'מצאו סקלר שכאשר כופלים בו את 4 מתקבל 1 מודולו 7.', en: 'Find a scalar that multiplies 4 to 1 modulo 7.' },
    model: [
      ['4x + 3 = 2', 'given', []],
      ['2·(4x + 3) = 2·2', 'mulBoth', [1]],
      ['x + 6 = 4', 'ax9', [2]],
      ['x + 6 + 1 = 4 + 1', 'addBoth', [3]],
    ],
  },
];

// The reasons allowed in a question: logic, the axioms, the tools of its level, and the claims
// it lists in `uses` (those proved earlier).
export const QUESTIONS = RAW.map((q) => ({
  ...q,
  level: q.level || 1,
  lesson: q.lesson || 1,
  allowed: [...BASIC, ...LEVELS[q.level || 1].tools, ...(q.uses || [])],
}));

// Lesson items name their Lean declarations in backticks, independently of the UI language.
export function practiceForItem(lesson, item) {
  return QUESTIONS.filter((q) => q.lesson === lesson && q.practiceConcept
    && item.lean.includes('`' + q.practiceConcept + '`'));
}
