import { L, esc, md } from '../../assets/js/shell.js';
import { same, show } from './expr.js';
import { REASON } from './rules.js';
import { reasonExamples } from './reason-search.js';

const names = {
  notation: { he: 'בדקו את הכתיב', en: 'Check the notation' },
  citation: { he: 'בדקו את ההפניות לשורות', en: 'Check the cited rows' },
  step: { he: 'בדקו את הצעד המתמטי', en: 'Check the mathematical step' },
};
const syntax = {
  relation: { he: 'כתבו = או ≠ בין שני אגפי הטענה.', en: 'Put = or ≠ between the two sides of the claim.' },
  term: { he: 'במקום הזה חסר ביטוי, למשל משתנה או מספר.', en: 'A term is missing here. Enter a variable, a number or a parenthesized expression.' },
  parenthesis: { he: 'בדקו היכן נסגרים הסוגריים שפתחתם.', en: 'Check where the opening parenthesis should close.' },
  power: { he: 'לחזקות חיוביות אפשר להקליד מעריך בין 1 ל־12.', en: 'For a positive power, use an exponent from 1 to 12.' },
  symbol: { he: 'החליפו את הסימן בסימן מסרגל הסימנים.', en: 'Replace the unrecognized character with a symbol from the toolbar.' },
  trailing: { he: 'בדקו את ההמשך אחרי הטענה. כל שורה מתארת צעד אחד.', en: 'Check the text after the claim. Each row describes one step.' },
};
const syntaxExample = {
  relation: 'a + 0 = a', term: 'a·(b + c) = a·b + a·c', parenthesis: '(a + b) + c = a + (b + c)',
  power: 'a^2 = a·a', symbol: 'a != 0', trailing: 'a + b = b + a',
};
const exampleLabel = { he: 'דוגמה', en: 'Example' };

export function notationIssue(error, source) {
  const at = error.pos + 1;
  const location = error.pos === source.length
    ? { he: 'בדקו את סוף הטענה.', en: 'Look at the end of the claim.' }
    : { he: `בדקו את התו במיקום ${at} (⁦${source[error.pos]}⁩).`, en: `Look at character ${at} (⁦${source[error.pos]}⁩).` };
  const division = source[error.pos] === '/';
  const prompt = division ? { he: 'כתבו חילוק ככפל בהפכי.', en: 'Write division as multiplication by the inverse.' } : syntax[error.code];
  return { kind: 'notation', message: L(prompt), hint: L(location), example: division ? 'a/b → a·b⁻¹' : syntaxExample[error.code] };
}

export function citationIssue(message, i) {
  return { kind: 'citation', message,
    hint: L({ he: 'בשדה ״שורות״ הפנו רק לשורות קודמות שכבר סומנו ב־✓.', en: 'In Rows, cite earlier rows that already have a check mark.' }),
    detail: i === 0 ? L({ he: 'זו השורה הראשונה. אפשר להתחיל מנתון או מאקסיומה שמתאימה ישירות.',
      en: 'This is the first row. Start from a given or a directly applicable axiom.' })
      : L({ he: `לפני שורה ${i + 1} מספר ההפניה הגדול ביותר הוא ${i}. הפרידו בין מספרי שורות בפסיקים.`,
        en: `Before row ${i + 1}, the highest possible citation is ${i}. Separate multiple row numbers with commas.` }) };
}

export function checkerIssue(result, ids, earlier, givens) {
  const selected = ids.split(',').map((id) => REASON[id]).filter(Boolean);
  const kind = result.issue || 'step';
  const message = L(result.msg);
  if (result.nonzero) {
    const needed = { k: '≠', a: result.nonzero, b: { k: '0' } };
    const condition = show(needed);
    const index = earlier.findIndex((r) => r.state === 'ok' && same(r.claim, needed));
    const detail = index >= 0 ? { he: `שורה ${index + 1} מוכיחה את התנאי. הוסיפו את המספר שלה לשדה ״שורות״.`, en: `Row ${index + 1} establishes the condition. Add its number to Rows.` }
      : givens.some((g) => same(g.claim, needed)) ? { he: 'התנאי מופיע בנתוני השאלה. כתבו אותו בשורה קודמת עם הנימוק ״נתון״ והפנו אליה.', en: 'The condition is a given. Enter it in an earlier row with the reason Given, then cite that row.' }
      : { he: 'הוכיחו את התנאי בשורה קודמת, או בחרו צעד שאינו דורש את התנאי הזה.', en: 'Establish the condition in an earlier row, or choose a step that does not require it.' };
    return { kind, message: L({ he: `איזו שורה קודמת מוכיחה ש־⁦${condition}⁩?`, en: `Which earlier row establishes ${condition}?` }),
      hint: message, detail: L(detail) };
  }
  const hint = selected.map((r) => L(r.st)).join(' · ');
  const example = selected.length === 1 && reasonExamples[selected[0].id];
  const detail = example ? '' : L({ he: 'השוו כל שינוי בין הטענה לשורה שממנה התחלתם עם הנימוקים שבחרתם. אם יש שינוי נוסף, כתבו אותו בשורה משלו.',
    en: 'Compare each change with the selected reasons. If another change is needed, put it on a separate row.' });
  return { kind, message, hint, example, detail };
}

export function feedbackMarkup(issue) {
  const more = L({ he: 'רמז לצעד הזה', en: 'Hint for this step' });
  const next = L({ he: 'רמז נוסף', en: 'Another hint' });
  const detail = issue.example ? `${esc(L(exampleLabel))} · <bdi dir="ltr">${esc(issue.example)}</bdi>` : md(issue.detail);
  return `<strong>${esc(L(names[issue.kind]))}</strong> · ${md(issue.message)}
    <details><summary>${esc(more)}</summary><p>${md(issue.hint)}</p>
      <details><summary>${esc(next)}</summary><p>${detail}</p></details>
    </details>`;
}
