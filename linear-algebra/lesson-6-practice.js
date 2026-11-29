import { lesson6Matrices } from './lesson-6.js';
import { words, grid, step, choice } from './game/workbook-items.js';

const real = words('בתרגיל זה המטריצות מעל ℝ.', 'The matrices in this exercise are over ℝ.');
const product = lesson6Matrices['Les6.transpose_AB'];
const decomposition = lesson6Matrices['Les6.decomposition_example'];
const { M } = lesson6Matrices['Les6.M₃'];
const inverse = lesson6Matrices.vcat;
const { R, RP } = lesson6Matrices['Les6.R'];
const trace = lesson6Matrices['Les6.tr_mul_example'];

export const lesson6Practice = [
  {
    id: 'les6-transpose-product', section: 'transpose', concept: 'transpose_mul',
    title: words('שחלוף של מכפלת שתי מטריצות', 'Transposing a product of two matrices'),
    matrices: { A: product.A, B: product.B }, steps: [
      step('חשבו את AB.', 'Compute AB.', grid('AB', product.AB)),
      step('חשבו את BᵀAᵀ באמצעות השחלוף של המכפלה שמצאתם.',
        'Use the transpose of your product to find BᵀAᵀ.', grid('BᵀAᵀ', product['(AB)ᵀ'])),
    ],
  },
  {
    id: 'les6-symmetric-parts', section: 'symmetry', concept: 'existsUnique_symm_add_antisymm',
    title: words('פירוק לחלק סימטרי ולחלק אנטי־סימטרי', 'Splitting a matrix into symmetric and antisymmetric parts'),
    matrices: { A: decomposition.A }, steps: [
      step('מצאו S סימטרית ו־K אנטי־סימטרית כך ש־A = S + K. השתמשו בסכום ובהפרש של A ושל Aᵀ.',
        'Find a symmetric S and an antisymmetric K with A = S + K. Use the sum and difference of A and Aᵀ.',
        grid('S', decomposition.S), grid('K', decomposition.K)),
    ],
  },
  {
    id: 'les6-column-relation', section: 'invertibility', concept: 'isInvertible_tfae_transpose',
    title: words('מציאת קשר בין עמודות', 'Finding a relation among columns'),
    matrices: { M }, steps: [
      step('בחרו מקדמים שאינם כולם אפס כך ש־c₁C₁ + c₂C₂ + c₃C₃ = 0. הזינו אותם כעמודה.',
        'Find coefficients, at least one nonzero, such that c₁C₁ + c₂C₂ + c₃C₃ = 0. Enter them as a column.',
        { label: 'c', nonzeroKernel: M, example:[[1],[-2],[1]], rows: ['c₁','c₂','c₃'] }),
      step('השתמשו בקשר שמצאתם כדי לקבוע אם המטריצה הפיכה.',
        'Use your relation to decide whether the matrix is invertible.',
        choice(words('M הפיכה', 'M is invertible'), false)),
    ],
  },
  {
    id: 'les6-left-right', section: 'column-operations', concept: 'ColOp.apply_eq_mul',
    title: words('אותה מטריצה אלמנטרית משני צדי A', 'The same elementary matrix on either side of A'),
    matrices: { A: inverse.A, E: lesson6Matrices['Les6.E_eq'].E }, steps: [
      step('הפעילו את E משמאל על A באמצעות פעולת שורה אחת. אחר כך הפעילו אותה מימין על A המקורית באמצעות פעולת עמודה אחת.',
        'Apply E on the left of A using one row operation. Then apply it on the right of the original A using one column operation.',
        grid('EA', [[1,2],[5,9]]), grid('AE', [[5,2],[13,5]])),
    ],
  },
  {
    id: 'les6-column-inverse', section: 'column-inverse', concept: 'vcat',
    title: words('מציאת הופכית בפעולות עמודה', 'Finding an inverse with column operations'),
    matrices: { A: inverse.A }, steps: [
      { ...step('הפכו את החלק העליון ל־I₂ בפעולות עמודה לבחירתכם, וקראו את A⁻¹ מהחלק התחתון.',
        'Turn the top block into I₂ with your choice of column operations, then read A⁻¹ from the bottom block.',
        grid('A⁻¹', inverse['A⁻¹'])), columnWorkspace: { matrix: [...inverse.A,[1,0],[0,1]], split: 2, goal: [[1,0],[0,1]],
          exampleOperations:[{kind:'add',target:1,source:0,factor:'-2'},{kind:'scale',target:1,factor:'-1'},{kind:'add',target:0,source:1,factor:'-3'}] } },
    ],
  },
  {
    id: 'les6-normal-form', section: 'normal-form', concept: 'normalForm',
    title: words('מעמודות מובילות לבלוק יחידה', 'From pivot columns to an identity block'),
    matrices: { R }, steps: [
      step('קבעו כמה עמודות מובילות יש ב־R.', 'How many pivot columns does R have?', grid('r', [[2]])),
      { ...step('אפסו את העמודות החופשיות באמצעות עמודות הציר, סדרו את עמודות היחידה משמאל והזינו את הצורה הנורמלית.',
        'Use the pivot columns to clear the free columns, move the unit columns to the left, and enter the normal form.',
        grid('RP', RP)), columnWorkspace: { matrix: R, goal: RP, exampleOperations:[
          {kind:'add',target:1,source:0,factor:'-2'},{kind:'add',target:3,source:0,factor:'-3'},
          {kind:'add',target:3,source:2,factor:'-4'},{kind:'swap',target:1,source:2}] } },
    ],
  },
  {
    id: 'les6-trace-products', section: 'trace', concept: 'tr_mul_comm',
    title: words('עקבות של מכפלות מסדרים שונים', 'Traces of products of different sizes'),
    matrices: { A: trace.A, B: trace.B }, steps: [
      step('מצאו את האיבר היחיד ב־AB ואת שלושת איברי האלכסון של BA לפי סדרם.',
        'Find the single entry of AB and the three diagonal entries of BA in order.',
        grid('AB', [[32]]), grid('diag(BA)', [[4,10,18]])),
      step('חשבו את שתי העקבות.', 'Compute the two traces.', grid('tr(AB)', [[32]]), grid('tr(BA)', [[32]])),
    ],
  },
  {
    id: 'les6-cyclic-trace', section: 'trace', concept: 'tr_mul_mul_rotate',
    title: words('אילו סדרי כפל שומרים על העקבה?', 'Which factor orders preserve the trace?'),
    matrices: lesson6Matrices['Les6.A₁'], steps: [
      step('חשבו את tr(ABC), השתמשו בסיבוב מעגלי למציאת tr(BCA) וחשבו בנפרד את tr(BAC).',
        'Compute tr(ABC), use a cyclic rotation to find tr(BCA), then calculate tr(BAC) separately.',
        grid('tr(ABC)', [[1]]), grid('tr(BCA)', [[1]]), grid('tr(BAC)', [[0]])),
    ],
  },
  {
    id: 'les6-commutator', section: 'trace', concept: 'not_exists_mul_sub_mul_eq_one',
    title: words('המשוואה AB − BA = I₂ בשני שדות', 'The equation AB − BA = I₂ over two fields'),
    context: words('נפרש את אותן שתי מטריצות תחילה מעל ℝ ואחר כך מעל ℤ₂.',
      'Interpret the same two matrices first over ℝ and then over ℤ₂.'),
    matrices: lesson6Matrices['Les6.commutator_zmod2'], steps: [
      step('חשבו את ההפרש ואת עקבתו מעל ℝ.', 'Find the difference and its trace over ℝ.',
        grid('AB − BA', [[1,0],[0,-1]]), grid('tr(AB − BA)', [[0]])),
      step('חשבו שוב מעל ℤ₂. השתמשו בנציגים 0 ו־1 וקבעו אם ההפרש שווה למטריצת היחידה.',
        'Recompute over ℤ₂ using the representatives 0 and 1. Decide whether the difference equals the identity.',
        grid('AB − BA', [[1,0],[0,1]]), choice('AB − BA = I₂', true)),
    ],
  },
].map(q => ({ lesson: 6, context: real, ...q }));
