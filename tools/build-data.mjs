// Builds the JSON data of the linear algebra site from the Lean project and the question pages.
//
//   node tools/build-data.mjs
//
// Reads:
//   - the mapping table at the top of each lesson file (Course/Lesson1..6.lean, in WSL),
//   - the question pages (university/linear algebra/questions/*.md),
//   - the exported reason catalog (checker/catalog_linear_algebra.json, in WSL).
// Writes linear-algebra/data/{lessons,sheets,reasons}.json. Run it again after the Lean files,
// the question pages or the catalog change, and commit the JSON.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { earlyKey } from '../linear-algebra/early-lessons.js';
import { lesson2Text } from '../linear-algebra/lesson-2-text.js';

const LEAN = String.raw`\\wsl.localhost\ubuntu\home\os\LeanGame`;
const COURSE = `${LEAN}\\LeanGame\\University\\LinearAlgebra\\Course`;
const CATALOG = `${LEAN}\\checker\\catalog_linear_algebra.json`;
const QDIR = String.raw`C:\Users\Os\Desktop\Claude\LEANgame\university\linear algebra\questions`;
const OUT = fileURLToPath(new URL('../linear-algebra/data/', import.meta.url));

// ---------- lessons ----------

const LESSON_TITLES = {
  1: { he: 'מערכות מספרים, שדות והמספרים המרוכבים',
       en: 'Number systems, fields and the complex numbers' },
  2: { he: 'חילוק עם שארית, מערכות השאריות ומציין של שדה',
       en: 'Division with remainder, the residue systems ℤₙ and the characteristic' },
  3: { he: 'מערכות משוואות לינאריות ואלגוריתם גאוס',
       en: 'Systems of linear equations and Gauss\'s algorithm' },
  4: { he: 'קיום ויחידות של הצורה המדורגת הקנונית',
       en: 'Existence and uniqueness of the reduced echelon form' },
  5: { he: 'כפל מטריצות, מטריצות אלמנטריות ומטריצות הפיכות',
       en: 'Matrix product, elementary matrices and invertible matrices' },
  6: { he: 'שחלוף, פעולות עמודה אלמנטריות ועקבה',
       en: 'Transpose, elementary column operations and trace' },
};

// The kind of a course item, from the first cell of its table row.
function itemKind(label) {
  const l = label.toLowerCase();
  if (/^(def|definition)\b|^הגדרה/.test(l)) return 'def';
  if (/^axiom/.test(l)) return 'axiom';
  if (/^(theorem|thm)\b|^משפט/.test(l)) return 'thm';
  if (/^claim\b|^טענה/.test(l)) return 'claim';
  if (/^(cor|corollary)\b|^מסקנה/.test(l)) return 'cor';
  if (/^fact\b|^עובדה/.test(l)) return 'fact';
  if (/^(examples?|ex|question|case)\b|^דוגמה|^anti-example/.test(l)) return 'example';
  if (/^(lemma|aux)/.test(l)) return 'claim';
  if (/^(exercise)\b|^תרגיל/.test(l)) return 'exercise';
  if (/^proof\b|^step\b|^הוכחה/.test(l)) return 'proof';
  return 'note';
}

// Split a markdown table row into its three cells. A cell may be empty, and the middle (wording)
// cell may itself hold "|" (for example |z|), so extra pieces are joined back into it.
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  const raw = s.split('|');
  if (raw.length > 3) return [raw[0].trim(), raw.slice(1, -1).join('|').trim(), raw[raw.length - 1].trim()];
  const parts = raw.map((c) => c.trim());
  while (parts.length < 3) parts.push('');
  return parts;
}

