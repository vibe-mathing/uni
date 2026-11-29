import { sqrtProof } from './sqrt-proof.js';
import { pivotProof, equivalenceProof } from './private-proofs-3.js';
import { readPivots, gaussianProof, uniquenessProof } from './private-proofs-4.js';
import { rowActionProof, criteriaProof, oneSidedProof, lecture5Exercises } from './private-proofs-5.js';
import { decompositionProof, normalProof, traceProof } from './private-proofs-6.js';
import { divisionProof, fermatProof, primeFactors, residueTables } from './private-proofs-2.js';
import { words as w, step, selection } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';

const option = (value, he, en) => ({value, label: w(he, en)});

export const lectureProofWorkbooks = [
  sqrtProof,
  divisionProof, fermatProof, primeFactors, residueTables,
  pivotProof, equivalenceProof,
  readPivots, gaussianProof, uniquenessProof,
  rowActionProof, criteriaProof, oneSidedProof, ...lecture5Exercises,
  decompositionProof, normalProof, traceProof,
  {
    id: 'les1-conjugate-proof', lesson: 1, concept: 'mul_cconj',
    title: w('הוכיחו שמכפלה בצמוד שווה לריבוע הערך המוחלט', 'Prove the conjugate-product identity'),
    context: w('יהיו a,b ממשיים ויהי z = a + b·i. הוכיחו לכל a,b את הזהות z · z̄ = |z|² בעזרת נוסחת הכפל.',
      'Let a,b be real and z = a + b·i. Starting from the product formula, prove z · z̄ = |z|² for arbitrary a,b.'),
    steps: [
      step('נסמן את הצמוד ב־c + d·i. כתבו את שני המקדמים הדרושים להצבה בנוסחת הכפל.',
        'Write the conjugate as c + d·i. Supply the coefficients to substitute in the product formula.',
        expression('z̄ = c + d·i', 'ab', ['a', '-b'], ['c', 'd'])),
      step('הציבו ב־a·c − b·d וב־a·d + b·c. כתבו את שני רכיבי המכפלה לאחר ההצבה.',
        'Substitute into a·c − b·d and a·d + b·c. Give both components of the product after substitution.',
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
    context: w('נתון z = a + b·i ≠ 0. חפשו w = (u + v·i)/D המקיים z·w = 1 באמצעות הצמוד. תנו ביטויים במשתנים a,b.',
      'Let z = a + b·i ≠ 0. Use the conjugate to construct w = (u + v·i)/D satisfying z·w = 1. Give expressions in a,b.'),
    steps: [
      step('בחרו את הצמוד למונה ואת ריבוע הערך המוחלט למכנה. נמקו מדוע מותר לחלק בו.',
        'Use the conjugate as numerator and the squared modulus as denominator. Justify division.',
        expression('w = (u + v·i)/D', 'ab', ['a', '-b', 'a^2+b^2'], ['u', 'v', 'D']),
        selection(w('מדוע D שונה מאפס?', 'Why is D nonzero?'), 'sum', [
          option('both', 'שני הרכיבים של כל מספר מרוכב שונה מאפס חייבים להיות שונים מאפס', 'Both components of a nonzero complex number must be nonzero'),
          option('sum', 'לפחות רכיב אחד שונה מאפס, ולכן סכום ריבועי הרכיבים חיובי', 'At least one component is nonzero, so the sum of their real squares is positive'),
          option('conj', 'הצמוד של כל מספר הוא חיובי', 'Every conjugate is positive')])),
      step('בדקו את המועמד. כתבו את רכיבי המונה של z·w לפני החלוקה ב־D, ואז את הרכיבים אחרי החלוקה. כך מתקבל הניטרלי לכפל.',
        'Check the candidate. Give the numerator components of z·w before division by D, then the components after division. The result must be the multiplicative identity.',
        expression('z(u + v·i)', 'ab', ['a^2+b^2','0'], ['Re','Im']), expression('zw', 'ab', ['1','0'], ['Re','Im'])),
    ],
  },
];
