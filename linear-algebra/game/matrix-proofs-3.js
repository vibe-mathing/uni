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
];
