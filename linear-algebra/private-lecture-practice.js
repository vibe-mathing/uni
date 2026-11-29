import { words as w, step, selection } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';

const option = (value, he, en) => ({value, label: w(he, en)});

export const lectureProofWorkbooks = [
  {
    id: 'les1-sqrt-proof', lesson: 1, concept: 'sqrt_two_irrational',
    title: w('הוכיחו ש־√2 אינו רציונלי', 'Prove that √2 is irrational'),
    context: w('הניחו בשלילה ש־√2 = n/m, כאשר n שלם, m טבעי והשבר מצומצם. מלאו את החישובים ואת ההצדקות שמובילים לסתירה.',
      'Assume √2 = n/m with integer n and positive integer m in lowest terms. Supply the calculations and reasons that lead to a contradiction.'),
    steps: [
      step('בטאו את n² באמצעות m. כדי להסביר מדוע ריבוע זוגי מחייב בסיס זוגי, כתבו את ריבועו של מספר אי־זוגי בצורה 2u + 1. תנו את u כביטוי ב־k.',
        'Express n² using m. To show that an even square has an even base, write the square of an odd integer as 2u + 1. Give u in terms of k.',
        expression('n² =', 'm', ['2m^2']), expression('(2k + 1)² = 2u + 1,   u =', 'k', ['2k^2+2k'])),
      step('הוכחתם ש־n זוגי. כתבו n = 2k והציבו בשוויון שהתקבל. בטאו את m² באמצעות k וקבעו מה נובע מכך על m.',
        'You have proved that n is even. Write n = 2k and substitute into the equality. Express m² using k and deduce a property of m.',
        expression('m² =', 'k', ['2k^2']),
        selection(w('מסקנה לגבי m', 'Deduction about m'), 'even', [
          option('odd', 'm אי־זוגי כי m הוא מכנה', 'm is odd because it is a denominator'),
          option('even', 'm זוגי כי ריבוע של אי־זוגי הוא אי־זוגי', 'm is even because the square of an odd integer is odd'),
          option('positive', 'חיוביות m מספיקה כדי להסיק שהוא זוגי', 'Positivity of m alone implies it is even')])),
      step('שני המספרים זוגיים. בחרו את הסתירה שמוכיחה את המשפט.', 'Both integers are even. Identify the contradiction that proves the theorem.',
        selection(w('סתירה להנחת המוצא', 'Contradiction with the assumption'), 'reduced', [
          option('natural', 'מספר טבעי אינו יכול להיות זוגי', 'A positive integer cannot be even'),
          option('square', 'ריבוע אינו יכול להיות זוגי', 'A square cannot be even'),
          option('reduced', '2 מחלק גם את n וגם את m, אף שבחרנו שבר מצומצם', '2 divides n and m, although the fraction was chosen in lowest terms')])),
    ],
  },
  {
    id: 'les1-conjugate-proof', lesson: 1, concept: 'mul_cconj',
    title: w('הוכיחו שמכפלה בצמוד שווה לריבוע הערך המוחלט', 'Prove the conjugate-product identity'),
    context: w('יהיו a,b ממשיים ויהי z = a + bi. הוכיחו לכל a,b את הזהות z · z̄ = |z|² בעזרת נוסחת הכפל.',
      'Let a,b be real and z = a + bi. Starting from the product formula, prove z · z̄ = |z|² for arbitrary a,b.'),
    steps: [
      step('נסמן את הצמוד ב־c + di. כתבו את שני המקדמים הדרושים להצבה בנוסחת הכפל.',
        'Write the conjugate as c + di. Supply the coefficients to substitute in the product formula.',
        expression('z̄ = c + di', 'ab', ['a', '-b'], ['c', 'd'])),
      step('הציבו ב־ac − bd וב־ad + bc. כתבו את שני רכיבי המכפלה לאחר ההצבה.',
        'Substitute into ac − bd and ad + bc. Give both components of the product after substitution.',
        expression('z · z̄', 'ab', ['a^2+b^2', '0'], ['Re', 'Im'])),
      step('החלק המדומה התאפס. השלימו את |z|² לפי הגדרת הערך המוחלט, וזהו מדוע החישוב מוכיח טענה כללית.',
        'The imaginary part vanished. Supply |z|² from the definition of modulus and explain why this proves a general identity.',
        expression('|z|² =', 'ab', ['a^2+b^2']),
        selection(w('הצדקת השוויון לכל z', 'Justification for every z'), 'arbitrary', [
          option('example', 'השוויון נכון עבור z = i', 'It holds for z = i'),
          option('arbitrary', 'הרכיבים חושבו עבור a,b ממשיים שרירותיים, והם זהים בשני האגפים', 'The two sides have matching components for arbitrary real a,b'),
          option('positive', 'לשני מספרים עם אותו ערך מוחלט יש אותם רכיבים', 'Equal moduli imply equal components')])),
    ],
  },
  {
    id: 'les1-inverse-proof', lesson: 1, concept: 'inv_eq_cconj_div',
    title: w('בנו ואמתו את ההפכי של מספר מרוכב כללי', 'Construct and verify a general complex inverse'),
    context: w('נתון z = a + bi ≠ 0. חפשו w = (u + vi)/D המקיים zw = 1 באמצעות הצמוד. תנו ביטויים במשתנים a,b.',
      'Let z = a + bi ≠ 0. Use the conjugate to construct w = (u + vi)/D satisfying zw = 1. Give expressions in a,b.'),
    steps: [
      step('בחרו את הצמוד למונה ואת ריבוע הערך המוחלט למכנה. נמקו מדוע מותר לחלק בו.',
        'Use the conjugate as numerator and the squared modulus as denominator. Justify division.',
        expression('w = (u + vi)/D', 'ab', ['a', '-b', 'a^2+b^2'], ['u', 'v', 'D']),
        selection(w('מדוע D שונה מאפס?', 'Why is D nonzero?'), 'sum', [
          option('both', 'שני הרכיבים של כל מספר מרוכב שונה מאפס חייבים להיות שונים מאפס', 'Both components of a nonzero complex number must be nonzero'),
          option('sum', 'לפחות רכיב אחד שונה מאפס, ולכן סכום ריבועי הרכיבים חיובי', 'At least one component is nonzero, so the sum of their real squares is positive'),
          option('conj', 'הצמוד של כל מספר הוא חיובי', 'Every conjugate is positive')])),
      step('בדקו את המועמד. כתבו את רכיבי המונה של zw לפני החלוקה ב־D, ואז את הרכיבים אחרי החלוקה. כך מתקבל הניטרלי לכפל.',
        'Check the candidate. Give the numerator components of zw before division by D, then the components after division. The result must be the multiplicative identity.',
        expression('z(u + vi)', 'ab', ['a^2+b^2','0'], ['Re','Im']), expression('zw', 'ab', ['1','0'], ['Re','Im'])),
    ],
  },
];
