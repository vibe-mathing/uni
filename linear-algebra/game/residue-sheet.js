import { words, grid, step, choice, ex, selection } from './workbook-items.js';

const option = (value, he, en) => ({value, label: en ? words(he, en) : he});
const pick = (label, correct, ...options) => selection(label, correct, options);
const entry = (label, value) => grid(label, [[value]]);
const exercise = (id, part, context, steps) => ex(id, 2, part, steps, {}, context);

export const residueSheet = [
  exercise('ex2-4b', '4ב', words(
    'יהיו m ו־n שלמים חיוביים. בחילוק של m ב־n מתקבל m = q·n + r, כאשר q שלם אי־שלילי וכן 0 ≤ r < n. הוכיחו בשני הכיוונים כי n מחלק את m אם ורק אם r = 0.',
    'Let m and n be positive integers. Write m = q·n + r with q a nonnegative integer and 0 ≤ r < n. Prove both directions of the equivalence between n dividing m and r = 0.'
  ), [
    step('נניח ש-r = 0. מצאו שלם k ≥ 0 המקיים m = k·n. איזה תנאי ממשפט החילוק עם שארית מאפשר להשתמש בו בהגדרת מחלק?',
      'Assume r = 0. Find an integer k ≥ 0 such that m = k·n. Which condition of division with remainder makes it an admissible quotient in the definition of divisibility?',
      pick('k', 'q', option('r','r'), option('q','q'), option('n','n')),
      // Keep option IDs stable for previously checked steps.
      pick(words('התנאי על המנה', 'Condition on the quotient'), 'positive',
        option('quotient','כל מנה בחילוק עם שארית חיובית','Every division has a positive quotient'),
        option('positive','המנה q היא שלם אי-שלילי','The quotient q is a nonnegative integer'),
        option('bounded','כל שלם קטן מ־n הוא חיובי','Every integer less than n is positive'))),
    step('בכיוון ההפוך, נניח ש-m = k·n עבור שלם k ≥ 0. איזו שארית מתאימה למנה k? איזה משפט קובע שהיא שווה ל-r?',
      'Conversely, suppose m = k·n for an integer k ≥ 0. Enter the remainder that goes with quotient k. Which theorem makes it equal to r?',
      entry('m = k·n + □', 0),
      pick(words('המשפט', 'The theorem'), 'unique',
        option('exists','קיום מנה ושארית','Existence of a quotient and remainder'),
        option('commutes','חוק החילוף לכפל','Commutativity of multiplication'),
        option('unique','יחידות המנה והשארית בתחום הנתון','Uniqueness of the quotient and remainder in the given range'))),
  ]),
  exercise('ex2-4c', '4ג', words(
    'יהיו n, x, y שלמים חיוביים. כתבו x = p·n + r ו־y = q·n + s בחילוק עם שארית, כך ש־0 ≤ r,s < n. הוכיחו שהשארית של x + y בחלוקה ב־n היא r ⊕ s, כאשר ⊕ הוא החיבור ב־ℤₙ.',
    'Let n, x, y be positive integers. Write x = p·n + r and y = q·n + s by division with remainder, so that 0 ≤ r,s < n. Prove that the remainder of x + y modulo n is r ⊕ s, where ⊕ is addition in ℤₙ.'
  ), [
    step('חלקו גם את r + s ב־n וכתבו r + s = c·n + u, כאשר 0 ≤ u < n. מהו u לפי הגדרת החיבור ב־ℤₙ?',
      'Divide r + s by n as well and write r + s = c·n + u, with 0 ≤ u < n. What is u by the definition of addition in ℤₙ?',
      pick('u', 'sum', option('usual','r + s'), option('sum','r ⊕ s'), option('product','r ⊙ s'))),
    step('הציבו את שלושת הפירוקים ב־x + y. מהו המקדם השלם האי־שלילי של n? כיצד מסיקים שהאיבר הנותר u, המקיים 0 ≤ u < n, הוא השארית?',
      'Substitute all three decompositions into x + y. What is the nonnegative integer coefficient of n? Why is the remaining term u, which satisfies 0 ≤ u < n, the remainder?',
      pick('x + y = (□)·n + u', 'carry', option('omit','p + q'), option('subtract','p + q − c'), option('carry','p + q + c')),
      pick(words('מדוע זו השארית?', 'Why is this the remainder?'), 'unique',
        option('positive','כל מחובר חיובי הוא שארית','Every positive summand is a remainder'),
        option('unique','לפי יחידות החילוק עם שארית','By uniqueness of division with remainder'),
        option('small','הסכום r + s תמיד קטן מ־n','The sum r + s is always less than n'))),
  ]),
  exercise('ex2-4d', '4ד', words(
    'הוכיחו שלכל מספר טבעי m השארית של m² בחלוקה ב־4 היא 0 או 1. האם ייתכן ש־m² = 4k + 3 עבור שלם k ≥ 0?',
    'Prove that every natural number m has m² congruent to 0 or 1 modulo 4. Can m² equal 4k + 3 for any integer k ≥ 0?'
  ), [
    step('נסמן ב־r את השארית של m בחלוקה ב־4. לפי הכלל לשארית של מכפלה, השארית של m² היא r ⊙ r ב־ℤ₄. חשבו אותה לכל r אפשרי.',
      'Let r be the remainder of m modulo 4. By the product rule for remainders, the remainder of m² is r ⊙ r in ℤ₄. Compute it for each possible r.',
      {label:'r ⊙ r', rows:[0,1,2,3], columns:['r² mod 4'], entries:[[0],[1],[0],[1]]}),
    step('חשבו את השארית של 4k + 3 לכל שלם k ≥ 0. השוו אותה לכל הערכים בטבלה והכריעו אם השוויון אפשרי.',
      'Find the remainder of 4k + 3 for any integer k ≥ 0. Compare it with all entries of your table and decide whether the equality is possible.',
      entry('(4k + 3) mod 4', 3),
      choice(words('ייתכנו m ו־k שעבורם m² = 4k + 3', 'There can be m and k with m² = 4k + 3'), false)),
  ]),
  exercise('ex2-5f', '5ו', words(
    'מצאו את כל האיברים a ב־ℤ₈ המקיימים a ⊙ a = 1. בתרגיל 1 הוכחתם שבשדה, אם a² = 1 אז a = 1 או a = −1. הסבירו כיצד התוצאות מתיישבות.',
    'Find every a in ℤ₈ satisfying a ⊙ a = 1. In Sheet 1 you proved that in a field, a² = 1 implies a = 1 or a = −1. Explain how the two results fit together.'
  ), [
    step('חשבו את ריבועו של כל נציג מודולו 8. הזינו נציגים בין 0 ל־7.',
      'Square each representative modulo 8. Enter representatives between 0 and 7.',
      {label:'a ⊙ a', rows:[0,1,2,3,4,5,6,7], columns:['a² mod 8'], entries:[[0],[1],[4],[1],[0],[1],[4],[1]]}),
    step('בחרו את קבוצת הפתרונות המלאה. בדקו את המקרה a = 3 באמצעות פירוק ההפרש a² − 1 לשני גורמים ב־ℤ₈.',
      'Choose the complete solution set. For a = 3, factor the difference a² − 1 and compute both factors and their product in ℤ₈.',
      pick('a ⊙ a = 1', 'odd', option('signs','{1, 7}'), option('extra','{3, 5}'), option('odd','{1, 3, 5, 7}'), option('nonzero','{1, 2, 3, 4, 5, 6, 7}')),
      entry('a − 1', 2), entry('a + 1', 4), entry('(a − 1) ⊙ (a + 1)', 0)),
    step('בשדה, מכפלה שמתאפסת מחייבת שאחד הגורמים יתאפס. מה מראה החישוב שלכם לגבי השימוש במשפט מתרגיל 1 ב־ℤ₈?',
      'In a field, a zero product has a zero factor. What does your calculation show about applying the theorem from Sheet 1 to ℤ₈?',
      pick(words('מסקנה','Conclusion'), 'zero-divisors',
        option('positive','המשפט חל רק על איברים חיוביים','The theorem only applies to positive elements'),
        option('zero-divisors','ב־ℤ₈ יש מחלקי אפס ולכן הנחת השדה אינה מתקיימת','ℤ₈ has zero divisors, so the field hypothesis fails'),
        option('finite','המשפט חל רק על שדות אינסופיים','The theorem only applies to infinite fields'))),
  ]),
];
