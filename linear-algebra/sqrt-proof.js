import { words as w, step, selection } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';
import { parseClaim, C1, add, mul, neg } from './game/expr.js';
import { eqPoly, toPoly } from './game/poly.js';

export const lowestTerms = {
  title: w('מה זה שבר מצומצם?', 'What is a fraction in lowest terms?'),
  body: w('שבר מצומצם הוא שבר שהמחלק המשותף החיובי היחיד של המונה והמכנה שלו הוא 1. למשל, ב־6/8 אפשר לחלק את שניהם ב־2 ולקבל 3/4. עכשיו רק 1 מחלק גם את 3 וגם את 4. ערך השבר נשמר בצמצום.',
    'A fraction is in lowest terms when the only positive integer dividing both its numerator and denominator is 1. For example, dividing both parts of 6/8 by 2 gives 3/4. Only 1 divides both 3 and 4. Reducing a fraction preserves its value.'),
};

// Under the assumption n,m > 0, clear products of these variables in denominators.
// Up to nonzero monomial factors, the squared equation must be n² − 2m² = 0.
function isSquaredEquation(source) {
  if (!source || source.length > 120) return false;
  let budget = 160;
  function fraction(e) {
    if (--budget < 0) throw Error();
    if (!e.a) {
      if (e.k === 'var' && !['n','m'].includes(e.n)) throw Error();
      return { top:e, bottom:C1, terms:1 };
    }
    const a = fraction(e.a);
    if (e.k === 'neg') return {...a, top:neg(a.top)};
    if (e.k === 'inv') {
      if (toPoly(a.top, new Map()).size !== 1) throw Error();
      return {top:a.bottom, bottom:a.top, terms:1};
    }
    const b = fraction(e.b);
    const product = e.k === '*';
    const terms = product ? a.terms * b.terms : a.terms + b.terms;
    if (terms > 96) throw Error();
    const top = product ? mul(a.top, b.top) : add(mul(a.top, b.bottom), mul(b.top, a.bottom));
    return {top, bottom:mul(a.bottom, b.bottom), terms};
  }
  try {
    const eq = parseClaim(source);
    if (eq.k !== '=') return false;
    const a = fraction(eq.a), b = fraction(eq.b);
    const diff = eqPoly({a:mul(a.top,b.bottom), b:mul(b.top,a.bottom)}, new Map());
    if (diff.size !== 2) return false;
    for (const [monomial, coefficient] of diff) {
      const factors = monomial.split('*');
      if (factors.filter(f => f === 'n').length < 2) continue;
      factors.splice(factors.indexOf('n'), 1);
      factors.splice(factors.indexOf('n'), 1);
      if (diff.get([...factors, 'm', 'm'].sort().join('*')) === -2n * coefficient) return true;
    }
  } catch { /* Invalid or oversized expression. */ }
  return false;
}

const options = (label, correct, entries) => selection(label, correct, entries.map(([value,he,en]) => ({value,label:w(he,en)})));
const line = (formula, he, en) => ({formula, reason:w(he,en)});
const guided = (worked, he, en, answer) => ({...step(he,en,answer), worked});
const squareHint = w('כשמעלים שבר בריבוע, מעלים בריבוע גם את המונה וגם את המכנה. אפשר לכתוב את השוויון שהתקבל או לבודד את m² ולכתוב רק את הביטוי השווה לו.',
  'Squaring a fraction squares both its numerator and its denominator. Enter the resulting equation, or isolate m² and enter just the expression it equals.');
const denominatorSquare = expression('m² =', 'n', ['n²/2']);

