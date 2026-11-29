import { words, grid, step, choice } from './workbook-items.js';
import { tutorial, pair, scalar, select } from './tutorial-items.js';
import { expression } from './field-sheets.js';

const field = words('עובדים בשדה F.', 'Work in a field F.');
const quadratic = words('נסמן K = {a + b√2 | a,b ∈ ℚ}, עם החיבור והכפל הממשיים.', 'Let K = {a + b√2 | a,b ∈ ℚ}, with real addition and multiplication.');
const ex = (n, he, en, context, steps, matrices) => ({
  ...tutorial(1,n,he,en,context,steps,matrices), lesson:n === 11 || n === 12 ? 2 : 1,
});
const six = [0,1,2,3,4,5];
const elements = ['0','1','a','b'];
const table = (symbol,rows) => [[symbol,...elements],...rows.map((row,i)=>[elements[i],...row.split('')])];
const addition = table('+',['01ab','10ba','ab01','ba10']);
const multiplication = table('·',['0000','01ab','0ab1','0b1a']);
const changed = table('·',['0000','01ab','0aaa','0bab']);
const element = (label,expected) => select(label,expected,elements.map(v=>[v,v]));
const factors = words('הניחו בשלילה n = rs עם 1 < r,s < n.', 'Suppose for contradiction that n = rs with 1 < r,s < n.');

