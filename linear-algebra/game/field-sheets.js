import { words, grid, step, choice, ex, selection } from './workbook-items.js';
import { parseTerm, add, mul, neg } from './expr.js';
import { toPoly } from './poly.js';
import { number } from './gaussian.js';

// Compare student polynomial formulas exactly over the rationals. The expression
// parser already understands implicit products, Unicode signs and powers. Clear
// constant denominators before using the proof game's polynomial normalizer.
function formula(source, letters) {
  if (typeof source !== 'string' || !source.trim() || source.length > 80) throw Error('formula');
  const term = parseTerm(source.replace(/(?:\d+\.\d*|\.\d+)/g, v => '(' + number(v) + ')'));
  const numeral = n => ({k:'num', v:n});
  let nodes = 0;
  function fraction(e) {
    if (++nodes > 256) throw Error('formula');
    if (e.k === 'var' && !letters.includes(e.n)) throw Error('formula');
    if (!e.a) return {top:e, bottom:1n, size:1};
    const a = fraction(e.a);
    if (e.k === 'neg') return {...a, top:neg(a.top)};
    if (e.k === 'inv') {
      const polynomial = toPoly(a.top,new Map());
      if (polynomial.size !== 1 || !polynomial.has('')) throw Error('formula');
      return {top:numeral(a.bottom), bottom:polynomial.get(''), size:1};
    }
    const b = fraction(e.b);
    const size = e.k === '+' ? a.size + b.size : a.size * b.size;
    if (size > 512) throw Error('formula');
    const top = e.k === '*'
      ? mul(a.top,b.top)
      : add(mul(a.top,numeral(b.bottom)),mul(b.top,numeral(a.bottom)));
    return {top, bottom:a.bottom*b.bottom, size};
  }
  const {top,bottom} = fraction(term);
  return {coefficients:toPoly(top,new Map()), bottom};
}

export function expression(label, letters, entries, columns) {
  const expected = entries.map(v => formula(v,letters));
  return {...grid(label,[entries],columns), check(values) {
    for (const [index,target] of expected.entries()) {
      let candidate;
      try { candidate = formula(values[index],letters); } catch { return {index,code:'formula'}; }
      if (candidate.coefficients.size !== target.coefficients.size ||
          [...target.coefficients].some(([m,c]) => (candidate.coefficients.get(m) ?? 0n) * target.bottom !== c * candidate.bottom))
        return {index,code:'value'};
    }
    return null;
  }};
}

const option = (value,he,en) => ({value,label:words(he,en)});
const fieldQuestion = (id,part,context,...steps) => ex(id,1,part,steps,{},context);
const conjugateContext = words('יהיו z = a + bi ו־w = c + di, כאשר a,b,c,d ∈ ℝ. הסימון conj(u) מציין את הצמוד של u. כתבו את הרכיבים כביטויים במשתנים הנתונים.',
  'Let z = a + bi and w = c + di with a,b,c,d ∈ ℝ. Write conj(u) for the conjugate of u. Give the components as expressions in the stated variables.');
const conjugate = (id,part,...steps) => ex(id,1,part,steps,{},conjugateContext);
const components = (label,re,im) => expression(label,'abcd',[re,im],['Re','Im']);
const value = (label,v) => grid(label,[[v]]);
const field = (name,expected) => choice(words('האם ' + name + ' שדה?', 'Is ' + name + ' a field?'), expected);