function parseLesson(n) {
  const src = readFileSync(`${COURSE}\\Lesson${n}.lean`, 'utf8');
  const doc = src.match(/\/-!([\s\S]*?)-\//)[1];
  const items = [];
  let inTable = false;
  for (const raw of doc.split('\n')) {
    const line = raw.trimEnd();
    if (/^\|\s*(item|פריט)\s*\|/i.test(line)) { inTable = true; continue; }
    if (!inTable) continue;
    if (/^\|\s*-/.test(line)) continue;
    if (!line.startsWith('|')) { inTable = false; continue; }
    const [label, wording, lean] = splitRow(line);
    if (!label && items.length) {
      const prev = items[items.length - 1];
      if (wording) prev.wording = prev.wording ? `${prev.wording}; ${wording}` : wording;
      if (lean) prev.lean = prev.lean ? `${prev.lean}, ${lean}` : lean;
      continue;
    }
    items.push({ kind: itemKind(label), label, wording, lean });
  }
  return { n, title: LESSON_TITLES[n], items };
}

// ---------- question sheets ----------

// Topics follow the course's table of contents.
const QUIZ = { he: 'בוחן אמצע משנה קודמת, עם פתרונות', en: 'A midterm quiz from a previous year, with solutions' };
const SHEETS = [
  { id: 'ex1', file: 'ex1.md', he: 'תרגיל 1', en: 'Exercise sheet 1', topic: {
    he: 'תכונות בסיסיות בשדה · מחלקי אפס · האם זה שדה? · חשבון במספרים מרוכבים',
    en: 'Basic properties of fields · zero divisors · is it a field? · arithmetic in ℂ' } },
  { id: 'ex2', file: 'ex2.md', he: 'תרגיל 2', en: 'Exercise sheet 2', topic: {
    he: 'הצמוד והערך המוחלט · משוואות במספרים מרוכבים · הצגה קוטבית · חילוק עם שארית · המערכות ℤₙ',
    en: 'Conjugate and absolute value · equations in ℂ · polar form · division with remainder · ℤₙ' } },
  { id: 'ex3', file: 'ex3.md', he: 'תרגיל 3', en: 'Exercise sheet 3', topic: {
    he: 'חיבור n-יות וכפל בסקלר · מטריצות וכפל מטריצה ב-n-יה · מערכות בכתיב Ax = b · מערכות עם מטריצה מדורגת קנונית · דירוג בפעולות שורה',
    en: 'n-tuples and scalars · matrix times n-tuple · systems as Ax = b · reduced systems · row reduction' } },
  { id: 'ex4', file: 'ex4.md', he: 'תרגיל 4', en: 'Exercise sheet 4', topic: {
    he: 'מערכות הומוגניות · שקילות שורה ויחידות הצורה הקנונית · אלגוריתם הדירוג · פתרון מערכות משוואות',
    en: 'Homogeneous systems · row equivalence and the unique reduced form · Gauss\'s algorithm · solving systems' } },
  { id: 'ex5', file: 'ex5.md', he: 'תרגיל 5', en: 'Exercise sheet 5', topic: {
    he: 'חישוב מכפלות · שורות, עמודות ואיברים של מכפלה · חזקות של מטריצות · כפל במטריצות מיוחדות · קצת תיאוריה',
    en: 'Computing products · rows, columns and entries of a product · powers · special matrices · some theory' } },
  { id: 'ex6', file: 'ex6.md', he: 'תרגיל 6', en: 'Exercise sheet 6', topic: {
    he: 'שחלוף · פעולות עמודה · הצורה הקנונית לפעולות שורה ועמודה · עקבה · הוכחות',
    en: 'Transpose · column operations · row and column normal form · trace · proofs' } },
  { id: 'quiz1', file: 'quiz1.md', he: 'בוחן 1', en: 'Quiz 1', topic: QUIZ },
  { id: 'quiz2', file: 'quiz2.md', he: 'בוחן 2', en: 'Quiz 2', topic: QUIZ },
];

// The language of a paragraph: Hebrew words against English words. A paragraph of pure math
// (no words in either language) belongs to both.
function paraLang(s) {
  const he = (s.match(/[\u05D0-\u05EA]{2,}/g) || []).length;
  const en = (s.match(/[A-Za-z]{3,}/g) || []).length;
  if (!he && !en) return 'both';
  return he >= en ? 'he' : 'en';
}

// Bullets that belong on the site, and their English labels.
const BULLETS = {
  'טענה לבדיקה': 'claim',
  'נימוקים עיקריים': 'reasons',
  'מתווה פתרון': 'outline',
  'דירוג': 'grading',
};

function parseSheet(sheet) {
  const src = readFileSync(`${QDIR}\\${sheet.file}`, 'utf8').replace(/\r\n/g, '\n');
  const { topic } = sheet;
  const [intro, ...blocks] = src.split(/\n---\n/);
  const instructionsHe = intro.match(/^- \*\*הנחיות הבוחן:\*\* (.+)$/m)?.[1];
  const instructionsEn = intro.match(/^- \*\*Quiz instructions:\*\* (.+)$/m)?.[1];
  const parts = [];
  for (const block of blocks) {
    const b = block.trim();
    const head = b.match(/^## ([^\n.]+)\.\s*(.*)$/m);
    if (!head) continue;
    const part = { id: head[1].trim(), title: { he: head[2].trim(), en: '' },
      text: { he: [], en: [] }, stage: '', source: '', points: '', bullets: {} };
    const en = b.match(/^\*([^*\n].*?)\*\s*$/m);
    if (en) part.title.en = en[1].trim();
    const meta = b.match(/^\*\*שלב:\*\*\s*(\S+)(.*)$/m);
    if (meta) {
      part.stage = meta[1];
      const src2 = meta[2].match(/\*\*מקור:\*\*\s*([^·]*)/);
      if (src2) part.source = src2[1].trim();
      const pts = meta[2].match(/\*\*ניקוד:\*\*\s*([^·]*)/);
      if (pts) part.points = pts[1].trim();
      const enPts = meta[2].match(/\*\*Points:\*\*\s*([^·]*)/);
      if (enPts) part.pointsEn = enPts[1].trim();
    }
    // Paragraphs between the meta line and the bullets: the question in Hebrew and English.
    const body = b.split('\n');
    let i = body.findIndex((l) => l.startsWith('**שלב:**'));
    let para = [];
    const flush = () => {
      if (!para.length) return;
      const t = para.join('\n');
      const lang = paraLang(t);
      if (lang !== 'en') part.text.he.push(t);
      if (lang !== 'he') part.text.en.push(t);
      para = [];
    };
    for (i = i + 1; i < body.length; i++) {
      const l = body[i];
      if (l.startsWith('- **')) break;
      if (!l.trim()) { flush(); continue; }
      para.push(l);
    }
    flush();
    // Bullets ("- **label:** value", values may continue on the next lines).
    let cur = null;
    for (; i < body.length; i++) {
      const l = body[i];
      const m = l.match(/^- \*\*([^*]+):\*\*\s*(.*)$/);
      if (m) {
        const key = BULLETS[m[1].trim()];
        cur = key || null;
        if (cur) part.bullets[cur] = m[2];
      } else if (cur && l.trim()) {
        part.bullets[cur] += '\n' + l.trim();
      }
    }
    parts.push(part);
  }
  const result = { id: sheet.id, name: { he: sheet.he, en: sheet.en }, topic, parts };
  if (instructionsHe && instructionsEn) result.instructions = {he:instructionsHe,en:instructionsEn};
  return result;
}

// ---------- run ----------

mkdirSync(OUT, { recursive: true });

const lessons = [1, 2, 3, 4, 5, 6].map(parseLesson);
// Use the lecture's explicit domains wherever these two statements appear on the site.
const divisionStatements = { divides_def: 'def/Divides', div_rem_exists_unique: 'claim/IsDivRem' };
for (const item of lessons.find(l => l.n === 2).items) {
  const key = earlyKey(item);
  if (Object.values(divisionStatements).includes(key)) item.wording = lesson2Text[key].he;
}
const kinds = {};
for (const l of lessons) for (const it of l.items) kinds[it.kind] = (kinds[it.kind] || 0) + 1;
writeFileSync(`${OUT}lessons.json`, JSON.stringify(lessons, null, 1));

const sheets = SHEETS.map(parseSheet);
writeFileSync(`${OUT}sheets.json`, JSON.stringify(sheets, null, 1));

const reasons = JSON.parse(readFileSync(CATALOG, 'utf8'));
for (const reason of reasons) {
  const statement = lesson2Text[divisionStatements[reason.id]];
  if (statement) Object.assign(reason, { heStatement: statement.he, enStatement: statement.en });
}
writeFileSync(`${OUT}reasons.json`, JSON.stringify(reasons, null, 1));

console.log('lessons:', lessons.map((l) => `${l.n}:${l.items.length}`).join(' '), kinds);
console.log('sheets:', sheets.map((s) => `${s.id}:${s.parts.length}`).join(' '));
const noText = sheets.flatMap((s) => s.parts.filter((p) => !p.text.he.length || !p.text.en.length)
  .map((p) => `${s.id}/${p.id}`));
if (noText.length) console.log('parts missing a Hebrew or English text:', noText.join(' '));
console.log('reasons:', reasons.length);
