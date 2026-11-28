import { words, grid, step, choice } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';
const residues = [0,1];
export const earlyPractice = [
  {id:'les1-residue-fields',lesson:1, title:words('בדיקת שדה בעזרת טבלאות','Testing the field axioms with tables'),
    steps:[step('השלימו את טבלאות החיבור והכפל של ℤ₂ לפי שאריות בחלוקה ל־2.',
      'Complete the addition and multiplication tables of ℤ₂ using residues modulo 2.',
      grid('a + b',[[0,1],[1,0]],residues,residues),grid('ab',[[0,0],[0,1]],residues,residues)),
    step('ב־ℤ₂ מצאו את ההפכי של האיבר היחיד ששונה מאפס. ב־ℤ₁₂ חשבו 3·4 וקבעו אילו מהמערכות הן שדות.',
      'Find the inverse of the only nonzero element in ℤ₂. Compute 3·4 in ℤ₁₂ and decide which systems are fields.',
      grid('1⁻¹ ∈ ℤ₂',[[1]]),grid('3·4 ∈ ℤ₁₂',[[0]]),choice(words('ℤ₂ שדה','ℤ₂ is a field'),true),choice(words('ℤ₁₂ שדה','ℤ₁₂ is a field'),false))]},
  {id:'les1-complex-identities',lesson:1,title:words('האפס, היחידה והנגדי במרוכבים','Zero, one and negatives in ℂ'),
    context:words('יהי z = a + bi עבור a,b ממשיים.', 'Let z = a + bi for real a,b.'),
    steps:[step('כתבו את החלק הממשי והחלק המדומה של הניטרלי לחיבור, של היחידה לכפל ושל הנגדי של z.',
      'Give the real and imaginary parts of the additive identity, the multiplicative identity and the negative of z.',
      grid('0ℂ',[[0,0]],['Re','Im']),grid('1ℂ',[[1,0]],['Re','Im']),expression('−z','ab',['-a','-b'],['Re','Im']))]},
];
