const text = (he, en) => ({ he, en });

const productEntry = text('הגדרת המכפלה (שורה כפול עמודה)', 'Matrix product entry (row times column)');
const compareEntries = text('שוויון מטריצות לפי האיברים המתאימים', 'Matrix equality entry by entry');
const substitute = text('הצבה בשוויון', 'Substitution in an equality');
const columnOperation = text('כפל מימין במטריצה של פעולת עמודה', 'Right multiplication by an elementary column matrix');

// The theorem names identify the worksheet results in the course Lean project.
export const LESSON56_PROOFS = [
  {
    // LinAlg.Ex5.q1_a_AB, q1_a_BA, q1_a
    id: 'proof-ex5-1a', lesson: 5, sheet: 'ex5', part: '1א', concept: 'Les5.A',
    title: text('איבר אחד שמבדיל בין AB ל־BA', 'One entry distinguishes AB from BA'),
    prompt: text('מעל ℝ נתונות A = [1 2; 0 1] ו־B = [1 0; 3 1]. הוכיחו כי AB ≠ BA באמצעות איבר אחד מכל מכפלה.',
      'Over ℝ, let A = [1 2; 0 1] and B = [1 0; 3 1]. Prove AB ≠ BA by comparing one entry of each product.'),
    hint: text('השוו את האיברים במקום (1,1) או במקום (2,2). האם בכל אחד מהמקומות מתקבל אותו מספר בשתי המכפלות?',
      'Compare the entries at (1,1) or at (2,2). Do the two products agree there?'),
    claims: {
      matrices: 'A = [1 2; 0 1],  B = [1 0; 3 1]',
      ab11: '(AB)₁₁ = 1·1 + 2·3 = 7',
      ba11: '(BA)₁₁ = 1·1 + 0·0 = 1',
      ab22: '(AB)₂₂ = 0·0 + 1·1 = 1',
      ba22: '(BA)₂₂ = 3·2 + 1·1 = 7',
      different: 'AB ≠ BA',
    },
    reasons: { productEntry, compareEntries },
    rules: [
      ['matrices', 'given', []],
      ['ab11', 'productEntry', ['matrices']], ['ba11', 'productEntry', ['matrices']],
      ['ab22', 'productEntry', ['matrices']], ['ba22', 'productEntry', ['matrices']],
      ['different', 'compareEntries', ['ab11', 'ba11']],
      ['different', 'compareEntries', ['ab22', 'ba22']],
    ],
    goal: 'different',
  },
  {
    // LinAlg.Ex5.q4_c
    id: 'proof-ex5-4c', lesson: 5, sheet: 'ex5', part: '4ג', concept: 'mat_mul_apply',
    title: text('אילו מטריצות מתחלפות עם N?', 'Which matrices commute with N?'),
    prompt: text('נתונות X = [a b; c d] ו־N = [1 1; 0 1] מעל ℝ. הוכיחו ש־XN = NX אם ורק אם c = 0 ו־d = a.',
      'Let X = [a b; c d] and N = [1 1; 0 1] over ℝ. Prove that XN = NX if and only if c = 0 and d = a.'),
    hint: text('חשבו את שתי המכפלות. כתבו תנאי שוויון לכל זוג איברים מתאימים, ובדקו אילו תנאים מתקיימים מאליהם.',
      'Compute both products. Equate their corresponding entries and check which equations hold automatically.'),
    claims: {
      matrices: 'X = [a b; c d],  N = [1 1; 0 1]',
      xn: 'XN = [a  a+b; c  c+d]',
      nx: 'NX = [a+c  b+d; c  d]',
      equations: 'XN = NX ⇔ (a = a+c ∧ a+b = b+d ∧ c+d = d)',
      conditions: 'XN = NX ⇔ (c = 0 ∧ d = a)',
    },
    reasons: {
      productEntry, compareEntries,
      cancel: text('חילוף וצמצום בחיבור בשדה', 'Commutativity and cancellation of addition in the field'),
    },
    rules: [
      ['matrices', 'given', []],
      ['xn', 'productEntry', ['matrices']], ['nx', 'productEntry', ['matrices']],
      ['equations', 'compareEntries', ['xn', 'nx']], ['conditions', 'cancel', ['equations']],
    ],
    goal: 'conditions',
  },
  {
    // LinAlg.Ex5.q5_d
    id: 'proof-ex5-5d', lesson: 5, sheet: 'ex5', part: '5ד', concept: 'mat_mul_add',
    title: text('פיתוח ריבוע של סכום מטריצות', 'Expanding the square of a matrix sum'),
    prompt: text('יהיו A ו־B מטריצות ריבועיות מאותו סדר מעל שדה F. הוכיחו כי (A + B)² = A² + AB + BA + B².',
      'Let A and B be square matrices of the same size over a field F. Prove that (A + B)² = A² + AB + BA + B².'),
    hint: text('כתבו את הריבוע כמכפלה ופתחו סוגריים. שימו לב לסדר הגורמים בכל איבר.',
      'Write the square as a product and expand. Track the order of the factors in each term.'),
    claims: {
      square: '(A + B)² = (A + B)(A + B)',
      splitLeft: '(A + B)² = A(A + B) + B(A + B)',
      splitRight: '(A + B)² = (A + B)A + (A + B)B',
      termsLeft: '(A + B)² = (AA + AB) + (BA + BB)',
      termsRight: '(A + B)² = (AA + BA) + (AB + BB)',
      expanded: '(A + B)² = A² + AB + BA + B²',
    },
    reasons: {
      squareDef: text('הגדרת ריבוע מטריצה', 'Definition of a matrix square'),
      addMul: text('פילוג מהצורה (X + Y)Z = XZ + YZ', 'Distributivity (X + Y)Z = XZ + YZ'),
      mulAdd: text('פילוג מהצורה X(Y + Z) = XY + XZ', 'Distributivity X(Y + Z) = XY + XZ'),
      regroup: text('הגדרת ריבוע וקיבוץ בחיבור', 'Definition of a square and associativity of addition'),
      reorder: text('הגדרת ריבוע, חילוף וקיבוץ בחיבור', 'Definition of a square, commutativity and associativity of addition'),
    },
    rules: [
      ['square', 'squareDef', []],
      ['splitLeft', 'addMul', ['square']], ['splitRight', 'mulAdd', ['square']],
      ['termsLeft', 'mulAdd', ['splitLeft']], ['termsRight', 'addMul', ['splitRight']],
      ['expanded', 'regroup', ['termsLeft']], ['expanded', 'reorder', ['termsRight']],
      ['expanded', 'reorder', ['termsLeft']],
    ],
    goal: 'expanded',
  },
  {
    // LinAlg.Quiz1.q2_b_transpose, q2_b, using q2_a_quarter.
    id: 'proof-quiz1-2b', lesson: 6, sheet: 'quiz1', part: '2ב', concept: 'transpose_inv',
    title: text('ההופכית של B בעזרת שחלוף', 'Finding the inverse of B by transposing'),
    prompt: text('מעל ℝ נתונות A = [−1 1 3; 1 −1 1; 2 2 2] ו־B = [−1 1 2; 1 −1 2; 3 1 2]. בסעיף א התקבל כי A הפיכה וכי A⁻¹ = ¼[−1 1 1; 0 −2 1; 1 1 0]. הוכיחו כי B הפיכה ומצאו את ההופכית שלה ללא דירוג.',
      'Over ℝ, let A = [−1 1 3; 1 −1 1; 2 2 2] and B = [−1 1 2; 1 −1 2; 3 1 2]. Part (a) established that A is invertible with A⁻¹ = ¼[−1 1 1; 0 −2 1; 1 1 0]. Prove B is invertible and identify its inverse without row reduction.'),
    hint: text('השוו את שורות B לעמודות A. אפשר להשתמש במשפט על הופכית של משוחלפת, או להראות בכפל שהמועמדת היא הופכית מצד אחד.',
      'Compare the rows of B with the columns of A. Apply the inverse-transpose theorem, or verify a one-sided inverse by multiplication.'),
    claims: {
      matrices: 'A = [−1 1 3; 1 −1 1; 2 2 2],  B = [−1 1 2; 1 −1 2; 3 1 2]',
      known: text('A הפיכה, A⁻¹ = ¼[−1 1 1; 0 −2 1; 1 1 0]',
        'A is invertible, A⁻¹ = ¼[−1 1 1; 0 −2 1; 1 1 0]'),
      transposed: 'B = Aᵀ',
      product: 'AA⁻¹ = I₃',
      transposeProduct: '(A⁻¹)ᵀAᵀ = I₃',
      leftInverse: '(A⁻¹)ᵀB = I₃',
      inverse: text('B הפיכה, B⁻¹ = (A⁻¹)ᵀ', 'B is invertible, B⁻¹ = (A⁻¹)ᵀ'),
      entries: '(A⁻¹)ᵀ = ¼[−1 0 1; 1 −2 1; 1 1 0]',
      result: text('B הפיכה, B⁻¹ = ¼[−1 0 1; 1 −2 1; 1 1 0]',
        'B is invertible, B⁻¹ = ¼[−1 0 1; 1 −2 1; 1 1 0]'),
    },
    reasons: {
      transpose: text('הגדרת המשוחלפת', 'Definition of transpose'),
      inverseDef: text('הגדרת ההופכית', 'Definition of inverse'),
      transposeProduct: text('שחלוף מכפלה ושחלוף היחידה', 'Transpose of a product and of the identity'),
      oneSided: text('הופכית חד־צדדית למטריצה ריבועית', 'A one-sided inverse of a square matrix is its inverse'),
      transposeInverse: text('משוחלפת של מטריצה הפיכה וההופכית שלה', 'Transpose of an invertible matrix and its inverse'),
      substitute,
    },
    rules: [
      ['matrices', 'given', []], ['known', 'given', []], ['transposed', 'transpose', ['matrices']],
      ['product', 'inverseDef', ['known']], ['transposeProduct', 'transposeProduct', ['product']],
      ['leftInverse', 'substitute', ['transposeProduct', 'transposed']],
      ['inverse', 'transposeInverse', ['known', 'transposed']], ['inverse', 'oneSided', ['leftInverse']],
      ['entries', 'transpose', ['known']], ['result', 'substitute', ['inverse', 'entries']],
    ],
    goal: 'result',
  },
  {
    // LinAlg.Ex5.q4_a_ops, the right-multiplication statement.
    id: 'proof-ex5-4a-columns', lesson: 6, sheet: 'ex5', part: '4א', concept: 'ColOp.apply_eq_mul',
    title: text('מדוע כפל מימין ב־E מחליף עמודות?', 'Why does multiplying by E on the right swap columns?'),
    prompt: text('תהי X מטריצה מסדר 2×2 מעל ℝ, ותהי E = [0 1; 1 0]. נסמן ב־g את הפעולה C₁ ↔ C₂. הוכיחו כי XE = g(X).',
      'Let X be a 2×2 matrix over ℝ and let E = [0 1; 1 0]. Write g for the swap C₁ ↔ C₂. Prove that XE = g(X).'),
    hint: text('הפעילו את g על I₂. באיזה צד של X כופלים במטריצה המתקבלת כדי לבצע פעולת עמודה?',
      'Apply g to I₂. On which side of X does the resulting elementary matrix act?'),
    claims: {
      swap: 'g: C₁ ↔ C₂',
      matrix: 'E = [0 1; 1 0]',
      swapIdentity: 'g(I₂) = [0 1; 1 0]',
      same: 'E = g(I₂)',
      operation: 'Xg(I₂) = g(X)',
      result: 'XE = g(X)',
    },
    reasons: {
      swapIdentity: text('החלפת עמודות במטריצת היחידה', 'Swapping the columns of the identity'),
      compareEntries, columnOperation, substitute,
    },
    rules: [
      ['swap', 'given', []], ['matrix', 'given', []], ['swapIdentity', 'swapIdentity', ['swap']],
      ['same', 'compareEntries', ['matrix', 'swapIdentity']], ['operation', 'columnOperation', ['swap']],
      ['result', 'substitute', ['same', 'operation']],
    ],
    goal: 'result',
  },
  {
    // LinAlg.Ex5.q4_b_ops, the two column scalings.
    id: 'proof-ex5-4b-columns', lesson: 6, sheet: 'ex5', part: '4ב', concept: 'ColOp.apply_eq_mul',
    title: text('כפל מימין ב־D כשתי פעולות עמודה', 'Right multiplication by D as two column operations'),
    prompt: text('תהי X מטריצה מסדר 2×2 מעל ℝ ותהי D = [2 0; 0 3]. נסמן ב־g את הפעולה C₁ → 2C₁ וב־h את הפעולה C₂ → 3C₂. הוכיחו כי XD = h(g(X)).',
      'Let X be a 2×2 real matrix and D = [2 0; 0 3]. Write g for C₁ → 2C₁ and h for C₂ → 3C₂. Prove that XD = h(g(X)).'),
    hint: text('כתבו את המטריצה של כל פעולת עמודה בנפרד. איזה גורם צמוד ל־X כאשר מפעילים תחילה את g?',
      'Write down the two elementary matrices separately. Which factor is next to X when g acts first?'),
    claims: {
      data: 'D = [2 0; 0 3],  g: C₁ → 2C₁,  h: C₂ → 3C₂',
      identities: 'g(I₂) = [2 0; 0 1],  h(I₂) = [1 0; 0 3]',
      factor: 'D = g(I₂)h(I₂)',
      first: 'g(X) = Xg(I₂)',
      second: 'h(g(X)) = g(X)h(I₂)',
      both: 'h(g(X)) = (Xg(I₂))h(I₂)',
      grouped: 'h(g(X)) = X(g(I₂)h(I₂))',
      rightProduct: 'X(g(I₂)h(I₂)) = XD',
      result: 'XD = h(g(X))',
    },
    reasons: {
      scale: text('כפל עמודה של מטריצת היחידה בסקלר', 'Scaling a column of the identity'),
      productEntry, columnOperation, substitute,
      associative: text('חוק הקיבוץ לכפל מטריצות', 'Associativity of matrix multiplication'),
      multiply: text('כפל שני האגפים באותה מטריצה משמאל', 'Multiplication of both sides by the same matrix on the left'),
      equal: text('טרנזיטיביות וסימטריה של שוויון', 'Transitivity and symmetry of equality'),
    },
    rules: [
      ['data', 'given', []], ['identities', 'scale', ['data']],
      ['factor', 'productEntry', ['data', 'identities']],
      ['first', 'columnOperation', ['data']], ['second', 'columnOperation', ['data']],
      ['both', 'substitute', ['first', 'second']], ['grouped', 'associative', ['both']],
      ['rightProduct', 'multiply', ['factor']], ['result', 'equal', ['grouped', 'rightProduct']],
    ],
    goal: 'result',
  },
];
