import { words, grid, step, choice, ex, selection } from './workbook-items.js';

const column = values => values.map(value => [value]);
const vector = (label, values) => grid(label, column(values));
const option = (value, label) => ({value, label});
const realMatrices = words('המטריצות נתונות מעל השדה ℝ.', 'The matrices are over the field ℝ.');
const A = [[1,0,2],[-1,3,1]];
const B = [[2,1,0],[1,1,-1]];
const C = [[1,2],[0,1],[3,-1]];
const law = words('הנימוק למעבר', 'Reason for this step');
const fieldLaws = [
  option('assoc', words('חוק הקיבוץ לכפל', 'Associativity of multiplication')),
  option('dist', words('חוק הפילוג', 'Distributivity')),
  option('comm', words('חוק החילוף לכפל', 'Commutativity of multiplication')),
];
const componentEquality = () => selection(words('מדוע הווקטורים שווים?', 'Why are the vectors equal?'), 'all', [
  option('size', words('יש להם אותו מספר רכיבים', 'They have the same number of coordinates')),
  option('all', words('בכל מקום הרכיבים המתאימים שווים', 'Every pair of corresponding coordinates is equal')),
  option('one', words('יש מקום אחד שבו הרכיבים שווים', 'They agree in one coordinate')),
]);

// These are the statements and numerical data of LinAlg.Ex3.q1_a through q3_c.
export const matrixSheet = [
  ex('ex3-1a',3,'1א',[
    step('חשבו את הסכום ואת המכפלה בסקלר, רכיב אחר רכיב.',
      'Compute the sum and the scalar multiple, coordinate by coordinate.',
      vector('u + v',[3,-1,-1,3]), vector('3u',[3,-6,0,9])),
    step('חשבו את הצירוף של שני הווקטורים.', 'Compute the combination of the two vectors.',
      vector('2u − 3v',[-4,-7,3,6])),
  ],{u:column([1,-2,0,3]),v:column([2,1,-1,0])},words('נתונים וקטורים ב־ℝ⁴.', 'The vectors belong to ℝ⁴.')),

  ex('ex3-1b',3,'1ב',[
    step('חשבו את הסכום ב־ℤ₅⁴. כתבו בכל רכיב נציג בין 0 ל־4.',
      'Add in ℤ₅⁴. In every coordinate use a representative from 0 to 4.',
      vector('u′ + v′',[3,4,4,3])),
    step('חשבו את הצירוף באותו שדה.', 'Compute the combination over the same field.',
      vector('2u′ + 4v′',[0,0,1,1])),
  ],{'u′':column([1,3,0,3]),'v′':column([2,1,4,0])},words('נתונים וקטורים מעל השדה ℤ₅.', 'The vectors are over the field ℤ₅.')),

  ex('ex3-1c',3,'1ג',[
    step('בחרו רכיב i כלשהו. לפי הגדרת החיבור והכפל בסקלר מתקבל α(xᵢ + yᵢ). בחרו את הרכיב של αx + αy ואת החוק שמעביר אליו.',
      'Fix any coordinate i. By the definitions of addition and scaling the left side gives α(xᵢ + yᵢ). Identify the coordinate of αx + αy and justify the transition.',
      selection('(αx + αy)ᵢ','both',[
        option('first','αxᵢ + yᵢ'), option('both','αxᵢ + αyᵢ'), option('second','xᵢ + αyᵢ')]),
      selection(law,'dist',fieldLaws)),
    step('כעת התחילו ברכיב (α + β)xᵢ. מהו הרכיב המתאים של αx + βx, ומה מנמק את השוויון?',
      'Now start with (α + β)xᵢ. What is the corresponding coordinate of αx + βx, and why are they equal?',
      selection('(αx + βx)ᵢ','split',[
        option('split','αxᵢ + βxᵢ'), option('drop','α + βxᵢ'), option('mul','αβxᵢ')]),
      selection(law,'dist',fieldLaws)),
    step('לבסוף התחילו ברכיב (αβ)xᵢ. השלימו את הרכיב של אגף ימין ואת נימוק המעבר. הסיקו את שלושת השוויונות ב־Fⁿ.',
      'Finally start with (αβ)xᵢ. Complete the coordinate on the right and justify the transition. Conclude all three equalities in Fⁿ.',
      selection('(α(βx))ᵢ','nested',[
        option('square','α(βxᵢ²)'), option('add','α(β + xᵢ)'), option('nested','α(βxᵢ)')]),
      selection(law,'assoc',fieldLaws), componentEquality()),
  ],{},words('יהי F שדה. לכל x,y ∈ Fⁿ ולכל α,β ∈ F הוכיחו את שלושת השוויונות α(x + y) = αx + αy, ‏(α + β)x = αx + βx, ‏(αβ)x = α(βx).',
    'Let F be a field. For all x,y ∈ Fⁿ and α,β ∈ F prove α(x + y) = αx + αy, (α + β)x = αx + βx, and (αβ)x = α(βx).')),

  ex('ex3-1d',3,'1ד',[
    step('אם α = 0, החלופה הראשונה במסקנה כבר מתקיימת. נניח מעתה α ≠ 0. קחו מקום i כלשהו וקראו את הנתון αx = 0 באותו מקום.',
      'If α = 0, the first alternative already holds. Assume α ≠ 0. Pick any coordinate i and read the hypothesis αx = 0 in that coordinate.',
      selection(words('מה נותנת הגדרת הכפל בסקלר?', 'What does the definition of scalar multiplication give?'),'product',[
        option('sum','α + xᵢ = 0'), option('product','αxᵢ = 0'), option('equal','α = xᵢ')])),
    step('איזו מסקנה מתקבלת עבור הרכיב הזה, ומאיזו תכונה של שדה?', 'What follows for this coordinate, and by which field property?',
      selection(words('המסקנה', 'Conclusion'),'zero',[option('one','xᵢ = 1'),option('alpha','xᵢ = α'),option('zero','xᵢ = 0')]),
      selection(law,'no-divisors',[
        option('no-divisors',words('בשדה אין מחלקי אפס', 'A field has no zero divisors')),
        option('unit',words('קיום ניטרלי לחיבור', 'Existence of an additive identity')),
        option('comm',words('חוק החילוף לחיבור', 'Commutativity of addition'))])),
    step('קיבלנו זאת לכל i. השלימו את הזיהוי של x ונמקו אותו.',
      'This holds for every i. Identify x and justify the equality.',
      selection('x = ?','zero',[option('unit','(1, …, 1)'),option('zero','(0, …, 0)')]),componentEquality()),
  ],{},words('יהי F שדה, ויהיו α ∈ F ו־x ∈ Fⁿ. הוכיחו שאם αx הוא וקטור האפס, אז α = 0 או ש־x הוא וקטור האפס.',
    'Let F be a field, α ∈ F and x ∈ Fⁿ. Prove that if αx is the zero vector, then α = 0 or x is the zero vector.')),

  ex('ex3-2a',3,'2א',[
    step('חשבו את שתי המטריצות.', 'Calculate both matrices.',
      grid('A + B',[[3,1,2],[0,4,0]]),grid('2A − B',[[0,-1,4],[-3,5,3]])),
    step('לפי סדרי המטריצות, האם הסכום הבא מוגדר?', 'Do the dimensions allow the following sum?',
      choice('A + C',false)),
  ],{A,B,C},realMatrices),

  ex('ex3-2b',3,'2ב',[
    {...step('חשבו את שלוש המכפלות עם A.', 'Calculate the three products with A.',
      vector('Au',[3,3]),vector('Ae₁',[1,-1]),vector('Ae₃',[2,1])),
    matrices:{u:column([1,1,1]),'e₁':column([1,0,0]),'e₃':column([0,0,1])}},
    {...step('חשבו את Cv וקבעו אם Av מוגדרת.', 'Compute Cv and decide whether Av is defined.',
      vector('Cv',[0,-1,7]),choice(words('המכפלה Av מוגדרת','The product Av is defined'),false)),
    matrices:{v:column([2,-1])}},
  ],{A,C},realMatrices),

  ex('ex3-2c',3,'2ג',[
    step('קבעו i כלשהו. השתמשו בהגדרת העמודה ובהגדרות החיבור והכפל בסקלר כדי לקרוא את הרכיב ה־i של הצירוף.',
      'Fix any row i. Use the definition of a column and the coordinate definitions of addition and scaling to expand coordinate i.',
      selection('(x₁c₁ + ⋯ + xₙcₙ)ᵢ','weighted',[
        option('sum','Σⱼ (xⱼ + mᵢⱼ)'), option('same','Σⱼ xᵢmᵢⱼ'), option('weighted','Σⱼ xⱼmᵢⱼ')])),
    step('עברו לצורה שבה מוגדר הרכיב של Mx, בחרו את חוק השדה שמאפשר את המעבר והסיקו שוויון של וקטורים.',
      'Rewrite this sum in the order used in the definition of Mx. Choose the field law and conclude equality of the vectors.',
      selection('(Mx)ᵢ','dot',[option('dot','Σⱼ mᵢⱼxⱼ'),option('sum','Σⱼ (mᵢⱼ + xⱼ)'),option('square','Σⱼ mᵢⱼ²xⱼ')]),
      selection(law,'comm',fieldLaws),componentEquality()),
    step('הציבו x = eⱼ. מה המקדם של העמודה cⱼ, מה המקדם של כל עמודה אחרת, ואיזו עמודה מתקבלת?',
      'Substitute x = eⱼ. Enter the coefficient of cⱼ and that of every other column, then identify the resulting column.',
      grid('cⱼ',[[1]]),grid('cₖ (k ≠ j)',[[0]]),
      selection('Meⱼ = ?','column',[option('zero','0'),option('column','cⱼ'),option('all','c₁ + ⋯ + cₙ')])),
  ],{},words('תהי M מטריצה מסדר m×n מעל שדה F עם עמודות c₁,…,cₙ. לכל x ∈ Fⁿ הוכיחו כי Mx = x₁c₁ + ⋯ + xₙcₙ. הסיקו מהו Meⱼ כאשר ל־eⱼ יש 1 במקום ה־j ואפס בכל מקום אחר.',
    'Let M be an m×n matrix over a field F with columns c₁,…,cₙ. For every x ∈ Fⁿ prove Mx = x₁c₁ + ⋯ + xₙcₙ and deduce Meⱼ, where eⱼ has 1 in position j and zero elsewhere.')),

  ex('ex3-2d',3,'2ד',[
    step('קבעו i כלשהו. לפי הגדרת כפל מטריצה בווקטור, הרכיב של M(x + y) הוא Σⱼ mᵢⱼ(xⱼ + yⱼ). פתחו את הסוגריים בכל מחובר ונמקו.',
      'Fix any row i. The definition of a matrix–vector product gives Σⱼ mᵢⱼ(xⱼ + yⱼ) for this coordinate of M(x + y). Expand each summand and justify the step.',
      selection('mᵢⱼ(xⱼ + yⱼ) = ?','both',[
        option('one','mᵢⱼxⱼ + yⱼ'),option('both','mᵢⱼxⱼ + mᵢⱼyⱼ'),option('mul','mᵢⱼxⱼyⱼ')]),
      selection(law,'dist',fieldLaws)),
    step('קבצו את המחוברים לשני סכומים. בחרו את הביטוי המתקבל ואת הנימוק. לפי הגדרת המכפלה, שני הסכומים הם הרכיבים המתאימים של Mx ושל My.',
      'Group the terms into two sums. Identify the result and justify regrouping. By definition the sums are the corresponding coordinates of Mx and My.',
      selection('(M(x + y))ᵢ = ?','sums',[
        option('product','(Σⱼ mᵢⱼxⱼ)(Σⱼ mᵢⱼyⱼ)'),option('sums','Σⱼ mᵢⱼxⱼ + Σⱼ mᵢⱼyⱼ'),option('minus','Σⱼ mᵢⱼxⱼ − Σⱼ mᵢⱼyⱼ')]),
      selection(law,'regroup',[
        option('regroup',words('חילוף וקיבוץ לחיבור בסכום סופי','Commutativity and associativity of addition in a finite sum')),
        option('inverse',words('קיום הופכי לכפל','Existence of a multiplicative inverse')),
        option('zero',words('כפל באפס','Multiplication by zero'))])),
    step('עבור כפל בסקלר מתקבל Σⱼ mᵢⱼ(αxⱼ). העבירו את α לראש כל מחובר והוציאו אותו מהסכום. הסיקו את שני השוויונות לכל הווקטור.',
      'For scalar multiplication the definition gives Σⱼ mᵢⱼ(αxⱼ). Move α to the front of each summand, then factor it out of the sum. Conclude both vector equalities.',
      selection('mᵢⱼ(αxⱼ) = ?','factor',[option('extra','α(mᵢⱼ + xⱼ)'),option('drop','αmᵢⱼ'),option('factor','α(mᵢⱼxⱼ)')]),
      selection(words('מה מאפשר להעביר את α לראש המחובר?', 'What allows α to move to the front?'),'reorder',[
        option('dist',words('חוק הפילוג','Distributivity')),
        option('reorder',words('חוקי החילוף והקיבוץ לכפל','Commutativity and associativity of multiplication'))]),
      selection(words('מה מנמק את השוויון עם α(Mx)ᵢ?', 'What justifies equality with α(Mx)ᵢ?'),'dist',fieldLaws),
      componentEquality()),
  ],{},words('יהי F שדה. לכל מטריצה M מסדר m×n מעל F, לכל x,y ∈ Fⁿ ולכל α ∈ F הוכיחו כי M(x + y) = Mx + My וכי M(αx) = α(Mx). בכל הסכומים j רץ מ־1 עד n.',
    'For every m×n matrix M over a field F, x,y ∈ Fⁿ and α ∈ F, prove M(x + y) = Mx + My and M(αx) = α(Mx). All sums over j run from 1 to n.')),

  ex('ex3-3a',3,'3א',[
    step('כמה משוואות וכמה נעלמים יש במערכת?', 'How many equations and unknowns does the system have?',
      grid('m',[[3]]), grid('n',[[4]])),
    step('כתבו את המערכת בצורה Ax = b באמצעות המטריצה המורחבת. בארבע העמודות הראשונות הזינו את A לפי סדר הנעלמים, ובעמודה האחרונה את b.',
      'Write the system in the form Ax = b by entering its augmented matrix. In the first four columns enter A in variable order and in the last column enter b.',
      grid('[A | b]',[[2,0,-1,4,1],[0,1,1,0,0],[1,-3,0,1,-2]],['x₁','x₂','x₃','x₄','b'])),
    step('קראו את שני האיברים מתוך A.', 'Read the two entries of A.', grid('a₁₃',[[-1]]), grid('a₂₂',[[1]])),
    {...step('לכל וקטור נתון חשבו את המכפלה ב־A והשוו ל־b. סמנו אם הווקטור פותר את המערכת.',
      'Multiply A by each given vector and compare with b. Indicate whether the vector solves the system.',
      vector('As',[1,0,-2]),choice(words('s פתרון','s is a solution'),true),
      vector('As′',[2,0,1]),choice(words('s′ פתרון','s′ is a solution'),false)),
    matrices:{s:column([2,1,-1,-1]),'s′':column([1,0,0,0])}},
  ],{},words('נתונה מערכת מעל ℝ. המשוואה הראשונה היא 2x₁ − x₃ + 4x₄ = 1, השנייה היא x₂ + x₃ = 0, והשלישית היא x₁ − 3x₂ + x₄ = −2.',
    'Work over ℝ with these three equations in order: 2x₁ − x₃ + 4x₄ = 1, x₂ + x₃ = 0, and x₁ − 3x₂ + x₄ = −2.')),

  ex('ex3-3b',3,'3ב',[
    step('כתבו את שתי המשוואות של Ax = b במפורש, לפי סדר השורות. אפשר להקליד x1, x2, x3.',
      'Write out the two equations of Ax = b in row order. You may type x1, x2, x3.',
      {label:words('משוואה ראשונה','First equation'),equationRow:['1','0','-2','5']},
      {label:words('משוואה שנייה','Second equation'),equationRow:['0','3','1','-1']}),
  ],{A:[[1,0,-2],[0,3,1]],b:column([5,-1])},words('נתונה מערכת מהצורה Ax = b מעל השדה ℝ.', 'Consider the system Ax = b over the field ℝ.')),

  ex('ex3-3c',3,'3ג',[
    {...step('מצאו את המקדמים המקיימים αu + βv = b.', 'Find the coefficients satisfying αu + βv = b.',grid('α',[[1]]),grid('β',[[2]])),
    matrices:{b:column([3,0,1])}},
    {...step('כעת נדרוש αu + βv = d. אילו ערכים כופות המשוואה הראשונה והמשוואה השנייה על המקדמים?',
      'Now require αu + βv = d. Which coefficients are forced by the first and second equations?',
      grid('α',[[1]]),grid('β',[[2]])),matrices:{d:column([3,0,2])}},
    {...step('עבור המקדמים שמצאתם, חשבו את הרכיב השלישי והשוו אותו לרכיב הדרוש. לפי ההשוואה, קבעו אם קיימים מקדמים הפותרים את שלוש המשוואות.',
      'With those forced coefficients, compute the third coordinate and compare it with the required value. Decide whether any coefficients can satisfy all three equations.',
      grid('(αu + βv)₃',[[1]]),grid('d₃',[[2]]),choice(words('קיימים α,β כך ש־αu + βv = d','There exist α,β with αu + βv = d'),false)),matrices:{d:column([3,0,2])}},
  ],{u:column([1,2,1]),v:column([1,-1,0])},words('נתונים u,v ∈ ℝ³. חפשו צירופים עם מקדמים α,β ∈ ℝ.', 'Given u,v ∈ ℝ³, look for combinations with coefficients α,β ∈ ℝ.')),
];
