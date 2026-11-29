import { words, grid, step, ex, choice } from './workbook-items.js';
import { scalar, select } from './tutorial-items.js';
import { number, add, reduced } from './gaussian.js';
import { rank } from './general-element.js';
import { multiply, checkSquareExample } from './sheet5-examples.js';

const real = words('המטריצות בסעיף זה מעל ℝ.', 'The matrices in this part are over ℝ.');
const topics = {
  '1a':['transpose','transpose_mul'], '1b':['transpose','Les6.transpose_AB'],
  '1c':['symmetry','isSymmetric_mul_transpose'], '1d':['symmetry','existsUnique_symm_add_antisymm'],
  '2a':['column-operations','ColOp.apply_eq_mul'], '2b':['column-operations','ColOp.applyAll'],
  '2c':['column-inverse','vcat'], '3a':['normal-form','Les6.R'],
  '3b':['normal-form','proof/rowEquiv_iff_exists_isInvertible'], '3c':['normal-form','IsReducedEchelonWith.colEquiv_clear'],
  '3d':['normal-form','normalForm'], '4a':['trace','Les6.tr_not_mul'], '4b':['trace','tr_mul_comm'],
  '4c':['trace','transpose_mul_self_apply'], '4d':['trace','transpose_mul_self_apply'],
};
function exercise(id,part,steps,matrices={},context=real) {
  const [section,concept] = topics[id];
  return {...ex('ex6-'+id,6,part,steps,matrices,context),section,concept};
}
const transpose = matrix => matrix[0].map((_,j)=>matrix.map(row=>row[j]));
const identity = n => Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)));
const trace = a => a.reduce((s,row,i)=>add(s,row[i]),'0');
const same = (a,b) => a.every((row,i)=>row.every((v,j)=>number(v)===number(b[i][j])));
const A = [[1,2,0],[-1,3,4]], B = [[2,1],[0,-1],[1,3]];
const AB = multiply(A,B), BA = multiply(B,A), At = transpose(A), Bt = transpose(B);
const M = [[1,4,-2],[0,2,5],[6,1,3]];
const C = [[1,2,0],[3,-1,2]], I3 = identity(3);
const F1 = [[0,0,1],[0,1,0],[1,0,0]], F2 = [[1,0,0],[0,3,0],[0,0,1]], F3 = [[1,0,2],[0,1,0],[0,0,1]];
const H = [[1,0,2],[2,1,3],[1,1,2]];
const X = [[1,2,1,0],[2,4,3,1],[1,2,2,1]], R = [[1,2,0,-1],[0,0,1,1],[0,0,0,0]];
const normal = [[1,0,0,0],[0,1,0,0],[0,0,0,0]];
const U = [[1,2],[0,3]], V = [[2,-1],[1,1]];
const UV = multiply(U,V), VU = multiply(V,U);
const elementary = words('מכפלה של מטריצות אלמנטריות הפיכות','A product of invertible elementary matrices');
const whyInvertible = label => select(label,'product',[
  ['square','כל מטריצה ריבועית הפיכה','Every square matrix is invertible'],
  ['product',elementary.he,elementary.en],
  ['nonzero','די באיבר אחד שונה מאפס','One nonzero entry suffices']]);

function invertibleFactor(label,size,original,target,left) {
  return {...grid(label,identity(size)),check(values) {
    const cells=[];
    for(let i=0;i<size*size;i++){
      try {cells.push(number(values[i]));}catch{return {index:i,code:'number'};}
    }
    const factor=Array.from({length:size},(_,i)=>cells.slice(i*size,(i+1)*size));
    if(rank(factor)!==size)return {index:0,detail:words('המטריצה שהזנתם צריכה להיות הפיכה.','Your factor must be invertible.')};
    const product=left?multiply(factor,original):multiply(original,factor);
    return same(product,target)?null:{index:0,detail:words('כפלו ובדקו אם התוצאה היא מטריצת היעד.','Multiply and compare the result with the target matrix.')};
  }};
}