export const fieldSheetWorkbook = [
  fieldQuestion('ex1-3a','3א',words('בחנו את ℤ עם החיבור והכפל הרגילים.', 'Consider ℤ with its usual addition and multiplication.'),
    step('אם ל־2 יש הופכי שלם b, חייב להתקיים 2b = 1. איזה ערך של b מתקבל בפתרון המשוואה מעל ℚ?',
      'An integer inverse b of 2 would satisfy 2b = 1. Solve this equation over ℚ.', value('b', '1/2')),
    step('הכריעו אם הפתרון שמצאתם שייך ל־ℤ, ומה נובע מכך.',
      'Decide whether your solution belongs to ℤ and what follows.',
      choice('1/2 ∈ ℤ',false), selection(words('איזו אקסיומה נכשלת?', 'Which axiom fails?'),'inv',[
        option('neutral','קיום ניטרלי לכפל (7)','Multiplicative identity (7)'),
        option('inv','קיום הפכי לאיבר שונה מאפס (8)','Inverse for each nonzero element (8)'),
        option('neg','קיום נגדי (4)','Additive inverses (4)')]), field('ℤ',false))),
  fieldQuestion('ex1-3b','3ב',words('בחנו את ℤ[√2] = {a + b√2 | a,b ∈ ℤ} עם הפעולות של ℝ. אילו היה ל־2 הופכי בקבוצה, היו קיימים a,b ∈ ℤ המקיימים 2(a + b√2) = 1.',
    'Consider ℤ[√2] = {a + b√2 | a,b ∈ ℤ} with the real operations. An inverse for 2 would give integers a,b satisfying 2(a + b√2) = 1.'),
    step('אם b ≠ 0, בודדו את √2. השלימו את המונה של השבר שמכנהו 2b ובחרו לאיזו קבוצה שייך השבר.',
      'If b ≠ 0, isolate √2. Enter the numerator over denominator 2b and identify the set containing this quotient.',
      expression('√2 = □ / (2b)','a',['1-2a']),selection(words('מנה של שני שלמים כשהמכנה שונה מאפס','A ratio of integers with nonzero denominator'),'rational',[
        option('irrational','מספר אי־רציונלי','An irrational number'),option('rational','מספר רציונלי','A rational number')])),
    step('√2 אי־רציונלי, ולכן המקרה b ≠ 0 בלתי אפשרי. הציבו b = 0, מצאו את a שהיה דרוש, ובדקו אם הוא שלם.',
      'Since √2 is irrational, b ≠ 0 is impossible. Set b = 0, find the required a, and decide whether it is an integer.',
      value('a','1/2'),choice('a ∈ ℤ',false),field('ℤ[√2]',false))),
  fieldQuestion('ex1-3c','3ג',words('בחנו את ℚ[i] = {a + bi | a,b ∈ ℚ}. יהיו z = a + bi ו־w = c + di איברים בקבוצה.',
    'Consider ℚ[i] = {a + bi | a,b ∈ ℚ}. Let z = a + bi and w = c + di belong to this set.'),
    step('בדקו סגירות באמצעות נוסחאות החיבור והכפל, ומצאו את רכיבי הנגדי של z.',
      'Check closure using the sum and product formulas, then give the components of the additive inverse of z.',
      components('z + w','a+c','b+d'),components('zw','ac-bd','ad+bc'),components('−z','-a','-b')),
    step('כעת z ≠ 0. כתבו z⁻¹ = (u + vi)/D כאשר D = |z|². מלאו את שלושת הביטויים.',
      'Now let z ≠ 0. Write z⁻¹ = (u + vi)/D using D = |z|². Enter all three expressions.',
      expression('z⁻¹','ab',['a','-b','a²+b²'],['u','v','D'])),
    step('המספרים 0 ו־1 שייכים ל־ℚ[i]. הסבירו מדוע חוקי החילוף, הקיבוץ והפילוג נשמרים, והכריעו אם מתקבל שדה.',
      'Both 0 and 1 belong to ℚ[i]. Explain why commutativity, associativity and distributivity hold, then decide whether this is a field.',
      selection(words('נימוק','Reason'),'restrict',[
        option('inverse','לכל תת־קבוצה של ℂ יש הופכיים בתוכה','Every subset of ℂ contains its own inverses'),
        option('restrict','אלה שוויונות ב־ℂ והפעולות הן אותן פעולות','These identities hold in ℂ and the operations are the same'),
        option('finite','יש בקבוצה מספר סופי של איברים','The set has finitely many elements')]),field('ℚ[i]',true))),
  fieldQuestion('ex1-3d','3ד',words('על ℝ מגדירים a ⊙ b = 2ab ומשאירים את החיבור הרגיל. בדקו את אקסיומות השדה עבור הפעולות האלה.',
    'Define a ⊙ b = 2ab on ℝ with ordinary addition. Check the field axioms for these operations.'),
    step('הכפל החדש סגור וחילופי. פתחו את הסוגריים בשני צדי חוק הקיבוץ ובחוק הפילוג, בעזרת כפל רגיל.',
      'The new multiplication is closed and commutative. Expand the two associations and the distributive expression using ordinary multiplication.',
      expression('(a ⊙ b) ⊙ c','abc',['4abc']), expression('a ⊙ (b ⊙ c)','abc',['4abc']),expression('a ⊙ (b + c)','abc',['2ab+2ac'])),
    step('מצאו את הניטרלי e המקיים e ⊙ a = a. עבור a ≠ 0, כתבו את ההפכי בצורה c/a ומצאו את הקבוע c כך שיתקיים a ⊙ (c/a) = e.',
      'Find the identity e with e ⊙ a = a. For a ≠ 0 write the inverse as c/a and find the constant c such that a ⊙ (c/a) = e.',
      value('e','1/2'),value('c','1/4')),
    step('אקסיומות החיבור מתקיימות מעל ℝ. בחנו את הניטרליים ואת מסקנתכם.',
      'The additive axioms hold over ℝ. Compare the two identities and give your conclusion.',
      choice('e = 0',false),choice(words('האם (ℝ, +, ⊙) שדה?', 'Is (ℝ, +, ⊙) a field?'),true))),
  conjugate('ex2-1a','1א',
    step('השלימו את רכיבי הסכום ואת רכיבי הצמוד שלו.', 'Give the components of the sum and of its conjugate.',
      components('z + w','a+c','b+d'),components('conj(z + w)','a+c','-(b+d)')),
    step('חברו את הצמודים והשוו רכיבים עם הצמוד של הסכום.', 'Add the conjugates and compare components with the conjugate of the sum.',
      components('z̄ + w̄','a+c','-b-d'),choice('conj(z + w) = z̄ + w̄',true))),
  conjugate('ex2-1b','1ב',
    step('הכפילו תחילה את z ב־w, ואז קחו את הצמוד.', 'First multiply z and w, then conjugate.',
      components('zw','ac-bd','ad+bc'),components('conj(zw)','ac-bd','-(ad+bc)')),
    step('הכפילו את הצמודים והשוו את הרכיבים שמתקבלים בשני החישובים.', 'Multiply the conjugates and compare the components from the two calculations.',
      components('z̄ · w̄','ac-bd','-ad-bc'),choice('conj(zw) = z̄ · w̄',true))),
  conjugate('ex2-1c','1ג',
    step('חשבו את רכיבי הסכום וההפרש של z והצמוד שלו.', 'Calculate the components of the sum and difference of z and its conjugate.',
      components('z + z̄','2a','0'),components('z − z̄','0','2b')),
    step('השלימו את המקדמים כדי לכתוב את שתי הזהויות בעזרת Re ו־Im.', 'Enter the coefficients in the two identities using Re and Im.',
      value('z + z̄ = □ · Re(z)',2),value('z − z̄ = □ · i · Im(z)',2))),
  conjugate('ex2-1d','1ד',
    step('החלקים הממשיים של z ושל הצמוד שווים תמיד. כתבו את החלק המדומה של כל אחד, ואת הערך היחיד של b שבו הם שווים.',
      'The real parts of z and its conjugate always agree. Enter their imaginary parts and the only value of b at which they agree.',
      expression('Im','b',['b','-b'],['z','z̄']),value('b',0)),
    step('בדקו גם את הכיוון ההפוך. אם b = 0, מהו ההפרש בין z לבין הצמוד שלו, והאם z ממשי?',
      'Check the converse. If b = 0, what is the difference between z and its conjugate, and is z real?',
      components('z − z̄','0','0'),choice('z ∈ ℝ',true))),
  conjugate('ex2-1e','1ה',
    step('מהשיעור ידוע u · ū = |u|². נציב u = zw. איזו זהות מאפשרת להחליף את הצמוד ב־(zw) · conj(zw)?',
      'Use u · conj(u) = |u|² with u = zw. Which identity rewrites the conjugate in (zw) · conj(zw)?',
      selection('conj(zw) =','product',[
        option('sum','z̄ + w̄','z̄ + w̄'),option('product','z̄ · w̄','z̄ · w̄'),option('single','z · w̄','z · w̄')])),
    step('לפי חילוף וקיבוץ, מתקבל (z · z̄)(w · w̄). כתבו את שני הגורמים לפי הרכיבים הממשיים, ואת מכפלתם.',
      'Reordering and regrouping gives (z · conj(z))(w · conj(w)). Express both factors and their product in real coordinates.',
      expression('z · z̄','ab',['a²+b²']), expression('w · w̄','cd',['c²+d²']), expression('|zw|²','abcd',['(a²+b²)(c²+d²)'])),
    step('קיבלנו |zw|² = (|z| · |w|)². מדוע אפשר להסיק |zw| = |z| · |w|?',
      'We obtained |zw|² = (|z| · |w|)². Why does equality of the moduli follow?',
      selection(words('נימוק למעבר האחרון','Reason for the last step'),'nonnegative',[
        option('all','לכל שני ממשיים בעלי ריבועים שווים יש אותו ערך','Any two reals with equal squares are equal'),
        option('nonnegative','שני האגפים אי־שליליים ולכן שווים לשורש הריבועי של אותו מספר','Both sides are nonnegative and are the square root of the same number'),
        option('nonzero','כל ערך מוחלט שונה מאפס','Every modulus is nonzero')]))),
];
