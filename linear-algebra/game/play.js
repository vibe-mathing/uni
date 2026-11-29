// The play screen: a claim | reason table that is checked row by row as the student types.
import { parseClaim, show, ParseError } from './expr.js';
import { REASON, checkStep, closesGoal, exportLean } from './rules.js';
import { notationIssue, citationIssue, checkerIssue, feedbackMarkup } from './step-feedback.js';
import { findTypingReason } from './enter-reason.js';
import { checkFieldMember, missingInverseCondition } from './inverse-conditions.js';
import { collectHelp } from './multi.js';
import { bindReasonSearch, reasonDialog, reasonSearchButton, reasonStatus } from './reason-search.js';
import { blankRow, citationTokens, insertIntermediateRows, deleteRow, undoDeletion, savedRows } from './proof-rows.js';
import { store, rowsKey, solvedKey, modelLoadedKey, proofProgress } from './proof-progress.js';
import { MATRIX_PROOFS } from './matrix-proofs.js';
import { QUESTIONS, LEVELS, modeOf, EASE_ON } from './questions.js';
import { L, esc, md, lang, mathText } from '../../assets/js/shell.js';

const T = {
  play: { he: 'תרגול באלגברה לינארית', en: 'Linear algebra practice' },
  course: { he: 'אלגברה לינארית 1', en: 'Linear Algebra 1' },
  lede: {
    he: 'בחרו שאלה מתוך השיעורים ודפי התרגילים. אפשר לבנות הוכחה בטבלת טענה ונימוק, לדרג מטריצה בפעולות שורה או לפתור תרגיל חישוב.',
    en: 'Choose a question from the lessons and exercise sheets. Build a proof one claim and reason at a time, reduce a matrix using row operations, or work through a calculation.',
  },
  levelText: {
    1: { he: 'הוכחה מלאה: כל שורה היא צעד אחד, אקסיומה אחת או טענה אחת שמופעלת פעם אחת.', en: 'A full proof: each row is one step, one axiom or claim applied once.' },
    2: { he: 'בשורה אחת אפשר לבחור עד 3 חוקים (אקסיומות וזהויות שהוכחו). כל חוק שנבחר מופעל פעם אחת בדיוק; כדי להפעיל חוק פעמיים בוחרים אותו פעמיים. סדר, סוגריים, 0 בסכום ו-1 במכפלה חופשיים ולא נספרים (אקסיומות 1, 2, 3, 5, 6, 7). כללי היסק וטענות עם תנאים (צמצום, הגדרת הנגדי, אין מחלקי אפס) עומדים לבד בשורה.',
      en: 'A row may list up to 3 laws (axioms and proved identities). Each law listed is applied exactly once; to apply a law twice, list it twice. Order, brackets, 0 in sums and 1 in products are free and not counted (axioms 1, 2, 3, 5, 6, 7). Inference rules and claims with conditions (cancellation, definition of the negative, no zero divisors) stand alone in their row.' },
    3: { he: 'כמו בשלב 2, ונוסף הכלי "חשבון": פתיחת סוגריים, כינוס איברים ושימוש בשורות קודמות בשורה אחת. מותר לכתוב מספרים 2, 3, …',
      en: 'As at level 2, plus the tool "computation": expanding, collecting terms and using earlier rows in one row. Numbers 2, 3, … are allowed.' },
  },
  ease: { he: 'הקלות', en: 'Help' },
  autoAxiom: { he: 'חיפוש אוטומטי של נימוקים והפניות', en: 'Find reasons and cited rows automatically' },
  findingReason: { he: 'מחפש נימוק לטענה…', en: 'Looking for a reason for this claim…' },
  noReason: { he: 'לא נמצא נימוק מותר לצעד הזה. בדקו את הטענה, בחרו נימוק או הוסיפו שורת ביניים.', en: 'No allowed reason was found for this step. Check the claim, choose a reason, or add an intermediate row.' },
  enterClaim: { he: 'הקלידו טענה בשורה זו.', en: 'Enter a claim in this row.' },
  easeSeveral: { he: 'עד 3 חוקים בשורה', en: 'Up to 3 laws per row' },
  easeTidy: { he: 'סידור ופישוט אוטומטיים (סדר, סוגריים, 0 בסכום, 1 במכפלה)', en: 'Automatic order and simplification (order, brackets, 0 in sums, 1 in products)' },
  easeNote: {
    he: 'ההקלות מקצרות את ההוכחה, ובכל שורה שנעזרה בהן כתוב איך (✦). כבו אותן כדי לכתוב את ההוכחה המלאה, וראו מה הן עשו בשבילכם.',
    en: 'The help makes the proof shorter, and every row that used it says how (✦). Switch it off to write the full proof and see what it did for you.',
  },
  easeNone: { he: 'בשאלה הזאת אין הקלות: זו ההוכחה המלאה, צעד אחד בכל שורה.', en: 'No help in this question: this is the full proof, one step per row.' },
  helped: { he: 'עזרנו', en: 'Helped' },
  helpKinds: {
    autoGiven: { he: 'הטענה זוהתה כנתון של השאלה', en: 'claim matched a given of the question' },
    autoAxiom: { he: 'הנימוק הושלם לפי אקסיומות השדה', en: 'reason filled in from the field axioms' },
    enterReason: { he: 'הנימוק נמצא אוטומטית', en: 'reason found automatically' },
    several: { he: 'כמה חוקים בשורה אחת', en: 'several laws in one row' },
    order: { he: 'סדר וסוגריים (חילוף וקיבוץ: 1, 2, 5, 6)', en: 'order and brackets (commutativity and associativity: 1, 2, 5, 6)' },
    zero: { he: 'השמטת 0 בסכום (אקסיומה 3)', en: 'dropping 0 in a sum (axiom 3)' },
    one: { he: 'השמטת 1 במכפלה (אקסיומה 7)', en: 'dropping 1 in a product (axiom 7)' },
    arith: { he: 'חשבון ב-ℤₙ (טבלאות החיבור והכפל)', en: 'arithmetic in ℤₙ (the addition and multiplication tables)' },
    goal: { he: 'השורה היא מה שצריך להוכיח אחרי סידור ופישוט', en: 'the row is the goal after order and simplification' },
  },
  wouldPass: { he: 'עם ההקלות השורה הייתה מתקבלת. הן היו עוזרות כאן ב', en: 'With the help on, this row would be accepted. It would help here with ' },
  helpCount: {
    he: (k, n) => `נעזרת בהקלות ב-${k} מתוך ${n} שורות (מסומנות ✦). כבו את ההקלות למעלה כדי לכתוב את ההוכחה המלאה.`,
    en: (k, n) => `You used the help in ${k} of ${n} rows (marked ✦). Switch it off above to write the full proof.`,
  },
  noHelpUsed: { he: 'הוכחה מלאה, בלי הקלות.', en: 'A full proof, with no help.' },
  addLaw: { he: '+ חוק', en: '+ law' },
  levelShort: { he: 'שלב', en: 'Level' },
  addLawTitle: { he: 'הוספת חוק נוסף לשורה הזאת', en: 'Add another law to this row' },
  removeLaw: { he: '— הסרת החוק —', en: '— remove this law —' },
  given: { he: 'נתון', en: 'Given' },
  nothingGiven: { he: 'אין נתונים מעבר לאקסיומות.', en: 'Nothing is given beyond the axioms.' },
  assumption: { he: 'הנחה בשלילה', en: 'Assumption for contradiction' },
  assumeField: { he: (set) => `נניח ש־${set} הוא שדה.`, en: (set) => `Assume ${set} is a field.` },
  finalRow: { he: 'בשורה האחרונה', en: 'Final row' },
  contradiction: { he: 'סתירה', en: 'Contradiction' },
  citeConflict: { he: 'הפנו לשתי שורות שאחת מהן סותרת את האחרת.', en: 'Cite two rows that contradict each other.' },
  prove: { he: 'צריך להוכיח', en: 'To prove' },
  hint: { he: 'רמז', en: 'Hint' },
  claim: { he: 'טענה', en: 'Claim' },
  reason: { he: 'נימוק', en: 'Reason' },
  rows: { he: 'שורות', en: 'Rows' },
  citedRows: { he: 'על איזה שורות הסתמכת', en: 'Which rows did you use' },
  pick: { he: 'בחרו נימוק…', en: 'Choose a reason…' },
  addRow: { he: '+ שורה', en: '+ Row' },
  reset: { he: 'התחלה מחדש', en: 'Start over' },
  resetAsk: { he: 'למחוק את כל השורות בשאלה הזאת?', en: 'Delete all rows of this question?' },
  del: { he: 'מחיקת השורה', en: 'Delete the row' },
  undoDelete: { he: (n) => `ביטול מחיקת שורה ${n}`, en: (n) => `Undo deletion of row ${n}` },
  deletedCitation: {
    he: (mark) => `השורה שאליה הפנה הסימון ⁦${mark}⁩ נמחקה. החליפו את הסימון במספר של שורה קודמת, או בטלו את המחיקה.`,
    en: (mark) => `The row cited at ${mark} was deleted. Replace ${mark} with an earlier row number, or undo the deletion.`,
  },
  solved: { he: 'ההוכחה הושלמה!', en: 'Proof complete!' },
  solvedText: { he: 'כל השורות נכונות, והשורה האחרונה היא מה שצריך להוכיח.',
    en: 'Every row is right, and the last one is what you had to prove.' },
  leanProof: { he: 'ההוכחה שלך ב-Lean', en: 'Your proof in Lean' },
  leanNote: {
    he: 'כל שורה בטבלה הופכת לשורה אחת בהוכחה ב-Lean. פתרונות הדוגמה של כל השאלות כאן עברו קומפילציה ב-Lean.',
    en: 'Each row of the table becomes one line of the Lean proof. The model solutions of all questions here compile in Lean.',
  },
  model: { he: 'פתרון לדוגמה', en: 'Model solution' },
  loadModel: { he: 'טעינת הפתרון לטבלת תרגול', en: 'Load model into a practice table' },
  modelLoaded: { he: 'נטען פתרון לדוגמה', en: 'Model solution loaded' },
  modelPractice: { he: 'זו טבלת תרגול עם הפתרון לדוגמה. הטיוטה שלך שמורה בנפרד.', en: 'You’re exploring the model solution. Your own draft is saved separately.' },
  returnToDraft: { he: 'חזרה להוכחה שלי', en: 'Return to my proof' },
  modelLean: { he: 'הפתרון לדוגמה ב-Lean', en: 'Model solution in Lean' },
  helpCredit: { he: 'פתרון בעזרת רמזים והקלות מותרות מזכה בניקוד מלא.', en: 'Solving with hints and allowed simplifications earns full credit.' },
  allowed: { he: 'הנימוקים שמותר להשתמש בהם כאן', en: 'The reasons allowed here' },
  groups: { tool: { he: 'כלים', en: 'Tools' }, zn: { he: 'חשבון ב-ℤₙ', en: 'Arithmetic in ℤₙ' }, logic: { he: 'כללי היסק', en: 'Rules of inference' }, axiom: { he: 'אקסיומות השדה', en: 'Field axioms' },
    theorem: { he: 'טענות שכבר הוכחו', en: 'Claims already proved' } },
  typing: { he: 'איך כותבים', en: 'How to type' },
  keys: { he: 'סימנים', en: 'Symbols' },
  tapToInsert: { he: 'לחיצה על נתון או על מה שצריך להוכיח מכניסה אותו לשורה.', en: 'Tap a given or the goal to put it into the row.' },
  tapContradiction: { he: 'לחצו על נתון או על ״סתירה״ כדי להכניס אותם לשורה שבעריכה.', en: 'Select a given or “Contradiction” to enter it in the current row.' },
  copyNote: {
    he: 'הכפתורים מכניסים סימן לשורה שבעריכה. שורה חדשה (Enter או "+ שורה") מתחילה כהעתק של השורה הקודמת, כדי לשנות רק את מה שמשתנה.',
    en: 'The buttons put a symbol into the row being edited. A new row (Enter or "+ Row") starts as a copy of the previous one, so you change only what changes.',
  },
  enterNote: {
    he: 'כשהחיפוש האוטומטי פעיל, הקלידו טענה ולחצו Enter. אם נמצא נימוק תקף, הטענה תתווסף להוכחה ותוכלו להקליד את הטענה הבאה.',
    en: 'With automatic reasons on, type a claim and press Enter. If a valid reason is found, the claim is added to your proof and you can type the next one.',
  },
  typingText: {
    he: 'מינוס: ‎-‎ · כפל: ‎*‎ או נקודה, או בלי סימן (ab) · הפכי: ‎^-1‎ · ריבוע, חזקה שלישית: ‎^2‎, ‎^3‎ · שונה: ‎!=‎ · או: ‎או‎ או ‎or‎ · מספרים ‎2, 3‎ (בשלב 3) · שורות: מספרים מופרדים בפסיק, למשל ‎2, 5‎',
    en: 'minus: - · times: * or a dot, or nothing (ab) · inverse: ^-1 · square, cube: ^2, ^3 · not equal: != · or: or · numbers 2, 3 (at level 3) · rows: numbers separated by commas, e.g. 2, 5',
  },
  ok: { he: 'נכון', en: 'Right' },
  badCite: { he: 'מספר שורה לא תקין', en: 'Not a valid row number' },
  citeLater: { he: 'אפשר לציין רק שורות קודמות', en: 'Only earlier rows can be cited' },
  citeWrong: { he: 'שורה שצוינה עוד לא נכונה', en: 'A cited row is not right yet' },
  rowsN: { he: 'שורות', en: 'rows' },
  solvedBadge: { he: 'נפתר', en: 'Solved' },
  inProgress: { he: 'בתהליך', en: 'In progress' },
  continueProof: { he: 'המשך עבודה על הוכחה', en: 'Continue a proof' },
  open: { he: 'לשאלה', en: 'Open' },
  next: { he: 'לשאלה הבאה', en: 'Next question' },
  back: { he: 'כל השאלות', en: 'All questions' },
  unlocksNote: {
    he: (r) => `✦ אחרי שתוכיחו את זה, "${r}" הוא נימוק בשאלות הבאות: בשורה אחת, בלי להוכיח שוב.`,
    en: (r) => `✦ Once you prove this, "${r}" is a reason in the next questions: one row, no need to prove it again.`,
  },
};

