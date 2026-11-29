import { words, grid, step, choice, selection } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';
import { number } from './game/gaussian.js';

const residues = [0,1];
function zeroDivisors(values) {
  const mod = [];
  for (let i=0; i<2; i++) {
    try {
      const integer = BigInt(number(values[i]));
      mod.push((integer % 12n + 12n) % 12n);
    } catch { return {index:i,code:'value'}; }
    if (mod[i] === 0n) return {index:i,code:'value'};
  }
  return mod[0]*mod[1] % 12n === 0n ? null : {index:1,code:'value'};
}
export const earlyPractice = [
  {id:'les1-residue-fields',lesson:1, title:words('בדיקת שדה בעזרת טבלאות','Testing the field axioms with tables'),
    steps:[step('השלימו את טבלאות החיבור והכפל של ℤ₂ לפי שאריות בחלוקה ל־2.',
      'Complete the addition and multiplication tables of ℤ₂ using residues modulo 2.',
      grid('a + b',[[0,1],[1,0]],residues,residues),grid('a·b',[[0,0],[0,1]],residues,residues)),
    step('ב־ℤ₂ מצאו את ההפכי של האיבר היחיד ששונה מאפס. ב־ℤ₁₂ חשבו 3·4 וקבעו אילו מהמערכות הן שדות.',
      'Find the inverse of the only nonzero element in ℤ₂. Compute 3·4 in ℤ₁₂ and decide which systems are fields.',
      grid('1⁻¹ ∈ ℤ₂',[[1]]),grid('3·4 ∈ ℤ₁₂',[[0]]),choice(words('ℤ₂ שדה','ℤ₂ is a field'),true),choice(words('ℤ₁₂ שדה','ℤ₁₂ is a field'),false)),
    step('הסבירו מדוע חוקי הקיבוץ והפילוג מתקיימים ב־ℤ₂, ותנו זוג איברים שונים מאפס שמכפלתם אפס ב־ℤ₁₂.',
      'Explain associativity and distributivity in ℤ₂ and give two nonzero residues whose product is zero in ℤ₁₂.',
      selection(words('מדוע החוקים תקפים?', 'Why do the laws hold?'),'residue',[
        {value:'size',label:words('כי בקבוצה יש שני איברים','Because there are two elements')},
        {value:'residue',label:words('החוקים מתקיימים בשלמים ולקיחת שארית משמרת סכום ומכפלה','The laws hold for integers and reduction modulo 2 preserves sums and products')},
        {value:'unit',label:words('כי 1 הוא איבר יחידה','Because 1 is a multiplicative identity')}]),
      {...grid('a·b = 0',[[0,0]],['a','b']),example:[[3,4]],check:zeroDivisors})]},
  {id:'les1-complex-identities',lesson:1,title:words('האפס, היחידה והנגדי במרוכבים','Zero, one and negatives in ℂ'),
    context:words('יהי z = a + b·i עבור a,b ממשיים.', 'Let z = a + b·i for real a,b.'),
    steps:[step('כתבו את החלק הממשי והחלק המדומה של הניטרלי לחיבור, של היחידה לכפל ושל הנגדי של z.',
      'Give the real and imaginary parts of the additive identity, the multiplicative identity and the negative of z.',
      grid('0ℂ',[[0,0]],['Re','Im']),grid('1ℂ',[[1,0]],['Re','Im']),expression('−z','ab',['-a','-b'],['Re','Im'])),
    step('הציבו בנוסחאות החיבור והכפל והשלימו את רכיבי התוצאות.',
      'Use the addition and multiplication formulas to give both coordinates of each result.',
      expression('z + 0ℂ','ab',['a','b'],['Re','Im']),expression('z·1ℂ','ab',['a','b'],['Re','Im']),
      grid('z + (−z)',[[0,0]],['Re','Im']))]},
];
