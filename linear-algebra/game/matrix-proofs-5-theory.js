import { words } from './workbook-items.js';

const product = words('חישוב מכפלה לפי שורה ועמודה', 'Compute a product row by column');
const entry = words('איבר מתאים אחד שונה', 'One corresponding entry differs');
const witness = words('בחירת דוגמה המקיימת את כל הדרישות', 'Exhibit a witness satisfying all the conditions');
const combine = words('צירוף שתי המסקנות', 'Combine the two conclusions');
const expand = words('פיתוח ריבוע סכום המטריצות מהחלק הראשון של הסעיף', 'Expansion of the matrix square from the first part');
const double = words('הגדרת כפל מטריצה בסקלר 2', 'Definition of doubling a matrix');

export const EX5_WITNESS_PROOFS = [
  {
    // LinAlg.Ex5.q5_a and q5_a_field
    id:'proof-ex5-5a', lesson:5, sheet:'ex5', part:'5א', concept:'Les5.N',
    title:words('ריבוע אפס במטריצות ובשדה', 'A zero square in matrices and in a field'),
    prompt:words('הוכיחו שקיימת מטריצה ממשית שונה מאפס שריבועה אפס. תוכלו לבדוק את U = [0 1; 0 0]. הוכיחו גם שלכל איבר a של שדה F, אם a² = 0 אז a = 0.',
      'Prove that a nonzero real matrix can have square zero. You may try U = [0 1; 0 0]. Also prove that for an element a of any field F, a² = 0 implies a = 0.'),
    hint:words('איזה איבר מעיד על כך ש־U שונה ממטריצת האפס? בשדה, כתבו את הריבוע כמכפלה.',
      'Which entry distinguishes U from the zero matrix? In the field, write the square as a product.'),
    claims:{
      data:'U = [0 1; 0 0]', upper:'U₁₂ = 1', nonzero:'U ≠ 0', square:'U² = [0 0; 0 0]',
      matrix:'∃A ∈ M₂(ℝ), A ≠ 0 ∧ A² = 0',
      product:'a² = 0 ⇒ a·a = 0', field:'a² = 0 ⇒ a = 0',
      result:'(∃A ∈ M₂(ℝ), A ≠ 0 ∧ A² = 0) ∧ (a² = 0 ⇒ a = 0)',
    },
    reasons:{read:words('קריאת איבר מהמטריצה', 'Read a matrix entry'), entry, product, witness,
      square:words('הגדרת הריבוע בשדה', 'Definition of a square in the field'),
      field:words('אין מחלקי אפס בשדה', 'A field has no zero divisors'), combine},
    rules:[['data','given',[]], ['upper','read',['data']], ['nonzero','entry',['upper']],
      ['square','product',['data']], ['matrix','witness',['nonzero','square']], ['product','square',[]],
      ['field','field',['product']], ['result','combine',['matrix','field']]],
    goal:'result',
  },
  {
    // LinAlg.Ex5.q5_b
    id:'proof-ex5-5b', lesson:5, sheet:'ex5', part:'5ב', concept:'Les5.A',
    title:words('מכפלה שמתאפסת רק בסדר אחד', 'A product that vanishes in just one order'),
    prompt:words('הוכיחו שקיימות מטריצות ממשיות A,B מסדר 2 שעבורן AB = 0 וגם BA ≠ 0. בדקו את P = [1 0; 0 0] ואת Q = [0 0; 1 0].',
      'Prove that there are real 2×2 matrices A,B with AB = 0 and BA ≠ 0. Test P = [1 0; 0 0] and Q = [0 0; 1 0].'),
    hint:words('במכפלה אחת צריך לבדוק שכל האיברים אפס. במכפלה השנייה די למצוא איבר אחד שונה מאפס.',
      'In one product check every entry. In the other, one nonzero entry suffices.'),
    claims:{data:'P = [1 0; 0 0], Q = [0 0; 1 0]', pq:'PQ = [0 0; 0 0]',
      qp:'QP = [0 0; 1 0]', qp21:'(QP)₂₁ = 1', different:'QP ≠ 0',
      result:'∃A,B ∈ M₂(ℝ), AB = 0 ∧ BA ≠ 0'},
    reasons:{product, entry, witness, read:words('קריאת האיבר במקום (2,1)', 'Read entry (2,1)')},
    rules:[['data','given',[]], ['pq','product',['data']], ['qp21','product',['data']], ['qp','product',['data']],
      ['qp21','read',['qp']], ['different','entry',['qp21']], ['different','entry',['qp']],
      ['result','witness',['pq','different']]],
    goal:'result',
  },
  {
    // LinAlg.Ex5.q5_c, q5_c_other: either of the worksheet witnesses suffices.
    id:'proof-ex5-5c', lesson:5, sheet:'ex5', part:'5ג', concept:'mat_one_apply',
    title:words('מטריצה שריבועה I₂ ושונה מ־I₂ ומ־−I₂', 'A square root of the identity distinct from I and −I'),
    prompt:words('מצאו מטריצה ממשית מסדר 2 שריבועה I₂ ושונה גם מ־I₂ וגם מ־−I₂. הוכיחו את שלוש התכונות עבור אחת המועמדות E = [0 1; 1 0] או H = [1 0; 0 −1].',
      'Find a real 2×2 matrix that squares to I₂ and differs from both I₂ and −I₂. Prove all three properties for either E = [0 1; 1 0] or H = [1 0; 0 −1].'),
    hint:words('ל־E יש איבר מחוץ לאלכסון שמיד מבדיל אותה משתי המטריצות. עבור H השוו את איברי האלכסון.',
      'An off-diagonal entry distinguishes E from both matrices. For H, compare diagonal entries.'),
    claims:{e:'E = [0 1; 1 0]', h:'H = [1 0; 0 −1]', eSquare:'E² = I₂', hSquare:'H² = I₂',
      eEntry:'E₁₂ = 1', hEntries:'H₁₁ = 1 ∧ H₂₂ = −1', ePos:'E ≠ I₂', eNeg:'E ≠ −I₂',
      hPos:'H ≠ I₂', hNeg:'H ≠ −I₂', result:'∃A ∈ M₂(ℝ), A² = I₂ ∧ A ≠ I₂ ∧ A ≠ −I₂'},
    reasons:{product, entry, witness, read:words('קריאת האיברים מהמטריצה', 'Read off the entries'),
      swap:words('כפל משמאל במטריצת ההחלפה מחליף את השורות', 'Left multiplication by the swap matrix interchanges rows')},
    rules:[['e','given',[]], ['h','given',[]], ['eSquare','product',['e']], ['eSquare','swap',['e']],
      ['hSquare','product',['h']], ['eEntry','read',['e']], ['hEntries','read',['h']],
      ['ePos','entry',['eEntry']], ['eNeg','entry',['eEntry']], ['hPos','entry',['hEntries']], ['hNeg','entry',['hEntries']],
      ['result','witness',['eSquare','ePos','eNeg']], ['result','witness',['hSquare','hPos','hNeg']]],
    goal:'result',
  },
];