export const tutorial1 = [
  ex(1,'יחידות האיבר הניטרלי לכפל','Uniqueness of the multiplicative identity',
    words('נניח ש־x ו־y שניהם ניטרליים לכפל בשדה. הוכיחו שהם שווים.', 'Suppose x and y are both multiplicative identities in a field. Prove they coincide.'),[
    step('פשטו את xy בשתי דרכים. השתמשו בכל פעם בניטרליות של האיבר המצוין, והסיקו מה היחס בין x ל־y.',
      'Simplify xy twice using the indicated identity, then compare x and y.',
      expression(words('x ניטרלי','x is an identity'),'xy',['y']),expression(words('y ניטרלי','y is an identity'),'xy',['x']),choice('x = y',true))]),
  ex(2,'שדה המספרים a + b√2','The field of numbers a + b√2',quadratic,[
    step('יהיו x = a + b√2 ו־y = c + d√2. כתבו את זוג המקדמים הרציונליים בכל תוצאה כדי להראות סגירות.',
      'Let x = a + b√2 and y = c + d√2. Give each pair of rational coefficients to establish closure.',
      expression('x + y','abcd',['a+c','b+d'],['1','√2']),expression('xy','abcd',['ac+2bd','ad+bc'],['1','√2'])),
    step('החילוף, הקיבוץ והפילוג מתקיימים כי אלו פעולות ℝ. השלימו את המקדמים של האיברים הניטרליים השונים ושל הנגדי.',
      'Commutativity, associativity and distributivity hold because the operations are those of ℝ. Give the coefficients of both distinct identities and the negative.',
      grid('0, 1',[[0,0],[1,0]],['1','√2'],['0','1']),expression('−x','ab',['-a','-b'],['1','√2'])),
    step('עבור x ≠ 0 כתבו x⁻¹ = (u + v√2)/D לפי כפל בצמוד. אם D = 0 ו־b ≠ 0, מה חייב להיות (a/b)²? אם b = 0, מה היה a? הסבירו מדוע D ≠ 0.',
      'For x ≠ 0 use the conjugate to write x⁻¹ = (u + v√2)/D. If D = 0 and b ≠ 0 what is (a/b)²? If b = 0 what would a be? Justify D ≠ 0.',
      expression('(u,v,D)','ab',['a','-b','a²-2b²'],['u','v','D']),scalar('(a/b)²',2),scalar('a (b = 0)',0),
      select('D ≠ 0','irrational',[['always','כל הפרש ריבועים חיובי','Every difference of squares is positive'],['irrational','√2 אינו רציונלי, ובמקרה b = 0 היינו מקבלים x = 0','√2 is irrational, and b = 0 would give x = 0']]))]),
  ex(3,'שתי הכלות ממש','Two strict inclusions',quadratic,[
    step('הוכיחו ℚ ⊊ K. כתבו q רציונלי בזוג מקדמים והציגו את √2 כעד להכלה ממש. לו √2 = m/n בשבר מצומצם, מה נובע מ־m² = 2n² אחרי שמציבים m = 2k?',
      'Prove ℚ ⊊ K. Represent rational q and the witness √2 by coefficient pairs. If √2 = m/n in lowest terms, what follows from m² = 2n² after setting m = 2k?',
      expression('q','q',['q','0'],['1','√2']),grid('√2',[[0,1]],['1','√2']),
      select('m, n','even',[['odd','שניהם אי־זוגיים','Both odd'],['even','שניהם זוגיים, בסתירה לצמצום','Both even, contradicting lowest terms']])),
    step('הסכום a + b√2 ממשי. כדי להוכיח K ⊊ ℝ נניח √5 = a + b√2. אחרי העלאה בריבוע, מהו המקדם של √2 ומה חייב להיות ab? בדקו את שני המקרים. למספרים 5 ו־5/2 יש מעריך אי־זוגי של 5, ולכן אינם ריבוע רציונלי.',
      'Every a + b√2 is real. For strictness assume √5 = a + b√2. After squaring, give the coefficient of √2 and the forced value of ab. Check both cases. The exponent of 5 in 5 and 5/2 is odd, so neither is a rational square.',
      expression('√2','ab',['2ab']),scalar('ab',0),scalar('a² (b = 0)',5),scalar('b² (a = 0)','5/2'))]),
  ex(4,'יחידות הנגדי לחיבור','Uniqueness of the additive inverse',
    words('נניח ש־x ו־y נגדיים של a. הוכיחו x = y.', 'Suppose x and y are additive inverses of a. Prove x = y.'),[
    step('קבצו את אותו סכום בשתי דרכים ופשטו בכל דרך בעזרת הנגדי והניטרלי.','Group the same sum in two ways and simplify each using the inverse and identity.',
      expression('(x + a) + y','xy',['y']),expression('x + (a + y)','xy',['x']))]),
  ex(5,'טבלת הכפל של ℤ₆','Multiplication in ℤ₆',words('עובדים מודולו 6.','Work modulo 6.'),[
    step('מלאו את כל הטבלה בנציגים 0 עד 5.','Fill the table with residues 0 through 5.',
      grid('·',six.map(a=>six.map(b=>a*b%6)),six,six))]),
  ex(6,'ארבע זהויות בשדה','Four field identities',field,[
    step('א. הראו ש־(−1)a נגדי ל־a. כתבו את המקדם המתקבל בפילוג הפוך ב־a + (−1)a, ואת הסכום לאחר הכפל.',
      'A. Show (−1)a is the negative of a. Factor a out of a + (−1)a. Give the simplified coefficient and sum.',
      scalar('1 + (−1)',0),scalar('a + (−1)a',0)),
    step('ב. כעת כתבו −(a+b) כמכפלה ב־−1. בחרו את המעבר שמוכיח −(a+b) = (−a)+(−b).',
      'B. Write −(a+b) as a product by −1. Choose the step proving −(a+b) = (−a)+(−b).',
      select('−(a+b)','dist',[['swap','a+b = b+a'],['dist','(−1)(a+b) = (−1)a + (−1)b'],['group','(ab)c = a(bc)']])),
    step('ג. הוכיחו (−a)b = a(−b) = −(ab). הוציאו את הגורם −1 בעזרת קיבוץ וחילוף. מהי המכפלה שנותרה בתוך הסוגריים בכל אחד משני האגפים?',
      'C. Prove (−a)b = a(−b) = −(ab). Use associativity and commutativity to factor out −1 in each product. What remains inside the parentheses?',
      expression('(−a)b = (−1)(□)','ab',['ab']),expression('a(−b) = (−1)(□)','ab',['ab'])),
    step('ד. יהיו a,b ≠ 0. השתמשו בהיעדר מחלקי אפס כדי לבדוק קיום של (ab)⁻¹. קבצו את (ab)(b⁻¹a⁻¹) והשלימו את המכפלות. יחידות ההפכי נותנת את הזהות.',
      'D. Let a,b ≠ 0. Use the zero-product property to check existence of (ab)⁻¹. Regroup (ab)(b⁻¹a⁻¹) and fill in the products. Uniqueness of the inverse gives the identity.',
      choice('ab ≠ 0',true),scalar('bb⁻¹',1),scalar('(ab)(b⁻¹a⁻¹)',1))]),
  ex(7,'אם ℤₙ שדה אז n ראשוני','If ℤₙ is a field then n is prime',factors,[
    step('עבור n ≥ 2 קבעו אם הגורמים מתאפסים ב־ℤₙ וחשבו את מכפלתם. בחרו את הסתירה להנחת השדה.',
      'For n ≥ 2 determine whether the factors vanish modulo n and compute their product. Identify the contradiction.',
      choice('r = 0 (mod n)',false),choice('s = 0 (mod n)',false),scalar('rs (mod n)',0),
      select('ℤₙ','zero',[['size','לשדה אין גודל סופי','A field cannot be finite'],['zero','בשדה אין מחלקי אפס','A field has no zero divisors']]))]),
  ex(8,'פתרון משוואה ב־ℤ₅','An equation over ℤ₅',words('פתרו 3x + 3 = 0 ב־ℤ₅.','Solve 3x + 3 = 0 in ℤ₅.'),[
    step('כתבו את אגף ימין אחרי העברת 3 ואת הפתרון, בנציגים 0 עד 4.','Move 3 to the right and give the unique solution using representatives 0–4.',scalar('3x',2),scalar('x',4))]),
  ex(9,'בדיקת שדה בן ארבעה איברים','Verifying a four-element field',
    words('נתונות טבלאות הפעולות של F = {0,1,a,b}. בדקו את כל אקסיומות השדה.', 'Use the two operation tables on F = {0,1,a,b} to verify every field axiom.'),[
    step('בדקו סגירות וחילופיות בכל טבלה. מצאו את האיברים הניטרליים, את הנגדיים ואת ההפכיים.',
      'Check closure and commutativity in both tables. Determine the identities, negatives and inverses.',
      choice(words('בכל תא איבר של F','Every entry belongs to F'),true),choice(words('שתי הטבלאות סימטריות','Both tables are symmetric'),true),
      element('0ᶠ','0'),element('1ᶠ','1'),...elements.map(v=>element('−'+v,v)),...['1','a','b'].map((v,i)=>element(v+'⁻¹',['1','b','a'][i]))),
    step('בדקו קיבוץ ופילוג באמצעות הטבלאות. לכל אחת משלוש הזהויות עברו על כל השלשות הסדורות (x,y,z). כמה שלשות יש, ובכמה מהן האגפים שונים בכל בדיקה?',
      'Use the tables to check associativity and distributivity over every ordered triple (x,y,z). How many triples are there and how many failures occur for each identity?',
      scalar('|F³|',64),scalar('(x+y)+z ≠ x+(y+z)',0),scalar('(xy)z ≠ x(yz)',0),scalar('x(y+z) ≠ xy+xz',0),choice(words('F שדה','F is a field'),true))],{'+':addition,'·':multiplication}),
  ex(10,'החלפת טבלת הכפל','Changing the multiplication table',
    words('החיבור כמו בשאלה 9. טבלת הכפל השתנתה. האם המבנה עדיין שדה?', 'Addition is as in question 9. Multiplication has changed. Is this still a field?'),[
    step('בדקו אם 1 מופיע בשורת הכפל של a. האם ל־a יש הופכי, והאם מתקבל שדה?',
      'Examine the multiplication row for a. Does it contain 1, does a have an inverse and is this a field?',
      choice('1 ∈ {ay | y ∈ F}',false),choice('a⁻¹ ∈ F',false),choice(words('F שדה','F is a field'),false))],{'+':addition,'·':changed}),
  ex(11,'מציין חיובי הוא ראשוני','Positive characteristic is prime',
    words('יהי n המציין החיובי של שדה. נניח n = rs עם 1 < r,s < n. כתבו [k] לסכום k עותקים של 1.', 'Let n be the positive characteristic of a field. Assume n = rs with 1 < r,s < n. Write [k] for k copies of 1 added together.'),[
    step('מדוע n ≠ 1? השתמשו במינימליות של n עבור שני הגורמים. חשבו את [r][s] בעזרת פילוג והסיקו סתירה.',
      'Why is n ≠ 1? Apply minimality to the two factors. Compute [r][s] by distributivity and deduce a contradiction.',
      choice('1 = 0',false),choice('[r] = 0',false),choice('[s] = 0',false),scalar('[r][s] = [rs]',0),
      select('n','prime',[['even','n חייב להיות זוגי','n must be even'],['prime','מכפלת איברים שאינם אפס אינה אפס, ולכן n ראשוני','Nonzero field elements have nonzero product, so n is prime']]))]),
  ex(12,'מציין אפס ושיכון הרציונליים','Characteristic zero and embedding the rationals',
    words('הוכיחו char(F) = 0 אם ורק אם קיים שיכון ι של ℚ בשדה F. נסמן [m] = m·1 עבור מספר שלם m.', 'Prove char(F) = 0 exactly when ℚ embeds in F. Write [m] = m·1 for each integer m.'),[
    step('נניח שהמציין אפס. אם b ≠ 0 מה ידוע על [b]? בנו את ι(a/b). מדוע שתי הצגות a/b = c/d נותנות אותה תמונה?',
      'Assume characteristic zero. If b ≠ 0 what do we know about [b]? Construct ι(a/b). Which identity makes the definition independent of the representative?',
      choice('[b] ≠ 0',true),select('ι(a/b)','fraction',[['reverse','[b][a]⁻¹'],['fraction','[a][b]⁻¹'],['subtract','[a]−[b]']]),
      select('a/b = c/d','cross',[['same','a = c'],['cross','ad = bc ⇒ [a][d] = [b][c]']])),
    step('חשבו את המונה המשותף לחיבור ולכפל מעל המכנה bd, וכך בדקו שימור פעולות. אם ι(a/b) = 0 מהו a? זה מוכיח שהגרעין אפס ושההעתקה חד־חד־ערכית.',
      'Over denominator bd write the numerators for addition and multiplication to verify preservation of operations. If ι(a/b) = 0 what is a? This gives trivial kernel and injectivity.',
      expression('a/b + c/d','abcd',['ad+bc']),expression('(a/b)(c/d)','abcd',['ac']),scalar('a',0)),
    step('בכיוון ההפוך, ι(1) שונה מאפס ומקיים ι(1)² = ι(1). מצאו את ערכו. לו המציין היה n > 0, חשבו את ι(n) וקבעו איזו תכונה הייתה מופרת.',
      'Conversely, ι(1) is nonzero and satisfies ι(1)² = ι(1). Determine it. If the characteristic were n > 0, find ι(n) and identify the contradiction.',
      scalar('ι(1)',1),scalar('ι(n)',0),select('ι(n) = ι(0)','injective',[['onto','על','Surjectivity'],['injective','חד־חד־ערכיות, כי n ≠ 0 ב־ℚ','Injectivity, since n ≠ 0 in ℚ']]))]),
  ex(13,'כפל רכיב־רכיב במרוכבים','Componentwise multiplication on ℂ',
    words('החליפו את הכפל הרגיל בפעולה (a+bi) ⊙ (c+di) = ac + bd·i. האם זה שדה?', 'Replace the usual product by (a+bi) ⊙ (c+di) = ac + bd·i. Is the result a field?'),[
    step('חשבו את מכפלת שני האיברים השונים מאפס 1 ו־i, והכריעו לפי התוצאה.', 'Multiply the two nonzero elements 1 and i and use the result to decide.',
      pair('1 ⊙ i',0,0),choice(words('מתקבל שדה','The structure is a field'),false))]),
  ex(14,'מנה, צמוד וערך מוחלט','A quotient, its conjugate and modulus',words('נתון z = (5 + 2i)/(2 − 3i).','Let z = (5 + 2i)/(2 − 3i).'),[
    step('כתבו z = a + bi, ואת הצמוד שלו. הזינו את החלקים הממשי והמדומה כסדרם.', 'Write z = a + bi and give its conjugate. Enter real and imaginary parts in order.',
      pair('z','4/13','19/13'),pair('conj(z)','4/13','-19/13')),
    step('מצאו את הערך המוחלט באמצעות המספר שמתחת לשורש החיובי.', 'Give the modulus by entering the radicand of its positive square root.',scalar('|z| = √□','29/13'))]),
];