export const sqrtProof = {
  id:'les1-sqrt-proof', lesson:1, concept:'sqrt_two_irrational', readingProof:true,
  inputHint:w('כדי להקליד ריבוע, כתבו למשל n^2.', 'To type a square, enter n^2.'),
  title:w('הוכיחו ש־√2 אינו רציונלי', 'Prove that √2 is irrational'),
  context:w('נניח בשלילה ש־√2 רציונלי. נבחר שבר מצומצם ששווה לו. נסמן את המונה ב־n ואת המכנה ב־m. שניהם שלמים חיוביים, כי השורש חיובי ובחרנו מכנה חיובי.',
    'Suppose for contradiction that √2 is rational. Choose a fraction in lowest terms equal to it. Write n for its numerator and m for its denominator. Both are positive integers because the root is positive and we choose a positive denominator.'),
  formula:'√2 = n/m', glossary:lowestTerms,
  steps:[
    guided(line('2 = n²/m²', 'העלינו כל אגף בריבוע. הריבוע של √2 הוא 2, וריבוע השבר הוא מנת הריבועים.', 'We squared both sides. The square of √2 is 2, and the square of the fraction is the quotient of the squares.'),
      'נעלה את שני האגפים בריבוע. איזה שוויון מתקבל?', 'Square both sides. What equation do you get?',
      {equationInput:true, label:w('שוויון מלא, או ביטוי עבור m² במונחי n', 'Full equation, or an expression for m² in terms of n'),
        check([input]) {
          const correct = input?.includes('=') ? isSquaredEquation(input) : denominatorSquare.check([input]) === null;
          return correct ? null : {index:0, detail:squareHint};
        }}),
    guided(line('n² = 2·m²', 'כפלנו במכנה. אגף ימין הוא כפולה של 2, ולכן ריבוע המונה זוגי.', 'Multiply through by the denominator. The right side is a multiple of 2, so the numerator has an even square.'),
      'נכפול את שני האגפים ב־m². איזה ביטוי נקבל עבור n²?', 'Multiply both sides by m². What expression do you get for n²?',
      expression('n² =','m',['2·m²'])),
    guided(line('n = 2·k', 'ריבוע של מספר אי־זוגי הוא אי־זוגי, כי הוא מכפלה של שני מספרים אי־זוגיים. לכן n זוגי ואפשר לכתוב אותו כפליים מספר שלם k.', 'An odd integer has an odd square because a product of two odd integers is odd. Thus n is even and equals twice some integer k.'),
      'ראינו ש־n² זוגי. מה נובע מכך על המונה, ומדוע?', 'We know n² is even. What follows about the numerator, and why?',
      options(w('הזוגיות של המונה', 'Parity of the numerator'),'even',[
        ['odd','המונה אי־זוגי כי השבר מצומצם','The numerator is odd because the fraction is in lowest terms'],
        ['even','המונה זוגי כי ריבוע של מספר אי־זוגי הוא אי־זוגי','The numerator is even because the square of an odd integer is odd'],
        ['unknown','אי אפשר להסיק מהריבוע אם המונה זוגי','The parity of the square tells us nothing about the numerator']])),
    guided(line('4·k² = 2·m²   ⇒   m² = 2·k²', 'הצבנו 2·k במקום n. לאחר שחילקנו את שני האגפים ב־2 קיבלנו שגם ריבוע המכנה זוגי.', 'Substitute 2·k for n. Dividing both sides by 2 shows that the denominator also has an even square.'),
      'נכתוב n = 2·k ונציב בשוויון n² = 2·m². אחרי חילוק ב־2, איזה ביטוי מתקבל עבור m²?', 'Write n = 2·k and substitute into n² = 2·m². After dividing by 2, what expression equals m²?',
      expression('m² =','k',['2·k²'])),
    guided(line('2 ∣ m', 'גם m חייב להיות זוגי. אילו היה אי־זוגי, ריבועו היה אי־זוגי.', 'The denominator m must also be even. If it were odd, its square would be odd.'),
      'מה מסיקים עכשיו על המכנה m?', 'What can we now deduce about the denominator m?',
      options(w('הזוגיות של המכנה', 'Parity of the denominator'),'even',[
        ['unknown','המכנה יכול להיות זוגי או אי־זוגי','It may be even or odd'],
        ['odd','המכנה אי־זוגי','It is odd'],['even','המכנה זוגי','It is even']])),
    guided(line('2 ∣ n,   2 ∣ m   ⇒   √2 ∉ ℚ', 'קיבלנו ש־2 מחלק גם את המונה וגם את המכנה. זו סתירה לבחירת השבר המצומצם. לכן ההנחה שהשורש רציונלי שגויה.', 'Both numerator and denominator are divisible by 2. This contradicts our choice of a fraction in lowest terms. The square root of two is therefore irrational.'),
      'חזרו לבחירה שעשינו בתחילת ההוכחה. מהי הסתירה?', 'Return to the fraction we chose at the start. What is the contradiction?',
      options(w('הסתירה', 'Contradiction'),'reduced',[
        ['positive','מספר חיובי אינו יכול להיות זוגי','A positive integer cannot be even'],
        ['reduced','אפשר לצמצם את השבר ב־2, אף שבחרנו שבר מצומצם','We can cancel 2 from the fraction although we chose it in lowest terms'],
        ['equal','אם שני מספרים זוגיים, הם חייבים להיות שווים','Two even integers must be equal']])),
  ],
};
