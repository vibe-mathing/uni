import { words as w, step, selection, grid } from './game/workbook-items.js';
import { expression } from './game/field-sheets.js';
import { earlyContent } from './early-lessons.js';

const choose = (he,en,correct,options) => selection(w(he,en),correct,
  options.map(([value,he,en]) => ({value,label:w(he,en)})));
const guided = (he,en,answer,formula,reasonHe,reasonEn) => ({
  ...step(he,en,answer), worked:{formula,reason:w(reasonHe,reasonEn)},
});

// Use a separate polynomial variable for the primed quotient in this answer.
const difference = expression('r − r′ =','nqt',['n*(t-q)']);
const remainderDifference = {...difference, example:[['n·(q′−q)']], check([input]) {
  const s = String(input ?? '').trim().replace(/['’]/g,'′').replace(/^r\s*[−-]\s*r′\s*=\s*/, '');
  if (/t/i.test(s)) return {index:0,code:'formula'};
  return difference.check([s.replace(/q′/g,'t')]);
}};
export const divisionProof = {
  id:'les2-division-uniqueness',lesson:2,concept:'div_rem_unique',readingProof:true,
  title:w('הוכיחו את יחידות המנה והשארית','Prove uniqueness of the quotient and remainder'),
  context:w('צריך להוכיח שאם (q,r) ו-(q′,r′) הם שני זוגות המקיימים את תנאי הטענה לאותם m,n, אז q = q′ וגם r = r′. יהיו אפוא q,r,q′,r′ שלמים אי-שליליים המקיימים את השוויון ואת חסמי השאריות שלהלן.',
    'We must show that if (q,r) and (q′,r′) satisfy the conditions for the same m,n, then q = q′ and r = r′. Take nonnegative integers q,r,q′,r′ satisfying the equality and bounds below.'),
  formula:'(1)   m = q·n + r = q′·n + r′,   0 ≤ r,r′ < n',
  progressVersion:3,
  migrateProgress(old) {
    // The old second step obtained the same difference with the pairs interchanged.
    const values = {...old.values,'1-0-0':old.values['0-0-0'] ?? ''};
    delete values['0-0-0'];
    const revealed = {...old.revealed,0:old.revealed?.[1],1:old.revealed?.[0]};
    for (const k of Object.keys(revealed)) if (!revealed[k]) delete revealed[k];
    return {...old,values,revealed,step:old.step === 1 ? 0 : old.step};
  },
  steps:[
    guided('היעזרו במשוואה (1) וכתבו את r−r′ כביטוי באמצעות q, q′ ו-n.',
      'Use equation (1) to express r−r′ in terms of q, q′ and n.',remainderDifference,
      'r−r′ = q′·n−q·n = (q′−q)·n','מחסרים q·n+r′ משני האגפים של השוויון q·n+r = q′·n+r′ שבמשוואה (1).','Subtract q·n+r′ from both sides of q·n+r = q′·n+r′ in (1).'),
    guided('אם q = q′, איזה איבר משותף אפשר לחסר משני האגפים של משוואה (1) כדי לקבל r = r′?',
      'If q = q′, which common term can we subtract from both sides of equation (1) to get r = r′?',
      expression(w('האיבר המשותף','Common term'),'qn',['q*n']),
      'q = q′ ⇒ q·n+r = q·n+r′ ⇒ r = r′','אם המנות שוות, גם השאריות שוות. כעת נשלול את האפשרות שהמנות שונות. אם הן שונות נוכל להחליף את שמות הזוגות ולהניח q′ > q.','Equal quotients give equal remainders. It remains to rule out different quotients. If they differ, interchange the pairs if necessary so q′ > q.'),
    guided('איזה חסם תחתון מקבלים להפרש השאריות בהנחה q′ > q, כאשר d = q′−q הוא שלם חיובי?',
      'Which lower bound follows for the difference of remainders if q′ > q and d = q′−q is a positive integer?',
      choose('בחרו חסם ונימוק','Choose a bound and its justification','at-least',[
        ['larger','r−r′ > n כי d > 1 תמיד','r−r′ > n because d always exceeds 1'],
        ['at-least','r−r′ ≥ n כי d ≥ 1','r−r′ ≥ n because d ≥ 1'],
        ['zero','r−r′ = 0 כי השאריות קטנות מ־n','r−r′ = 0 since both remainders are smaller than n']]),
      'q′−q ≥ 1 ⇒ r−r′ ≥ n','ההפרש בין שני שלמים שונים הוא לפחות 1 כאשר מחסרים את הקטן מהגדול.','The larger integer exceeds the smaller by at least one.'),
    guided('איזה אי־שוויון נובע מתחום השאריות, וכיצד הוא מסיים את ההוכחה?',
      'Which inequality follows from the bounds on the remainders, and how does it finish the proof?',
      choose('החסם העליון','Upper bound','upper',[
        ['weak','r−r′ ≤ n, ולכן ייתכן שוויון','r−r′ ≤ n, so equality remains possible'],
        ['upper','r−r′ ≤ r < n, בסתירה לחסם התחתון','r−r′ ≤ r < n, contradicting the lower bound'],
        ['ordered','r−r′ < 0 כי תמיד r > r′','r−r′ < 0 because r always exceeds r′']]),
      'r′ ≥ 0, r < n ⇒ r−r′ < n ⇒ q = q′ ⇒ r = r′','קיבלנו חסמים סותרים כאשר המנות שונות. לכן המנות שוות, והמקרה הראשון נותן את שוויון השאריות.','The bounds contradict each other if the quotients differ. The quotients are equal and the first case then gives equal remainders.'),
  ],
};

export const primeFactors = {
  id:'les2-prime-factors', lesson:2, concept:'prime_factorization_exists',
  title:w('אילו מחלקים אפשר לבנות מהפירוק של 84?','Which divisors can you build from the prime factors of 84?'),
  context:w('נפרק את 84 לראשוניים. אחר כך נבדוק אילו מכפלות של הראשוניים האלה מחלקות את 84.','Factor 84 into primes. Then determine which products of those primes divide 84.'),
  steps:[
    step('כתבו את המעריך של כל גורם בפירוק 84 = 2ᵘ·3ᵛ·7ʷ.','Give the exponent of each prime in 84 = 2ᵘ·3ᵛ·7ʷ.',grid('(u,v,w)',[[2,1,1]],['u','v','w'])),
    step('אם 12 מחלק את 84, מצאו עד שמוכיח זאת. מדוע 18 אינו מחלק את 84?','Supply a witness that 12 divides 84. Why does 18 fail to divide 84?',
      grid('84 = q·12',[[7]]),choose('בחרו נימוק','Choose a reason','multiplicity',[
        ['large','18 גדול מ־12','18 exceeds 12'],['multiplicity','18 מכיל שני גורמים של 3, וב־84 יש רק אחד','18 contains two factors of 3, whereas 84 has only one'],['prime','כל מחלק חייב להיות ראשוני','Every divisor must be prime']])),
  ],
};
const tables = earlyContent[2].matrices['tables of ℤ₅/zn5_inverses'];
function tableGrid(key,sign) {
  const [head,...body] = tables[key];
  return grid(sign,body.map(row => row.slice(1)),head.slice(1),body.map(row => row[0]));
}
export const residueTables = {
  id:'les2-five-tables',lesson:2,concept:'zn5_inverses',title:w('מלאו את לוחות ℤ₅','Fill the tables of ℤ₅'),
  context:w('השתמשו בנציגים 0,1,2,3,4. בכל תא חשבו את הפעולה בין תווית השורה לתווית העמודה.','Use representatives 0,1,2,3,4. In each cell combine the row label with the column label.'),
  steps:[
    step('השלימו את לוח החיבור.','Complete the addition table.',tableGrid('a + b','⊕')),
    step('השלימו את לוח הכפל.','Complete the multiplication table.',tableGrid('a·b','⊙')),
    step('מצאו בכל שורה שאינה שורת האפס את העמודה שבה מופיע 1. כתבו את ההופכיים של ארבעת האיברים.','In each nonzero row find the column containing 1. Enter the four multiplicative inverses.',grid('a⁻¹',[[1,3,2,4]],['a = 1','a = 2','a = 3','a = 4'])),
  ],
};

export const fermatProof = {
  id:'les2-fermat-proof',lesson:2,concept:'fermat_little',readingProof:true,
  title:w('בנו את הוכחת משפט פרמה הקטן','Build the proof of Fermat’s little theorem'),
  context:w('יהי p ראשוני ויהי a איבר שונה מאפס ב־ℤₚ. נעבוד בשדה הזה. נסמן ב־c את מכפלת כל האיברים 1 עד p−1. נשתמש ברשימת הכפולות של a שכבר בנינו כדי למצוא את a בחזקת p−1.',
    'Let p be prime and let a be nonzero in ℤₚ. Work in that field and write c for the product from 1 to p−1. Use the list of multiples of a from the preceding proof to determine its (p−1)st power.'),
  formula:'c = 1 ⊙ 2 ⊙ ⋯ ⊙ (p−1)',
  steps:[
    guided('מדוע מכפלת הרשימה 1⊙a,…,(p−1)⊙a שווה ל־c?',
      'Why is the product of 1⊙a,…,(p−1)⊙a equal to c?',
      choose('הצדקת השוויון','Justification','permutation',[
        ['length','בשתי הרשימות אותו מספר איברים','The lists have the same length'],
        ['permutation','אלה אותם איברים, כל אחד פעם אחת, עד כדי סדר','They contain the same elements, each once, possibly reordered'],
        ['same','כל כפולה i⊙a שווה ל־i','Every i⊙a equals i']]),
      '(1⊙a) ⊙ (2⊙a) ⊙ ⋯ ⊙ ((p−1)⊙a) = c','בשלבים 3 ו־4 ראינו שכפל ב־a מסדר מחדש את כל האיברים השונים מאפס. חילוף וקיבוץ שומרים על המכפלה.','Steps 3 and 4 showed that multiplication by a permutes all nonzero residues. Commutativity and associativity preserve their product.'),
    guided('אספו את כל הגורמים a במכפלה. איזה מעריך יש לחזקה המתקבלת? כתבו ביטוי במשתנה p.',
      'Collect the factors a. What is the exponent of the resulting power? Enter an expression in p.',
      expression(w('המעריך','Exponent'),'p',['p-1']),
      'c ⊙ aᵖ⁻¹ = c','יש 2·(p−1) גורמים לפני האיסוף. p−1 גורמים נותנים את c, ו־p−1 העותקים של a נותנים את החזקה.','Before regrouping there are 2·(p−1) factors. Half form c and the p−1 copies of a form the power.'),
    guided('מדוע יש ל־c הפכי בשדה ℤₚ?', 'Why does c have an inverse in ℤₚ?',
      choose('קיום ההפכי','Existence of the inverse','nonzero',[
        ['factorial','כל עצרת שווה ל־1 בשדה','Every factorial equals one in a field'],
        ['count','מפני שלשדה p איברים בלבד','Because the field has only p elements'],
        ['nonzero','כל גורם שונה מאפס, ובשדה אין מחלקי אפס','Every factor is nonzero and a field has no zero divisors']]),
      'c ≠ 0','גורם ראשון שונה מאפס. בכל כפל נוסף מכפלת שני איברים שונים מאפס שוב שונה מאפס. לכן גם המכפלה כולה שונה מאפס ויש לה הפכי.','The first factor is nonzero. At each multiplication the product of two nonzero elements stays nonzero. Thus the entire product is invertible.'),
    guided('כתבו את 1 כמכפלה של c וההפכי שלו. באיזה חוק משתמשים כדי להצמיד את c לחזקה?',
      'Write one as a product of c and its inverse. Which law groups c next to the power?',
      choose('הנימוק','Reason','assoc',[
        ['dist','פילוג','Distributivity'],['assoc','קיבוץ לכפל','Associativity of multiplication'],['cancel','צמצום לחיבור','Additive cancellation']]),
      'aᵖ⁻¹ = 1⊙aᵖ⁻¹ = (c⁻¹⊙c)⊙aᵖ⁻¹ = c⁻¹⊙(c⊙aᵖ⁻¹)','השתמשנו בניטרלי לכפל, בהפכי ובחילוף כדי לכתוב c⁻¹⊙c = 1, ואז בקיבוץ.','Use the multiplicative identity, the inverse axiom and commutativity to write c⁻¹⊙c = 1, then apply associativity.'),
    guided('הציבו את השוויון משלב 2. לאיזה איבר שווה כעת החזקה?', 'Substitute the equality from step 2. Which element equals the power?',
      grid('aᵖ⁻¹ =',[[1]]),
      'c⁻¹⊙(c⊙aᵖ⁻¹) = c⁻¹⊙c = 1','ההצבה מחזירה את מכפלת c בהפכי שלו. כך הוכחנו את המשפט לכל a שונה מאפס.','Substitution leaves the product of c and its inverse. This proves the theorem for every nonzero a.'),
  ],
};