export const sheet6 = [
  exercise('1a','1א',[
    step('שחלפו את שתי המטריצות וחשבו את AB.','Transpose both matrices and compute AB.',
      grid('Aᵀ',At),grid('Bᵀ',Bt),grid('AB',AB)),
    step('חשבו את (AB)ᵀ ואת BᵀAᵀ ובדקו אם הן שוות.','Compute (AB)ᵀ and BᵀAᵀ and compare them.',
      grid('(AB)ᵀ',transpose(AB)),grid('BᵀAᵀ',multiply(Bt,At)),choice('(AB)ᵀ = BᵀAᵀ',true))],{A,B}),
  exercise('1b','1ב',[
    step('האם AᵀBᵀ מוגדרת? מצאו את הסדר ואת המכפלה.','Is AᵀBᵀ defined? Give its dimensions and entries.',
      choice(words('המכפלה מוגדרת','The product is defined'),true), grid('AᵀBᵀ',[[3,3]],['m','n']),grid('AᵀBᵀ',multiply(At,Bt))),
    step('חשבו גם את BA. איזו מכפלה משחלפים כדי לקבל AᵀBᵀ?','Compute BA. Which product transposes to AᵀBᵀ?',
      grid('BA',BA),select('AᵀBᵀ','ba',[['ab','(AB)ᵀ'],['ba','(BA)ᵀ']]))],{A,B}),
  exercise('1c','1ג',[
    step('חשבו את שתי המכפלות. בדקו סימטריות באמצעות השוואת כל מכפלה למשוחלפת שלה.','Compute the two products. Test symmetry by comparing each product with its transpose.',
      grid('AAᵀ',multiply(A,At)),grid('AᵀA',multiply(At,A)),choice('(AAᵀ)ᵀ = AAᵀ',true),choice('(AᵀA)ᵀ = AᵀA',true))],{A}),
  exercise('1d','1ד',[
    step('פרקו את M לסכום S + K, כאשר S סימטרית ו־K אנטי־סימטרית. התחילו בשחלוף.',
      'Decompose M as S + K, with S symmetric and K skew-symmetric. Start by transposing M.',grid('Mᵀ',transpose(M))),
    step('הזינו את שני חלקי הפירוק. איזה תנאי בשדה מאפשר את החלוקה ב־2 ואת היחידות?',
      'Enter the two summands. Which field condition permits division by 2 and ensures uniqueness?',
      grid('S',[[1,2,2],[2,2,3],[2,3,3]]),grid('K',[[0,2,-4],[-2,0,2],[4,-2,0]]),
      select('F','char',[['char','char(F) ≠ 2'],['even','char(F) = 2']]))],{M}),
  exercise('2a','2א',[
    ['C₁ ↔ C₃',F1],['C₂ → 3C₂',F2],['C₃ → C₃ + 2C₁',F3]
  ].map(([op,f])=>step('הפעילו על A המקורית את '+op+'. בנו F = g(I₃), חשבו g(A) ישירות ואמתו בכפל מימין.',
    'Apply '+op+' to the original A. Build F = g(I₃), compute g(A) directly and verify by right multiplication.',
    grid('F',f),grid('g(A)',multiply(C,f)),grid('AF',multiply(C,f)))),{A:C}),
  exercise('2b','2ב',[
    step('הפעילו ברצף על A את C₁ ↔ C₃, אחר כך C₂ → 3C₂ ולבסוף C₃ → C₃ + 2C₁. הזינו את המטריצה אחרי כל פעולה.',
      'Starting at A, first swap C₁ and C₃, then scale C₂ by 3, then add twice C₁ to C₃. Enter the matrix after each operation.',
      grid('A₁',multiply(C,F1)),grid('A₂',multiply(multiply(C,F1),F2)),grid('B',[[0,6,1],[2,-3,7]])),
    step('בחרו את סדר הגורמים שנותן את שלוש הפעולות בכפל מימין, והסבירו מדוע המכפלה הפיכה. מצאו P הפיכה המקיימת AP = B.',
      'Choose the order of the three right factors and justify invertibility of their product. Give an invertible P satisfying AP = B.',
      select('P₀','forward',[['back','F₃F₂F₁'],['forward','F₁F₂F₃'],['sum','F₁ + F₂ + F₃']]),whyInvertible('P₀'),
      {...invertibleFactor('P',3,C,[[0,6,1],[2,-3,7]],false),example:multiply(multiply(F1,F2),F3)})],{A:C}),
  exercise('2c','2ג',[
    {...step('בצעו פעולות עמודה לבחירתכם על H שמעל I₃ עד שתתקבל I₃ בחלק העליון. קראו מהחלק התחתון את ההופכית.',
      'Apply column operations of your choice to H stacked above I₃ until the top becomes I₃. Read the inverse from the bottom.',
      grid('H⁻¹',[[-1,2,-2],[-1,0,1],[1,-1,1]])),columnWorkspace:{matrix:[...H,...I3],split:3,goal:I3,exampleOperations:[
        {kind:'add',target:2,source:0,factor:'-2'},{kind:'add',target:2,source:1,factor:'1'},
        {kind:'add',target:1,source:2,factor:'-1'},{kind:'add',target:0,source:2,factor:'-1'},
        {kind:'add',target:0,source:1,factor:'-2'}]}}],{H}),
  exercise('3a','3א',[
    step('הביאו את A לצורה המדורגת הקנונית בפעולות שורה.','Use row operations to bring A to reduced echelon form.',
      {label:'A',reduction:{matrix:X,acceptMatrix:reduced}}),
    step('כתבו את מספר העמודות המובילות ואת מיקומיהן משמאל לימין (מתחילים ב־1).','Give the number of pivot columns and their positions from left to right (starting at 1).',
      scalar('r',2),grid('J(R)',[[1,3]],['j₁','j₂']))],{A:X}),
  exercise('3b','3ב',[
    step('הפעילו פעולות שורה על [A | I₃] עד שהבלוק השמאלי יהיה R. הבלוק הימני עוקב אחר אותן פעולות.',
      'Reduce [A | I₃] until its left block is R. The right block records the same operations.',
      {label:'[A | I₃]',reduction:{matrix:X.map((row,i)=>[...row,...I3[i]]),acceptMatrix:m=>same(m.map(row=>row.slice(0,4)),R),
        goalHint:words('המשיכו עד שהבלוק השמאלי יהיה R.','Continue until the left block equals R.')}}),
    step('קראו גורם הפיך מהבלוק הימני או מצאו גורם אחר המקיים QA = R. מדוע הגורם שנוצר מפעולות השורה הפיך?',
      'Read an invertible left factor from the right block or supply another with QA = R. Why is the factor obtained by row operations invertible?',
      invertibleFactor('Q',3,X,R,true),whyInvertible('Q₀'))],{A:X,R}),
  exercise('3c','3ג',[
    {...step('בצעו פעולות עמודה על R ועל I₄ שמתחתיה. הביאו את R לבלוק I₂ בפינה השמאלית העליונה עם אפסים ביתר המקומות. הזינו P הפיכה כך ש־RP היא המטריצה שהתקבלה.',
      'Operate on the columns of R stacked above I₄. Reduce R to an upper-left I₂ with zeros elsewhere. Enter an invertible P such that RP is the resulting matrix.',
      invertibleFactor('P',4,R,normal,false)),columnWorkspace:{matrix:[...R,...identity(4)],split:3,goal:normal,
        goalHint:words('המשיכו עד שבחלק העליון יישאר I₂ בפינה ואפס בכל מקום אחר.','Continue until the upper block has I₂ in the corner and zeros elsewhere.')}}],{R}),
  exercise('3d','3ד',[
    step('נתון QA = R, ופעולות העמודה מעבירות את R לצורה הקנונית RP מדרגה 2. הסיקו מהו QAP ונמקו את המעבר.',
      'Given QA = R and the rank-two normal form RP from column operations, determine QAP and justify the step.',
      grid('QAP',normal),select('Q(AP) = (QA)P','assoc',[['comm','חילופיות הכפל','Commutativity of multiplication'],['assoc','קיבוציות הכפל','Associativity of multiplication']]))],{A:X,R}),
  exercise('4a','4א',[
    step('חשבו את העקבות של A ושל B ואת שתי המכפלות.','Compute the traces of A and B and both matrix products.',
      scalar('tr(A)',4),scalar('tr(B)',3),grid('AB',UV),grid('BA',VU)),
    step('השוו בין העקבות ובין המכפלות. האם העקבה כפלית באופן כללי?','Compare the traces and the products. Is trace multiplicative in general?',
      scalar('tr(AB)',7),scalar('tr(BA)',7),scalar('tr(A)·tr(B)',12),choice('AB = BA',false),choice(words('העקבה כפלית','Trace is multiplicative'),false))],{A:U,B:V}),
  exercise('4b','4ב',[
    step('עבור המטריצות המלבניות משאלה 1 חשבו את איברי האלכסון של BA ואת שתי העקבות.',
      'For the rectangular matrices from question 1 calculate the diagonal of BA and both traces.',
      grid('diag(BA)',[[1,-3,12]],['(1,1)','(2,2)','(3,3)']),scalar('tr(BA)',10),scalar('tr(AB)',10))],{A,B}),
  exercise('4c','4ג',[
    step('חשבו את tr(AAᵀ), את tr(AᵀA) ואת סכום ריבועי איברי A. בחרו את ההסבר לשוויון עם סכום הריבועים.',
      'Find tr(AAᵀ), tr(AᵀA) and the sum of the squared entries of A. Justify the equality with that sum.',
      scalar('tr(AAᵀ)',31),scalar('tr(AᵀA)',31),scalar('Σᵢⱼ aᵢⱼ²',31),
      select('tr(AᵀA)','columns',[['columns','כל איבר אלכסוני הוא סכום ריבועי עמודה של A','Each diagonal entry sums the squares in one column of A'],['mult','העקבה כפלית','Trace is multiplicative']]))],{A}),
  exercise('4d','4ד',[
    step('בנו מטריצה ממשית ריבועית שעבורה tr(A²) < 0. הפרידו בין שורות בירידת שורה או בנקודה־פסיק.',
      'Construct a real square matrix with tr(A²) < 0. Separate rows by a newline or semicolon.',
      {label:'A',longText:true,check:vs=>checkSquareExample(vs,a=>trace(multiply(a,a)).startsWith('-')?null:
        {index:0,detail:words('חשבו את A² ובדקו שסכום איברי האלכסון שלילי ממש.','Square A and check that its diagonal sum is strictly negative.')})}),
    step('הסבירו מדוע הדוגמה מתיישבת עם סעיף ג׳. איזו עקבה מובטח שתהיה אי־שלילית?',
      'Explain why your example agrees with part C. Which trace is guaranteed to be nonnegative?',
      select('ℝ','gram',[['square','tr(A²)'],['both','שתיהן','Both'],['gram','tr(AᵀA)']]))]),
];