export const EX5_BINOMIAL_PROOFS = [
  {
    // LinAlg.Ex5.q5_d_iff. Only additive cancellation is used, including in characteristic two.
    id:'proof-ex5-5d-iff', lesson:5, sheet:'ex5', part:'5ד', concept:'mat_mul_add',
    title:words('מתי מתקיים (A + B)² = A² + 2AB + B²?', 'When does (A + B)² = A² + 2AB + B²?'),
    prompt:words('יהיו A,B מטריצות ריבועיות מאותו סדר מעל שדה F. נסמן ב־P את השוויון (A + B)² = A² + 2AB + B², כאשר 2AB = AB + AB. הוכיחו ש־P מתקיים אם ורק אם AB = BA.',
      'Let A,B be square matrices of the same size over a field F. Let P denote (A + B)² = A² + 2AB + B², where 2AB = AB + AB. Prove that P holds if and only if AB = BA.'),
    hint:words('בכיוון אחד החליפו את BA ב־AB בפיתוח הריבוע. בכיוון השני חשבו אילו מחוברים משותפים לשני האגפים.',
      'In one direction replace BA by AB in the square expansion. In the other, look for summands common to both sides.'),
    claims:{expanded:'(A + B)² = A² + AB + BA + B²', double:'2AB = AB + AB',
      comparison:'P ⇒ A² + AB + BA + B² = A² + AB + AB + B²',
      cancelRight:'P ⇒ (A² + AB) + BA = (A² + AB) + AB', commute:'P ⇒ AB = BA',
      replaced:'AB = BA ⇒ (A + B)² = A² + AB + AB + B²', formula:'AB = BA ⇒ P',
      result:'(A + B)² = A² + 2AB + B² ⇔ AB = BA'},
    reasons:{expand, double, rewrite:words('הצבת פיתוח הריבוע והגדרת 2AB בשוויון P', 'Substitute the expansion and the definition of 2AB into P'),
      cancelRight:words('צמצום המחובר B² מימין', 'Cancel the right summand B²'),
      cancelLeft:words('צמצום המחובר A² + AB משמאל וסימטריה של שוויון', 'Cancel the left summand A² + AB and use symmetry'),
      cancelBoth:words('צמצום המחוברים המשותפים משני הצדדים וסימטריה', 'Cancel the common summands on both sides and use symmetry'),
      replace:words('הצבת AB במקום BA תחת הנחת החילופיות', 'Substitute AB for BA under the commutation hypothesis'),
      regroup:words('קיבוץ שני המחוברים AB והצבת 2AB', 'Group the two copies of AB and substitute 2AB'),
      iff:words('שקילות לפי שני כיווני הגרירה', 'Equivalence from both implications')},
    rules:[['expanded','expand',[]], ['double','double',[]], ['comparison','rewrite',['expanded','double']],
      ['cancelRight','cancelRight',['comparison']], ['commute','cancelLeft',['cancelRight']],
      ['commute','cancelBoth',['comparison']], ['replaced','replace',['expanded']],
      ['formula','regroup',['replaced','double']], ['result','iff',['commute','formula']]],
    goal:'result',
  },
  {
    // LinAlg.Ex5.q5_d_example, with the noncommuting pair from q1_a.
    id:'proof-ex5-5d-example', lesson:5, sheet:'ex5', part:'5ד', concept:'mat_mul_add',
    title:words('דוגמה שבה נוסחת הריבוע נכשלת', 'A counterexample to the scalar square formula'),
    prompt:words('השתמשו במטריצות הממשיות A = [1 2; 0 1] ו־B = [1 0; 3 1] מסעיף 1א כדי להוכיח כי (A + B)² ≠ A² + 2AB + B². אפשר להשתמש בתנאי החילופיות שהוכחתם או להשוות איברים ישירות.',
      'Use the real matrices A = [1 2; 0 1] and B = [1 0; 3 1] from part 1a to prove (A + B)² ≠ A² + 2AB + B². Apply the commutation criterion or compare entries directly.'),
    hint:words('השוו את האיברים במקום (1,1) של AB ושל BA. מה נובע מכך לפי השקילות מהחלק הקודם?',
      'Compare entry (1,1) of AB and BA. What does the equivalence from the previous part imply?'),
    claims:{data:'A = [1 2; 0 1], B = [1 0; 3 1]', products:'(AB)₁₁ = 7 ∧ (BA)₁₁ = 1', distinct:'AB ≠ BA',
      criterion:'(A + B)² = A² + 2AB + B² ⇔ AB = BA',
      sum:'A + B = [2 2; 3 2]', lhs:'((A + B)²)₁₁ = 10',
      rhs:'(A² + 2AB + B²)₁₁ = 1 + 14 + 1 = 16', result:'(A + B)² ≠ A² + 2AB + B²'},
    reasons:{product, entry, previous:words('תנאי החילופיות מהחלק הקודם של הסעיף', 'The commutation criterion from the preceding part'),
      contra:words('שלילת מסקנה של גרירה שוללת את ההנחה', 'Contrapositive of the forward implication'),
      add:words('חיבור מטריצות לפי איברים', 'Add matrices entry by entry'),
      rhs:words('נוסחת איבר המכפלה וחיבור לפי איברים', 'Product entry formula and entrywise addition')},
    rules:[['data','given',[]], ['products','product',['data']], ['distinct','entry',['products']],
      ['criterion','previous',[]], ['result','contra',['criterion','distinct']], ['sum','add',['data']],
      ['lhs','product',['sum']], ['rhs','rhs',['data']], ['result','entry',['lhs','rhs']]],
    goal:'result',
  },
];
