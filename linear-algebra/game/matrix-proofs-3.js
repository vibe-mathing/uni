import { words } from './workbook-items.js';

const coordinates = words('הגדרת הפעולות על n־יות לפי רכיבים', 'Coordinate definitions of the operations on tuples');
const matrixAddition = words('הגדרת כפל מטריצה ב־n־ייה וחיבור לפי רכיבים', 'Matrix–vector multiplication and coordinatewise addition');
const matrixScaling = words('הגדרת כפל מטריצה ב־n־ייה וכפל בסקלר לפי רכיבים', 'Matrix–vector multiplication and coordinatewise scaling');
const fieldLaws = {
  field_mul_add: words('חוק הפילוג בשדה', 'Distributivity in the field'),
  field_add_mul: words('חוק הפילוג מימין בשדה', 'Right distributivity in the field'),
  field_mul_assoc: words('חוק הקיבוץ לכפל בשדה', 'Associativity of field multiplication'),
};
const vecExt = words('שוויון n־יות לפי כל הרכיבים', 'Equality of tuples by all coordinates');
const chain = words('טרנזיטיביות של השוויון', 'Transitivity of equality');
const arbitraryCoordinate = words(
  'בשורות העוסקות ברכיבים, i הוא אינדקס שרירותי.',
  'In the coordinate equations, i is an arbitrary index.');

const segment = (start, end) => 'eq' + start + end;

function chainsBetween(start, end) {
  if (start === end) return [[]];
  const result = [];
  for (let next = start + 1; next <= end; next++) {
    for (const rest of chainsBetween(next, end)) {
      result.push([segment(start, next), ...rest]);
    }
  }
  return result;
}

// The successive expressions and laws below are the coordinate calculations in Ex3.lean.
// Each interval is a separate equality. Students can prove subchains independently
// and join them, or apply a law to an endpoint of a previously established equality.
function coordinateProof({id, part, title, prompt, hint, concept, goal, terms, laws, reasons}) {
  const claims = { goal };
  const rules = [];
  for (let start = 0; start < terms.length - 1; start++) {
    for (let end = start + 1; end < terms.length; end++) {
      const conclusion = segment(start, end);
      claims[conclusion] = terms[start] + ' = ' + terms[end];
      if (end === start + 1) {
        rules.push([conclusion, laws[start], []]);
        continue;
      }
      for (const cited of chainsBetween(start, end)) {
        if (cited.length >= 2) rules.push([conclusion, 'trans', cited]);
      }
      rules.push([conclusion, laws[end - 1], [segment(start, end - 1)]]);
      rules.push([conclusion, laws[start], [segment(start + 1, end)]]);
    }
  }
  rules.push(['goal', 'vec_ext', [segment(0, terms.length - 1)]]);
  return {
    id, lesson: 3, sheet: 'ex3', part, title, concept, hint,
    prompt: words(prompt.he + ' ' + arbitraryCoordinate.he, prompt.en + ' ' + arbitraryCoordinate.en),
    claims, reasons: {...reasons, vec_ext: vecExt, trans: chain}, rules, goal: 'goal',
  };
}