const EASE_KEY = 'uni.la.ease';

export const gameForPart = (sheet, part) => QUESTIONS.find((q) => q.sheet === sheet && q.part === part);

// The two proposed identities are independent variables until the proof identifies them.
const identityNames = (text,q) => q.identityCandidates ? text.replace(/\b[ef]\b/g, name => name === 'e' ? '0_F' : '0_F′') : text;
const studentClaim = (text,q) => q.identityCandidates ? text.replace(/0_(?:F|\{F\})(['′’]?)/g, (_,prime) => prime ? 'f' : 'e') : text;
const mathSpan = (claim,q) => claim.k === 'false' ? esc(L(T.contradiction))
  : `<span class="mathx" dir="ltr">${mathText(identityNames(show(claim),q))}</span>`;
// The names of a row's reasons: 'ax9,ax3,ax3' → "Distributivity (9) + Additive identity (3) + …".
const reasonText = (rid) => rid.split(',').filter(Boolean).map((x) => (lang() === 'he' ? REASON[x].he : REASON[x].en)).join(' + ');
export function proofModel(q) {
  const main = `<ol class="model">${q.model.map(([c, r, cited]) => `<li>${mathSpan(parseClaim(c),q)} — ${esc(reasonText(r))}${cited.length ? ` (${cited.join(', ')})` : ''}</li>`).join('')}</ol>`;
  if (!q.alternative) return main;
  const {title,note,rows} = q.alternative;
  return main + `<details class="outline"><summary>${md(L(title))}</summary><p>${md(L(note))}</p>
    <div class="tutor-table-scroll"><table><thead><tr><th scope="col">#</th><th scope="col">${esc(L(T.claim))}</th>
    <th scope="col">${esc(L(T.reason))}</th><th scope="col">${esc(L(T.rows))}</th></tr></thead>
    <tbody>${rows.map(([c,r,cited],i) => `<tr><th scope="row">${i+1}</th><td>${mathSpan(parseClaim(c),q)}</td><td>${esc(reasonText(r))}</td><td>${cited.join(', ')}</td></tr>`).join('')}</tbody></table></div></details>`;
}
// A given or the goal, as a button that types it into the row being edited.
const insBtn = (claim,q) => `<button type="button" class="g-ins" data-ins="${esc(claim.k === 'false' ? L(T.contradiction) : identityNames(show(claim),q))}">${mathSpan(claim,q)}</button>`;

// The symbol bar under the table: [label, text inserted, title].
const KEYS = [
  ['או ∨', ' ∨ ', { he: 'או (אפשר גם להקליד: או, or, v)', en: 'or (you can also type: or, v)' }],
  ['≠', ' ≠ ', { he: 'שונה (אפשר גם להקליד: !=)', en: 'not equal (you can also type: !=)' }],
  ['=', ' = '],
  ['∈', ' ∈ ', { he: 'שייך לשדה (אפשר להקליד in F)', en: 'field membership (you can type in F)' }],
  ['F', 'F', { he: 'השדה F', en: 'the field F' }],
  ['/', '/', { he: 'חילוק', en: 'division' }],
  ['x⁻¹', '⁻¹', { he: 'הפכי (אפשר גם להקליד: ^-1)', en: 'inverse (you can also type: ^-1)' }],
  ['x²', '²', { he: 'ריבוע (אפשר גם להקליד: ^2)', en: 'square (you can also type: ^2)' }],
  ['x³', '³'],
  ['·', '·', { he: 'כפל (אפשר גם * או בלי סימן)', en: 'times (or * or nothing)' }],
  ['−', '−'], ['+', ' + '], ['(', '('], [')', ')'], ['0', '0'], ['1', '1'],
  ['⊥', '⊥', { he: 'סתירה (אפשר גם להקליד: סתירה)', en: 'contradiction (you can also type: false)' }],
];
const tryParse = (s) => { try { return parseClaim(s); } catch { return null; } };

// ---------- list ----------

function proofsWithProgress() {
  return [...QUESTIONS, ...MATRIX_PROOFS].map(q => ({q, ...proofProgress(q.id)}));
}

export function sheetProofLink(q, source) {
  const {solved,inProgress,modelLoaded} = proofProgress(q.id);
  const text = [source, L(q.title)];
  if (inProgress) text.push(L(T.inProgress));
  if (solved) text.push('✓ ' + L(T.solvedBadge));
  if (modelLoaded) text.push(L(T.modelLoaded));
  return `<a class="btn-ghost" href="#/play/${esc(q.id)}${inProgress ? '?resume=1' : ''}">${esc(text.join(' · '))}</a>`;
}

export function viewContinueProofs(proofs = proofsWithProgress()) {
  const drafts = proofs.filter((proof) => proof.inProgress);
  if (!drafts.length) return '';
  return `<section class="section" aria-labelledby="continue-proofs"><div class="wrap">
    <h2 id="continue-proofs">${esc(L(T.continueProof))}</h2>
    <ul class="rlist">${drafts.map(({ q, modelLoaded }) => `<li>
      <a href="#/play/${q.id}?resume=1">${esc(L(q.title))}</a>
      ${modelLoaded ? `<span class="badge">${esc(L(T.modelLoaded))}</span>` : ''}
    </li>`).join('')}</ul>
  </div></section>`;
}

export function viewPlayList(navigation, coursePractice, showFieldLevels) {
  return `
  <section class="hero" style="padding-bottom:10px"><div class="wrap">
    <p class="crumbs"><a href="#/">${esc(L(T.course))}</a> · ${esc(L(T.play))}</p>
    <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(L(T.play))}</h1>
    <p class="lede">${esc(L(T.lede))}</p>
    ${navigation}
  </div></section>
  ${viewContinueProofs()}
  ${coursePractice}
  ${showFieldLevels ? `<section class="section" style="padding-top:0"><div class="wrap">
    <h2>${esc(L({he:'שלבי ההוכחה בתרגילי השדות',en:'Proof levels in the field exercises'}))}</h2>
    <ul class="rlist">${Object.keys(LEVELS).map((lv) => `<li><b>${esc(L(LEVELS[lv]))}:</b> ${esc(L(T.levelText[lv]))}</li>`).join('')}</ul>
  </div></section>` : ''}`;
}

export function proofCard(q) {
  const { solved, modelLoaded, inProgress } = proofProgress(q.id);
  const number = QUESTIONS.indexOf(q) + 1;
  const goal = tryParse(q.goal);
  return `<a class="card" href="#/play/${esc(q.id)}${inProgress ? '?resume=1' : ''}">
    <span class="num">${number} · ${esc(L(q.source))}</span>
    <h3>${esc(L(q.title))}</h3>
    <p>${goal ? mathSpan(goal,q) : ''}</p>
    <div class="meta"><span class="badge">${esc(L(T.levelShort))} ${q.level}</span>${q.zmod ? ` <span class="badge">ℤ${sub(q.zmod)}</span>` : ''} <span class="badge">${q.model.length} ${esc(L(T.rowsN))}</span>
      ${inProgress ? `<span class="badge stage">${esc(L(T.inProgress))}</span>` : ''}
      ${solved ? `<span class="badge k-example">✓ ${esc(L(T.solvedBadge))}</span>` : ''}
      ${modelLoaded ? `<span class="badge">${esc(L(T.modelLoaded))}</span>` : ''}</div>
  </a>`;
}
const sub = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);

// ---------- one question ----------

export function viewPlay(id, sequence) {
  const q = QUESTIONS.find((x) => x.id === id);
  if (!q) return null;
  const i = QUESTIONS.indexOf(q);
  const givens = q.givens.map(parseClaim);
  const goal = parseClaim(q.goal);
  const groups = ['tool', 'zn', 'logic', 'axiom', 'theorem'];
  return `<div id="play-root">
  <section class="hero" style="padding-bottom:6px"><div class="wrap">
    <p class="crumbs"><a href="#/">${esc(L(T.course))}</a> · <a href="#/play">${esc(L(T.play))}</a> · ${esc(L(q.source))}</p>
    <h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">${sequence?.position ? sequence.position + ' · ' : (i + 1) + '. '}${esc(L(q.title))}</h1>
    <p class="count" style="margin:8px 0 0"><b>${esc(L(LEVELS[q.level]))}</b> · ${esc(L(T.levelText[q.level]))}</p>
    <p class="lede">${md(L(q.text))}</p>
    ${q.unlocks && REASON[q.unlocks] ? `<p class="count" style="margin:6px 0 0">${esc(L(T.unlocksNote)(lang() === 'he' ? REASON[q.unlocks].he : REASON[q.unlocks].en))}</p>` : ''}
  </div></section>
  <section class="section" style="padding-top:4px"><div class="wrap">
    <div class="task">
      <div><b>${esc(L(T.given))}</b> ${givens.length ? givens.map(claim => insBtn(claim,q)).join(' , ') : `<span class="count">${esc(L(T.nothingGiven))}</span>`}</div>
      ${q.assume && goal.k === 'false' ? `<div><b>${esc(L(T.prove))}</b> ${esc(L(q.title))}</div>
        <div><b>${esc(L(T.assumption))}</b> ${md(L(T.assumeField)(`ℤ${sub(q.zmod)}`))}</div>
        <div><b>${esc(L(T.finalRow))}</b> ${insBtn(goal,q)} · ${esc(L(T.citeConflict))}</div>`
        : `<div><b>${esc(L(T.prove))}</b> ${insBtn(goal,q)}</div>`}
      <p class="count" style="margin:6px 0 0">${esc(L(goal.k === 'false' ? T.tapContradiction : T.tapToInsert))}</p>
    </div>
    ${q.note ? `<aside class="note"><strong>${esc(L({he:'הערה', en:'Note'}))}</strong>
      ${q.proofGuide ? `<p><strong>${esc(L(q.proofGuide.instruction))}</strong></p><p>${md(L(q.proofGuide.example))}</p>` : ''}
      <p>${md(L(q.note))}</p></aside>`
      : `<details class="aside"><summary>${esc(L(T.hint))}</summary><p>${md(L(q.hint))}</p><p class="count">${esc(L(T.helpCredit))}</p></details>`}
    <details class="aside"><summary>${esc(L(T.typing))}</summary><p>${esc(L(T.typingText))}</p></details>
    <details class="aside"><summary>${esc(L(T.allowed))}</summary>
      ${groups.map((g) => {
        const rs = q.allowed.map((r) => REASON[r]).filter((r) => r.group === g);
        return rs.length ? `<h4>${esc(L(T.groups[g]))}</h4><ul class="rlist">${rs.map((r) =>
          `<li><b>${esc(lang() === 'he' ? r.he : r.en)}:</b> <span dir="auto">${esc(L(r.st))}</span></li>`).join('')}</ul>` : '';
      }).join('')}
    </details>
    <div class="game" id="game" data-q="${esc(q.id)}">
      <div id="g-model-mode" hidden>
        <p>${esc(L(T.modelPractice))}</p>
        <button type="button" class="btn-ghost" data-act="resume">${esc(L(T.returnToDraft))}</button>
      </div>
      ${LEVELS[q.level].multi ? `<div class="g-ease" role="group" aria-label="${esc(L(T.ease))}">
        <b>${esc(L(T.ease))}</b>
        <label><input type="checkbox" data-ease="several"> ${esc(L(T.easeSeveral))}</label>
        <label><input type="checkbox" data-ease="tidy"> ${esc(L(T.easeTidy))}</label>
        <label><input type="checkbox" data-ease="autoAxiom"> ${esc(L(T.autoAxiom))}</label>
        <p class="count">${esc(L(T.easeNote))}</p>
      </div>` : `<div class="g-ease"><b>${esc(L(T.ease))}</b> <span class="count">${esc(L(T.easeNone))}</span></div>`}
      <div id="g-rows"></div>
      ${reasonDialog()}
      <div class="g-keys" role="toolbar" aria-label="${esc(L(T.keys))}" dir="ltr">
        ${KEYS.map(([label, ins, title]) => `<button type="button" class="g-key" data-ins="${esc(ins === '⊥' ? L(T.contradiction) : ins)}"${title ? ` title="${esc(L(title))}"` : ''}>${esc(ins === '⊥' ? L(T.contradiction) : label)}</button>`).join('')}
      </div>
      <p class="count" style="margin:6px 0 0">${esc(L(LEVELS[q.level].multi ? T.enterNote : T.copyNote))}</p>
      <div class="g-actions">
        <button type="button" class="btn-ghost" data-act="add">${esc(L(T.addRow))}</button>
        <button type="button" class="btn-ghost" data-act="undo-delete" hidden></button>
        <button type="button" class="btn-ghost" data-act="reset">${esc(L(T.reset))}</button>
      </div>
      <div id="g-done" tabindex="-1" hidden></div>
    </div>
    <details class="aside" style="margin-top:18px"><summary>${esc(L(T.model))}</summary>
      ${proofModel(q)}
      <button type="button" class="btn-ghost" data-act="model">${esc(L(T.loadModel))}</button>
    </details>
  </div></section></div>`;
}

/** Attach the table to a rendered question page. */
export function bindPlay(root, id, catalog = []) {
  const q = QUESTIONS.find((x) => x.id === id);
  if (!q) return;
  const givens = q.givens.map((g, i) => ({ name: `g${i + 1}`, claim: parseClaim(g) }));
  const goal = parseClaim(q.goal);
  const saved = store.get(rowsKey(id), null);
  let rows = savedRows(saved);
  if (!rows.length) rows = [blankRow()];
  if (q.identityCandidates) rows.forEach(r => { r.claim = identityNames(r.claim || '',q); });
  let deletions = saved?.deletions || [];
  let checkedRows = [];
  // A model practice table lives only in memory. Returning or reloading restores the student's rows.
  let studentDraft = null;
  let draftFocusIndex = 0;
  const modelNotice = root.querySelector('#g-model-mode');
  const box = root.querySelector('#g-rows');
  const done = root.querySelector('#g-done');
  const undoButton = root.querySelector('[data-act="undo-delete"]');

  // Help settings from level 2 onward are kept across questions.
  let ease = { autoAxiom: true, ...EASE_ON, ...store.get(EASE_KEY, {}) };
  let pendingSearch = null;
  function cancelSearch() {
    if (!pendingSearch) return;
    clearTimeout(pendingSearch.timer);
    pendingSearch.worker?.terminate();
    pendingSearch = null;
  }
  const inferred = new WeakMap();
  const feedback = new WeakMap();
  let mode = modeOf(q, ease);
  root.querySelectorAll('[data-ease]').forEach((cb) => { cb.checked = Boolean(ease[cb.dataset.ease]); });
  root.querySelector('.g-ease')?.addEventListener('change', (e) => {
    const k = e.target.dataset.ease;
    if (!k) return;
    ease = { ...ease, [k]: e.target.checked };
    store.set(EASE_KEY, ease);
    mode = modeOf(q, ease);
    drawRows();
  });
  const allHelpOn = () => !LEVELS[q.level].multi || (ease.several && ease.tidy);
  const helpText = (kinds) => kinds.map((k) => L(T.helpKinds[k])).join(' · ');

  const isLaw = (rid) => REASON[rid]?.kind === 'law';
  bindReasonSearch(root, q, catalog, () => mode);
  // The first reason of a row may be anything allowed; the extra ones (from level 2) only laws.
  // The order-and-simplification tool is the tidy help, so it is offered only while that is on.
  const options = (lawsOnly) => {
    const groups = lawsOnly ? ['axiom', 'theorem'] : ['tool', 'zn', 'logic', 'axiom', 'theorem'];
    return `<option value="">${esc(L(lawsOnly ? T.removeLaw : T.pick))}</option>` + groups.map((g) => {
      const rs = q.allowed.map((r) => REASON[r]).filter((r) =>
        r.group === g && reasonStatus(r, q, mode, lawsOnly) === 'available');
      return rs.length ? `<optgroup label="${esc(L(T.groups[g]))}">${rs.map((r) =>
        `<option value="${r.id}" title="${esc(L(r.st))}">${esc(lang() === 'he' ? r.he : r.en)}</option>`).join('')}</optgroup>` : '';
    }).join('');
  };
  // A row's reasons: 'ax9,ax3,ax3'; an empty slot is a law select not chosen yet.
  const slotsOf = (r) => (r.reason || '').split(',');
  const reasonCell = (r, i) => {
    const slots = slotsOf(r);
    const canAdd = mode.multi && slots.length < mode.perRow && slots.every((x) => isLaw(x));
    return `<div class="g-reasons"><label class="g-field-label" for="g-reason-${i}-0">${esc(L(T.reason))}:</label>${slots.map((_, k) =>
      `<div class="g-reason-slot"><select id="g-reason-${i}-${k}" aria-label="${esc(L(T.reason))} ${i + 1}${k ? `.${k + 1}` : ''}" data-f="reason" data-k="${k}">${options(k > 0)}</select>
        ${reasonSearchButton(i, k)}</div>`).join('')}
      ${canAdd ? `<button type="button" class="g-addlaw" data-act="addLaw" title="${esc(L(T.addLawTitle))}">${esc(L(T.addLaw))}</button>` : ''}</div>`;
  };

  function rowMarkup(r, i) {
    return `
      <div class="g-row" data-i="${i}" data-selection="${esc(r.reason || '')}">
        <span class="g-n">${i + 1}</span>
        <div class="g-claim">
          <label class="g-field-label" for="g-claim-${i}">${esc(L(T.claim))}:</label>
          <input id="g-claim-${i}" type="text" dir="ltr" spellcheck="false" autocomplete="off" aria-label="${esc(L(T.claim))} ${i + 1}" aria-describedby="g-msg-${i}" value="${esc(r.claim)}" data-f="claim">
          <div class="g-preview" dir="ltr"></div>
        </div>
        ${reasonCell(r, i)}
        <div class="g-cite"><label class="g-field-label" for="g-cited-${i}">${esc(L(T.citedRows))}:</label>
          <input id="g-cited-${i}" type="text" dir="ltr" inputmode="numeric" aria-label="${esc(L(T.citedRows))} · ${i + 1}" aria-describedby="g-msg-${i}" value="${esc(r.cited)}" data-f="cited"></div>
        <div class="g-status-wrap"><span class="g-status" aria-live="polite"></span>
          <button type="button" class="g-del" data-act="del" aria-label="${esc(L(T.del))} ${i + 1}" title="${esc(L(T.del))}">×</button></div>
        <div class="g-msg" id="g-msg-${i}"></div>
        <div class="g-help" aria-live="polite"></div>
      </div>`;
  }

  function drawRows(focusIndex, focusReason, extend = true) {
    cancelSearch();
    const lastDeletion = deletions.at(-1);
    undoButton.hidden = !lastDeletion;
    undoButton.textContent = lastDeletion ? L(T.undoDelete)(lastDeletion.index + 1) : '';
    box.innerHTML = rows.map(rowMarkup).join('');
    box.querySelectorAll('.g-row').forEach((el, i) => {
      const slots = slotsOf(rows[i]);
      el.querySelectorAll('select[data-f="reason"]').forEach((s, k) => { s.value = slots[k] || ''; });
    });
    evaluate(extend);
    if (focusReason != null) {
      const sels = box.querySelectorAll('.g-row')[focusReason]?.querySelectorAll('select[data-f="reason"]');
      sels?.[sels.length - 1]?.focus();
    } else if (focusIndex != null) {
      const el = box.querySelectorAll('.g-row')[focusIndex]?.querySelector('[data-f="claim"]');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }
  }

  function evaluate(extend = true) {
    const results = [];
    let finish = null;
    let finishRow = -1;
    rows.forEach((r, i) => {
      const el = box.children[i];
      const preview = el.querySelector('.g-preview');
      const status = el.querySelector('.g-status');
      const msg = el.querySelector('.g-msg');
      let res = { state: 'empty' };
      let auto = '';
      let claim = null;
      if (r.claim.trim()) {
        try {
          claim = parseClaim(studentClaim(r.claim,q));
          preview.innerHTML = claim.k === 'false' ? esc(L(T.contradiction)) : mathText(identityNames(show(claim),q));
          preview.classList.remove('err');
        } catch (e) {
          preview.textContent = '';
          preview.classList.add('err');
          res = { state: 'bad', issue: notationIssue(e instanceof ParseError ? e : new ParseError('', r.claim.length), r.claim) };
        }
      } else preview.textContent = '';
      const nums = citationTokens(r.cited);
      const missing = nums.find((token) => /^×\d+(?:\.\d+)?$/.test(token));
      if (missing) {
        res = { state: 'bad', issue: citationIssue(L(T.deletedCitation)(missing), i) };
      } else if (claim) {
        const cited = [];
        let citeErr = null;
        for (const s of nums) {
          const n = Number(s);
          if (!Number.isInteger(n) || n < 1) { citeErr = L(T.badCite); break; }
          if (n > i) { citeErr = L(T.citeLater); break; }
          if (!results[n - 1] || results[n - 1].state !== 'ok') { citeErr = `${L(T.citeWrong)} (${n})`; break; }
          cited.push({ name: `r${n}`, claim: results[n - 1].claim, certifiedInverse: results[n - 1].certifiedInverse });
        }
        if (citeErr) res = { state: 'bad', issue: citationIssue(citeErr, i) };
        else {
          const verified = results.flatMap((step, j) => step.state === 'ok' && ['≠', 'inField'].includes(step.claim.k)
            ? [{ name: 'r' + (j + 1), claim: step.claim, certifiedInverse: step.certifiedInverse }] : []);
          const rowMode = { ...mode, verified };
          const missingPremise = claim.k === 'inField'
            ? checkFieldMember(claim, cited, verified, givens, mode) : missingInverseCondition(claim, verified, givens, mode);
          if (!r.reason && q.level >= 2 && ease.autoAxiom) {
            const key = JSON.stringify([r.claim, cited, rowMode]);
            if (inferred.get(r)?.key !== key) {
              inferred.set(r, { key, id: findTypingReason(q, claim, cited, givens, rowMode) });
            }
            auto = inferred.get(r).id;
          }
          const reason = r.reason || auto;
          if (reason) {
            const c = checkStep(claim, reason, cited, givens, rowMode);
            const help = r.byEnter || auto === 'fieldMember' ? 'enterReason' : auto === 'given' ? 'autoGiven' : auto ? 'autoAxiom' : null;
            res = c.ok ? { state: 'ok', claim, lean: c.lean, certifiedInverse: c.certifiedInverse, help: help ? [...c.help, help] : c.help }
              : { state: 'bad', issue: checkerIssue(c, reason, results, givens) };
            if (!c.ok && !allHelpOn()) {
              const c2 = checkStep(claim, reason, cited, givens, { ...modeOf(q, EASE_ON), verified });
              if (c2.ok && c2.help?.length) res.issue.message += ` · ${L(T.wouldPass)}${helpText(c2.help)}.`;
            }
          } else if (missingPremise && !missingPremise.ok) {
            res = { state: 'bad', issue: checkerIssue(missingPremise, 'fieldMember', results, givens) };
          } else {
            res = { state: 'pending' };
          }
        }
      }
      // Inferred reasons are derived from the draft. Manual selections always take precedence.
      const selection = r.reason || auto;
      if (el.dataset.selection !== selection) {
        el.dataset.selection = selection;
        el.querySelector('.g-reasons').outerHTML = reasonCell({ reason: selection }, i);
        el.querySelectorAll('select[data-f="reason"]').forEach((s, k) => { s.value = selection.split(',')[k]; });
      }
      results.push(res);
      el.dataset.state = res.state;
      status.textContent = res.state === 'ok' ? '✓' : res.state === 'bad' ? '✗' : '';
      status.title = res.state === 'ok' ? L(T.ok) : res.issue?.message || '';
      status.setAttribute('aria-label', status.title);
      el.querySelector('[data-f="claim"]').setAttribute('aria-invalid', String(res.issue?.kind === 'notation'));
      el.querySelector('[data-f="cited"]').setAttribute('aria-invalid', String(res.issue?.kind === 'citation'));
      const markup = res.issue ? feedbackMarkup(res.issue) : '';
      if ((feedback.get(msg) || '') !== markup) {
        msg.innerHTML = markup;
        feedback.set(msg, markup);
      }
      if (!finish && res.state === 'ok') {
        const [fin, used] = collectHelp(() => closesGoal(res.claim, goal, `r${i + 1}`, mode));
        finish = fin;
        if (finish) {
          finishRow = i;
          if (used.size) res.help = [...res.help, 'goal'];
        }
      }
      const helpEl = el.querySelector('.g-help');
      helpEl.textContent = res.state === 'ok' && res.help.length ? `✦ ${L(T.helped)}: ${helpText(res.help)}` : '';
    });
    checkedRows = results;
    if (finish) {
      const steps = results.slice(0, finishRow + 1).map((x) => ({ claim: x.claim, lean: x.lean }));
      const allOk = steps.every((s) => s.claim);
      if (allOk) {
        if (studentDraft === null) store.set(solvedKey(id), true);
        const code = exportLean(`my_proof`, givens, goal, steps, finish, mode);
        const helpedRows = results.slice(0, finishRow + 1).filter((x) => x.help?.length).length;
        const helpLine = !LEVELS[q.level].multi ? '' : helpedRows
          ? T.helpCount[lang() === 'he' ? 'he' : 'en'](helpedRows, finishRow + 1)
          : L(T.noHelpUsed);
        done.hidden = false;
        done.dataset.row = String(finishRow);
        done.innerHTML = `<div class="g-solved"><b>✓ ${esc(L(studentDraft === null ? T.solved : T.model))}</b> ${esc(L(T.solvedText))}${helpLine ? `<br><span class="g-help-sum">${esc(helpLine)}</span>` : ''}</div>
          <details class="aside"><summary>${esc(L(studentDraft === null ? T.leanProof : T.modelLean))}</summary><p class="count">${esc(L(T.leanNote))}</p>
          <pre class="lean" dir="ltr">${esc(code)}</pre></details>`;
        return;
      }
    }
    done.hidden = true;
    done.innerHTML = '';
    if (extend && studentDraft === null && results.at(-1)?.state === 'ok') {
      const blank = blankRow();
      box.insertAdjacentHTML('beforeend',rowMarkup(blank,rows.length));
      rows.push(blank);
      checkedRows.push({state:'empty'});
      save();
    }
  }

  const save = () => {
    if (studentDraft === null) store.set(rowsKey(id), { rows, deletions });
  };

  function advance(i) {
    if (!done.hidden && Number(done.dataset.row) === i) {
      done.focus();
      return;
    }
    if (!done.hidden && i === rows.length - 1) return;
    if (i === rows.length - 1) addRow();
    else {
      const next = rows[i+1];
      const input = box.children[i+1].querySelector('[data-f="claim"]');
      if (q.level === 1 && !next.claim && !next.reason && !next.cited) {
        // Enter still lets the student copy the claim into the new row.
        input.value = next.claim = rows[i].claim;
        save(); evaluate();
      }
      input.focus();
    }
  }

  function lookUp(i, enter = false) {
    const r = rows[i], claim = tryParse(studentClaim(r.claim,q));
    if (!claim || q.level < 2 || !ease.autoAxiom) return;
    const tokens = citationTokens(r.cited);
    const explicit = r.autoCited ? [] : tokens.map(Number);
    if (explicit.some(n => !Number.isInteger(n) || n < 1 || n > i)) return;
    const earlier = checkedRows.slice(0,i).flatMap((step,j) => step.state === 'ok'
      ? [{number:j+1, name:'r'+(j+1), claim:step.claim, certifiedInverse:step.certifiedInverse}] : []);
    const work = {q:{level:q.level, allowed:q.allowed}, claim, earlier, explicit, givens, mode, rowNumber:i+1};
    const msg = box.children[i].querySelector('.g-help');
    const apply = (plan, commit) => {
      if (!root.isConnected || rows[i] !== r) return;
      if (!plan) {
        if (commit) msg.textContent = checkedRows[i]?.issue ? '' : L(T.noReason);
        return;
      }
      if (plan.length > 1 && !commit) {
        const names = plan.map(step => reasonText(step.reason)).join(' · ');
        msg.textContent = L({he:`נמצאו ${plan.length} צעדים. לחצו על Enter להצגתם בטבלה. ${names}`,
          en:`Found ${plan.length} steps. Press Enter to show them in the table. ${names}`});
        return;
      }
      const newRow = step => ({claim:identityNames(step.claim,q), reason:step.reason, cited:step.cited.join(', '), byEnter:true, autoCited:true});
      const middle = plan.slice(0,-1).map(newRow);
      if (middle.length) insertIntermediateRows(rows, deletions, i, middle);
      const last = plan.at(-1);
      r.reason = last.reason;
      r.byEnter = true;
      if (!explicit.length || middle.length) {
        r.cited = last.cited.join(', ');
        r.autoCited = Boolean(last.cited.length);
      }
      save();
      const lastIndex = i + middle.length;
      if (middle.length) drawRows(lastIndex);
      else {
        box.children[i].querySelector('[data-f="cited"]').value = r.cited;
        evaluate();
      }
      if (commit && checkedRows[lastIndex]?.state === 'ok') advance(lastIndex);
    };
    if (pendingSearch?.row === r) {
      if (!enter) return;
      if (pendingSearch.plan) {
        const {plan} = pendingSearch;
        pendingSearch = null;
        apply(plan, true);
        return;
      }
      if (pendingSearch.worker) {
        pendingSearch.commit = true;
        msg.textContent = L(T.findingReason);
        return;
      }
    }
    cancelSearch();
    const job = {row:r, commit:enter};
    pendingSearch = job;
    const start = () => {
      if (!root.isConnected || pendingSearch !== job) return;
      const worker = new Worker(new URL('./reason-worker.js',import.meta.url),{type:'module'});
      job.worker = worker;
      worker.onmessage = ({data}) => {
        worker.terminate();
        if (pendingSearch !== job || !root.isConnected) return;
        job.plan = data;
        if (!data || data.length === 1 || job.commit) pendingSearch = null;
        apply(data,job.commit);
      };
      worker.onerror = () => {
        worker.terminate();
        if (pendingSearch === job) { pendingSearch = null; if (root.isConnected) msg.textContent = L(T.noReason); }
      };
      worker.postMessage(work);
    };
    if (enter) {
      msg.textContent = L(T.findingReason);
      start();
    } else job.timer = setTimeout(start, 180);
  }

  box.addEventListener('input', (e) => {
    if (e.target.tagName !== 'INPUT') return;
    const rowEl = e.target.closest('.g-row');
    if (!rowEl) return;
    const row = rows[+rowEl.dataset.i];
    const field = e.target.dataset.f;
    cancelSearch();
    if (row.byEnter) {
      row.reason = '';
      if (row.autoCited && field === 'claim') {
        row.cited = '';
        rowEl.querySelector('[data-f="cited"]').value = '';
      }
      delete row.byEnter;
      delete row.autoCited;
    }
    row[field] = e.target.value;
    save();
    evaluate();
    if (!row.reason && checkedRows[+rowEl.dataset.i]?.state !== 'ok') lookUp(+rowEl.dataset.i);
  });
  box.addEventListener('change', (e) => {
    if (e.target.tagName !== 'SELECT') return;
    const rowEl = e.target.closest('.g-row');
    const i = +rowEl.dataset.i;
    const k = +e.target.dataset.k;
    let slots = [...rowEl.querySelectorAll('select[data-f="reason"]')].map((s) => s.value);
    if (k > 0 && !e.target.value) slots = slots.filter((_, j) => j !== k); // "remove this law"
    if (!isLaw(slots[0])) slots = [slots[0]]; // a rule or a claim with conditions stands alone
    rows[i].reason = slots.join(',');
    delete rows[i].byEnter;
    delete rows[i].autoCited;
    save();
    drawRows(null, i);
  });
  // A new row starts as a copy of the row before it: most steps change only part of a claim.
  const addRow = () => {
    rows.push({ claim: rows[rows.length - 1]?.claim || '', reason: '', cited: '' });
    save(); drawRows(rows.length - 1);
  };
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.isComposing || e.repeat) return;
    e.preventDefault();
    const i = +e.target.closest('.g-row').dataset.i;
    if (q.level >= 2 && ease.autoAxiom) {
      if (checkedRows[i]?.state === 'ok') {
        // Keep the displayed direct reason on the accepted row.
        if (!rows[i].reason) {
          rows[i].reason = box.children[i].dataset.selection;
          rows[i].byEnter = true;
          save(); evaluate();
        }
      } else {
        if (!rows[i].reason || rows[i].byEnter) lookUp(i,true);
        if (!rows[i].claim.trim()) box.children[i].querySelector('.g-help').textContent = L(T.enterClaim);
        return;
      }
    }
    advance(i);
  });

  // The symbol bar and the givens insert text at the caret of the claim being edited.
  let editing = null;
  box.addEventListener('focusin', (e) => { if (e.target.dataset.f === 'claim') editing = e.target; });
  root.addEventListener('mousedown', (e) => { if (e.target.closest('[data-ins]')) e.preventDefault(); });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ins]');
    if (!b) return;
    const el = editing && editing.isConnected ? editing : box.querySelector('.g-row:last-child [data-f="claim"]');
    if (!el) return;
    const text = b.dataset.ins;
    // A given or the goal replaces the whole claim; a symbol goes where the caret is.
    const whole = b.classList.contains('g-ins');
    const start = whole ? 0 : el.selectionStart ?? el.value.length;
    const end = whole ? el.value.length : el.selectionEnd ?? el.value.length;
    el.focus();
    el.setRangeText(text, start, end, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });

  root.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    if (act === 'add') addRow();
    if (act === 'addLaw') {
      const i = +e.target.closest('.g-row').dataset.i;
      rows[i].reason = box.children[i].dataset.selection + ',';
      delete rows[i].byEnter;
      delete rows[i].autoCited;
      save(); drawRows(null, i);
    }
    if (act === 'del') {
      const i = +e.target.closest('.g-row').dataset.i;
      deleteRow(rows, deletions, i);
      save(); drawRows(Math.min(i, rows.length - 1), null, false);
    }
    if (act === 'undo-delete' && deletions.length) {
      const index = undoDeletion(rows, deletions);
      save(); drawRows(index);
    }
    if (act === 'reset' && window.confirm(L(T.resetAsk))) {
      rows = [blankRow()];
      deletions = [];
      if (studentDraft === null) store.set(solvedKey(id), false);
      save(); drawRows(0);
    }
    if (act === 'model') {
      if (studentDraft === null) {
        studentDraft = { rows, deletions };
        draftFocusIndex = editing?.isConnected ? Number(editing.closest('.g-row').dataset.i) : rows.length - 1;
      }
      store.set(modelLoadedKey(id), true);
      rows = q.model.map(([c, r, cited]) => ({ claim: identityNames(show(parseClaim(c)),q), reason: r, cited: cited.join(', ') }));
      deletions = [];
      modelNotice.hidden = false;
      drawRows();
      modelNotice.querySelector('button').focus();
    }
    if (act === 'resume' && studentDraft !== null) {
      ({ rows, deletions } = studentDraft);
      studentDraft = null;
      modelNotice.hidden = true;
      drawRows(draftFocusIndex);
    }
  });

  drawRows();
}