export const LESSON3_PROOFS = [
  // LinAlg.Ex3.q1_c_smul_add
  coordinateProof({
    id: 'proof-ex3-1c-smul-add', part: '1ג', concept: 'def/vec_add_apply',
    title: words('פילוג סקלר על סכום של שתי n־יות', 'Distributing a scalar over a sum of tuples'),
    prompt: words('יהי F שדה, יהיו x,y ∈ Fⁿ ויהי α ∈ F. הוכיחו כי α(x + y) = αx + αy.',
      'Let F be a field, x,y ∈ Fⁿ and α ∈ F. Prove that α(x + y) = αx + αy.'),
    hint: words('כתבו את הרכיב ה־i בכל אגף. איזה חוק בשדה מקשר בין שני הביטויים?',
      'Write the i-th coordinate on each side. Which field law connects the two expressions?'),
    goal: 'α(x + y) = αx + αy',
    terms: ['(α(x + y))ᵢ', 'α(xᵢ + yᵢ)', 'αxᵢ + αyᵢ', '(αx + αy)ᵢ'],
    laws: ['coord_ops', 'field_mul_add', 'coord_ops'],
    reasons: {coord_ops: coordinates, ...fieldLaws},
  }),
  // LinAlg.Ex3.q1_c_add_smul
  coordinateProof({
    id: 'proof-ex3-1c-add-smul', part: '1ג', concept: 'def/vec_add_apply',
    title: words('כפל n־ייה בסכום של שני סקלרים', 'Scaling a tuple by the sum of two scalars'),
    prompt: words('יהי F שדה, יהי x ∈ Fⁿ ויהיו α,β ∈ F. הוכיחו כי (α + β)x = αx + βx.',
      'Let F be a field, x ∈ Fⁿ and α,β ∈ F. Prove that (α + β)x = αx + βx.'),
    hint: words('ברכיב ה־i, הסכום α + β נמצא משמאל ל־xᵢ. איזה חוק פילוג מתאים?',
      'In coordinate i, the sum α + β is on the left of xᵢ. Which distributive law applies?'),
    goal: '(α + β)x = αx + βx',
    terms: ['((α + β)x)ᵢ', '(α + β)xᵢ', 'αxᵢ + βxᵢ', '(αx + βx)ᵢ'],
    laws: ['coord_ops', 'field_add_mul', 'coord_ops'],
    reasons: {coord_ops: coordinates, ...fieldLaws},
  }),
  // LinAlg.Ex3.q1_c_mul_smul
  coordinateProof({
    id: 'proof-ex3-1c-mul-smul', part: '1ג', concept: 'def/vec_add_apply',
    title: words('כפל n־ייה במכפלה של שני סקלרים', 'Scaling a tuple by a product of scalars'),
    prompt: words('יהי F שדה, יהי x ∈ Fⁿ ויהיו α,β ∈ F. הוכיחו כי (αβ)x = α(βx).',
      'Let F be a field, x ∈ Fⁿ and α,β ∈ F. Prove that (αβ)x = α(βx).'),
    hint: words('עקבו אחר הסוגריים במכפלה של α, של β ושל הרכיב xᵢ.',
      'Track the parentheses in the product of α, β and the coordinate xᵢ.'),
    goal: '(αβ)x = α(βx)',
    terms: ['((αβ)x)ᵢ', '(αβ)xᵢ', 'α(βxᵢ)', '(α(βx))ᵢ'],
    laws: ['coord_ops', 'field_mul_assoc', 'coord_ops'],
    reasons: {coord_ops: coordinates, ...fieldLaws},
  }),
  // LinAlg.Ex3.q1_d
  {
    id: 'proof-ex3-1d', lesson: 3, sheet: 'ex3', part: '1ד', concept: 'note/vec_zero_apply',
    title: words('מתי מכפלה של סקלר ב־n־ייה מתאפסת?', 'When does a scalar multiple of a tuple vanish?'),
    prompt: words('יהי F שדה. נתונים α ∈ F ו־x ∈ Fⁿ המקיימים αx = 0. הוכיחו כי α = 0 או x = 0.',
      'Let F be a field. Given α ∈ F and x ∈ Fⁿ such that αx = 0, prove that α = 0 or x = 0.'),
    hint: words('בדקו מה אפשר להסיק על כל רכיב של x במקרה שבו α שונה מאפס.',
      'What can you conclude about each coordinate of x in the case where α is nonzero?'),
    claims: {
      product: 'αx = 0',
      components: '∀i, αxᵢ = 0',
      alternatives: '∀i, (α = 0 ∨ xᵢ = 0)',
      zeros: 'α ≠ 0 ⇒ (∀i, xᵢ = 0)',
      vector: 'α ≠ 0 ⇒ x = 0',
      goal: 'α = 0 ∨ x = 0',
    },
    reasons: {
      coord_zero: words('רכיבי הכפל בסקלר ורכיבי וקטור האפס', 'Coordinates of a scalar multiple and of the zero tuple'),
      field_no_zero_div: words('בשדה אין מחלקי אפס', 'A field has no zero divisors'),
      eliminate: words('סילוק האפשרות α = 0 תחת ההנחה α ≠ 0', 'Eliminate the alternative α = 0 under the assumption α ≠ 0'),
      vec_ext: vecExt,
      cases: words('חלוקה למקרים לפי α = 0 או α ≠ 0', 'Split into the cases α = 0 and α ≠ 0'),
    },
    rules: [
      ['product', 'given', []],
      ['components', 'coord_zero', ['product']],
      ['alternatives', 'field_no_zero_div', ['components']],
      ['zeros', 'eliminate', ['alternatives']],
      ['zeros', 'field_no_zero_div', ['components']],
      ['vector', 'vec_ext', ['zeros']],
      ['goal', 'cases', ['vector']],
    ],
    goal: 'goal',
  },
  // LinAlg.Ex3.q2_c
  coordinateProof({
    id: 'proof-ex3-2c-columns', part: '2ג', concept: 'def/mulVec_apply',
    title: words('המכפלה Mx כצירוף של עמודות המטריצה', 'Writing Mx as a combination of the columns'),
    prompt: words('יהי F שדה ותהי M מטריצה מסדר m×n מעל F. נסמן את עמודה j ב־cⱼ. הוכיחו שלכל x ∈ Fⁿ מתקיים Mx = Σⱼ xⱼcⱼ. הסכום הוא על כל עמודות M.',
      'Let M be an m×n matrix over a field F, with columns cⱼ. Prove that Mx = Σⱼ xⱼcⱼ for every x ∈ Fⁿ, summing over all columns.'),
    hint: words('מהו הרכיב ה־i של העמודה cⱼ? כתבו את הרכיב ה־i של שני האגפים והשוו את סדר הגורמים בכל מחובר.',
      'What is coordinate i of column cⱼ? Write coordinate i on both sides and compare the order of factors in each summand.'),
    goal: 'Mx = Σⱼ xⱼcⱼ',
    terms: ['(Mx)ᵢ', 'Σⱼ mᵢⱼxⱼ', 'Σⱼ xⱼmᵢⱼ', '(Σⱼ xⱼcⱼ)ᵢ'],
    laws: ['mulvec_def', 'field_mul_comm', 'column_coords'],
    reasons: {
      mulvec_def: words('הגדרת כפל מטריצה ב־n־ייה', 'Definition of matrix–vector multiplication'),
      field_mul_comm: words('חוק החילוף לכפל בשדה בכל מחובר', 'Commutativity of field multiplication in each summand'),
      column_coords: words('הגדרת עמודה וחישוב צירוף של וקטורים לפי רכיבים', 'Definition of a column and coordinatewise vector operations'),
    },
  }),
  // LinAlg.Ex3.q2_c_stdVec
  {
    id: 'proof-ex3-2c-unit', lesson: 3, sheet: 'ex3', part: '2ג', concept: 'def/mulVec_apply',
    title: words('כפל בווקטור היחידה בוחר עמודה', 'Multiplication by a unit vector selects a column'),
    prompt: words('תהי M מטריצה מסדר m×n מעל שדה F ונסמן את עמודותיה ב־c₁,…,cₙ. יהי eⱼ וקטור היחידה במקום j ב־Fⁿ. הוכיחו ש־Meⱼ = cⱼ בעזרת הנוסחה לצירוף העמודות שהוכחתם בחלק הראשון של הסעיף.',
      'Let M be an m×n matrix over a field F with columns c₁,…,cₙ. Let eⱼ be the j-th unit vector in Fⁿ. Use the column combination formula from the first part to prove Meⱼ = cⱼ.'),
    hint: words('איזה מקדם בצירוף העמודות שווה ל־1? מהי התרומה של כל עמודה אחרת לסכום?',
      'Which column has coefficient 1? What does each other column contribute to the sum?'),
    claims: {
      expansion: 'Meⱼ = Σₖ (eⱼ)ₖcₖ', offDiagonal: '∀k ≠ j, (eⱼ)ₖ = 0', diagonal: '(eⱼ)ⱼ = 1',
      zeros: '∀k ≠ j, (eⱼ)ₖcₖ = 0', single: 'Σₖ (eⱼ)ₖcₖ = (eⱼ)ⱼcⱼ',
      unit: '(eⱼ)ⱼcⱼ = cⱼ', value: 'Σₖ (eⱼ)ₖcₖ = cⱼ', goal: 'Meⱼ = cⱼ',
    },
    reasons: {
      columns: words('הצבה בנוסחת צירוף העמודות מסעיף 2ג', 'Substitution in the column combination formula from 2(c)'),
      basis: words('הגדרת וקטור היחידה eⱼ', 'Definition of the j-th unit vector'),
      zero_smul: words('כפל וקטור בסקלר אפס', 'Scaling a vector by zero'),
      sum_single: words('השמטת וקטורי אפס מסכום', 'Dropping zero vectors from a sum'),
      one_smul: words('כפל וקטור בסקלר 1', 'Scaling a vector by one'),
      trans: chain,
    },
    rules: [
      ['expansion', 'columns', []], ['offDiagonal', 'basis', []], ['diagonal', 'basis', []],
      ['zeros', 'zero_smul', ['offDiagonal']], ['single', 'sum_single', ['zeros']], ['unit', 'one_smul', ['diagonal']],
      ['value', 'trans', ['single', 'unit']], ['goal', 'trans', ['expansion', 'value']],
      ['goal', 'trans', ['expansion', 'single', 'unit']],
    ], goal: 'goal',
  },
  // LinAlg.Ex3.q2_d_add
  coordinateProof({
    id: 'proof-ex3-2d-add', part: '2ד', concept: 'def/mulVec_apply',
    title: words('מטריצה כפול סכום של n־יות', 'A matrix times a sum of tuples'),
    prompt: words('יהי F שדה, תהי M מטריצה מסדר m×n מעל F ויהיו x,y ∈ Fⁿ. הוכיחו כי M(x + y) = Mx + My.',
      'Let M be an m×n matrix over a field F and let x,y ∈ Fⁿ. Prove that M(x + y) = Mx + My.'),
    hint: words('הביעו את הרכיב ה־i כסכום לפי j. פתחו את הסוגריים בכל מחובר ובדקו כיצד לפצל את הסכום.',
      'Write coordinate i as a sum over j. Expand each summand and look for a way to split the sum.'),
    goal: 'M(x + y) = Mx + My',
    terms: ['(M(x + y))ᵢ', 'Σⱼ mᵢⱼ(xⱼ + yⱼ)', 'Σⱼ (mᵢⱼxⱼ + mᵢⱼyⱼ)', '(Σⱼ mᵢⱼxⱼ) + (Σⱼ mᵢⱼyⱼ)', '(Mx + My)ᵢ'],
    laws: ['mulvec_add_coords', 'field_mul_add', 'sum_add_distrib', 'mulvec_add_coords'],
    reasons: {
      mulvec_add_coords: matrixAddition,
      field_mul_add: fieldLaws.field_mul_add,
      sum_add_distrib: words('סכום סופי של סכומים הוא סכום שני הסכומים', 'A finite sum of sums splits into the sum of two finite sums'),
    },
  }),
  // LinAlg.Ex3.q2_d_smul
  coordinateProof({
    id: 'proof-ex3-2d-smul', part: '2ד', concept: 'def/mulVec_apply',
    title: words('כפל בסקלר לפני ואחרי כפל במטריצה', 'Scaling before and after matrix multiplication'),
    prompt: words('יהי F שדה, תהי M מטריצה מסדר m×n מעל F, יהי x ∈ Fⁿ ויהי α ∈ F. הוכיחו כי M(αx) = α(Mx).',
      'Let M be an m×n matrix over a field F, x ∈ Fⁿ and α ∈ F. Prove that M(αx) = α(Mx).'),
    hint: words('כתבו את הרכיב ה־i כסכום לפי j. איזה גורם משותף לכל המחוברים?',
      'Write coordinate i as a sum over j. Which factor occurs in every summand?'),
    goal: 'M(αx) = α(Mx)',
    terms: ['(M(αx))ᵢ', 'Σⱼ mᵢⱼ(αxⱼ)', 'Σⱼ α(mᵢⱼxⱼ)', 'α(Σⱼ mᵢⱼxⱼ)', '(α(Mx))ᵢ'],
    laws: ['mulvec_scale_coords', 'mul_reorder', 'mul_sum', 'mulvec_scale_coords'],
    reasons: {
      mulvec_scale_coords: matrixScaling,
      mul_reorder: words('חילוף וקיבוץ בכפל בתוך כל מחובר', 'Commutativity and associativity of multiplication in each summand'),
      mul_sum: words('הוצאת גורם קבוע מסכום סופי', 'Factor a constant out of a finite sum'),
    },
  }),
  // LinAlg.Ex3.q3_c_2. Both paths use the same three coordinate equations.
  {
    id: 'proof-ex3-3c-no-combination', lesson: 3, sheet: 'ex3', part: '3ג', concept: 'def/IsSolution',
    title: words('וקטור שאינו צירוף של שני וקטורים נתונים', 'A vector that is not a combination of two given vectors'),
    prompt: words('ב־ℝ³ נתונים u = [1; 2; 1], v = [1; −1; 0], w = [3; 0; 2]. נסמן ב־S את קבוצת הזוגות (α,β) ∈ ℝ² המקיימים αu + βv = w. הוכיחו ש־S ריקה.',
      'In ℝ³ let u = [1; 2; 1], v = [1; −1; 0] and w = [3; 0; 2]. Let S be the set of pairs (α,β) ∈ ℝ² satisfying αu + βv = w. Prove that S is empty.'),
    hint: words('חברו את המשוואות משני הרכיבים הראשונים. איזה ערך מתקבל ל־α, ומה דורש הרכיב השלישי?',
      'Add the equations for the first two coordinates. Compare the resulting value of α with the one required by the third coordinate.'),
    claims: {
      vectors: 'u = [1; 2; 1], v = [1; −1; 0], w = [3; 0; 2]',
      equations: '(α,β) ∈ S ⇔ (α + β = 3 ∧ 2α − β = 0 ∧ α = 2)',
      triple: '(α,β) ∈ S ⇒ 3α = 3', one: '(α,β) ∈ S ⇒ α = 1', two: '(α,β) ∈ S ⇒ α = 2',
      tripleSix: '(α,β) ∈ S ⇒ 3α = 6', goal: 'S = ∅',
    },
    reasons: {
      coordinates: words('הגדרת S ושוויון הווקטורים לפי רכיבים', 'Definition of S and coordinatewise vector equality'),
      add: words('חיבור שתי המשוואות הראשונות ופישוט', 'Add the first two equations and simplify'),
      divide: words('חילוק ב־3 מעל ℝ', 'Division by 3 over ℝ'),
      third: words('קריאת המשוואה השלישית', 'Read the third equation'),
      multiply: words('כפל שני האגפים ב־3', 'Multiply both sides by 3'),
      contradiction: words('משוואות סותרות אינן מתקיימות יחד מעל ℝ', 'Incompatible equations have no common real solution'),
    },
    rules: [
      ['vectors', 'given', []], ['equations', 'coordinates', ['vectors']],
      ['triple', 'add', ['equations']], ['one', 'divide', ['triple']], ['two', 'third', ['equations']],
      ['tripleSix', 'multiply', ['two']], ['goal', 'contradiction', ['one', 'two']],
      ['goal', 'contradiction', ['triple', 'tripleSix']],
    ], goal: 'goal',
  },
];
