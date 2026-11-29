import { words, grid, step, choice } from './workbook-items.js';
import { tutorial, general, pair, scalar, select } from './tutorial-items.js';
import { rootTable } from './complex-sheet.js';
import { echelon, isContradictionRow, number } from './gaussian.js';

const real = words('עובדים מעל ℝ.','Work over ℝ.');
const ex = (n,he,en,context,steps,matrices) => tutorial(3,n,he,en,context,steps,matrices);
const unique = [[2,4,0,1],[0,0,1,1],[1,1,0,1]];
const line = [[2,4,0,1],[0,3,1,1]];
const inconsistent = [[1,4,1],[1,0,1],[0,1,1]];
const verdict = (he,en,expected) => choice(words(he,en),expected);

export const tutorial3 = [
  ex(1,'הצבה לאחור','Back substitution',real,[
    step('התחילו בשורה השלישית והציבו לאחור. הזינו את הפתרון לפי סדר המשתנים x,y,z.',
      'Start at the bottom and substitute upwards. Give the solution in x,y,z order.',grid('x',[[2],[0],[2]]))],
    {'[A | b]':[[1,1,2,6],[0,2,2,4],[0,0,3,6]]}),
  ex(2,'ארבעה משתנים ושלושה צירים','Four variables and three pivots',real,[
    step('זהו את מספר המשתנים החופשיים וכתבו איבר כללי בסדר x,y,z,w. השתמשו בפרמטר ממשי.',
      'Give the number of free variables and a general solution in x,y,z,w order using a real parameter.',
      scalar(words('משתנים חופשיים','Free variables'),1),general([[1,0,0,0,6],[0,1,0,0,4],[0,0,1,0,6]],'(x,y,z,w)'))],
    {'[A | b]':[[1,0,0,0,6],[0,1,0,0,4],[0,0,1,0,6]]}),
  ex(3,'דירוג מערכת עם פתרון יחיד','Reducing a system with a unique solution',real,[
    step('בחרו פעולות שורה עד לצורה מדורגת. אפשר להמשיך גם לצורה הקנונית.',
      'Choose row operations until you reach echelon form. You may continue to reduced echelon form.',
      {label:'[A | b]',example:[[1,0,0,'3/2'],[0,1,0,'−1/2'],[0,0,1,1]],reduction:{matrix:unique,acceptMatrix:echelon,goalHint:words('המשיכו עד שהמטריצה מדורגת.', 'Continue until the matrix is in echelon form.')}}),
    step('הציבו לאחור והזינו את שלוש הקואורדינטות.','Back-substitute and enter all three coordinates.',grid('x',[['3/2'],['-1/2'],[1]]))],{'[A | b]':unique}),
  ex(4,'פרמטר חופשי במערכת מדורגת','A free parameter in an echelon system',real,[
    step('מצאו את מספר העמודה החופשית (החל מ־1), ואז כתבו את כל הפתרונות כווקטור מתואם או כסכום אפיני.',
      'Give the index of the free column (starting at 1), then describe all solutions in coordinates or as an affine sum.',
      scalar(words('עמודה חופשית','Free column'),3),{...general(line,'(x,y,z)'),example:[['((4t−1)/6, (1−t)/3, t)']]})],{'[A | b]':line}),
  ex(5,'שורת סתירה','Finding a contradiction row',real,[
    step('בצעו פעולות שורה עד שמופיעה משוואה מהצורה 0 = c עם c ≠ 0. די בשורה אחת.',
      'Choose row operations until a row reads 0 = c with c ≠ 0. One such row suffices.',
      {label:'[A | b]',example:[[1,4,1],[0,-4,0],[0,0,1]],reduction:{matrix:inconsistent,acceptMatrix:m=>m.some(isContradictionRow),goalHint:words('חפשו שורה שאגף שמאל שלה אפס ואגף ימין שלה שונה מאפס.', 'Look for a zero left-hand side with a nonzero right-hand side.')}}),
    step('כמה פתרונות יש למערכת?','How many solutions are there?',scalar('|S|',0))],{'[A | b]':inconsistent}),
  ex(6,'מספר הפתרונות כתלות ב־a','Classifying a system by a parameter',
    words('לכל a ∈ ℝ סווגו את המערכת הנתונה. מצאו את הפתרון כשהוא יחיד ואת הישר במקרה האינסופי.',
      'Classify the displayed system for every real a. Find the unique solution when it exists and the line in the infinite case.'),[
    step('חסרו a פעמים השורה הראשונה משתי האחרות, ואז חסרו את השורה השנייה מהשלישית. מתקבלות (1−a)z = 2 ו־a(3−a)y = 3−a. הזינו את שני ערכי a המובילים לסתירה, ואת הערך עם אינסוף פתרונות.',
      'Subtract a times row one from each remaining row to obtain (1−a)z = 2 and a(3−a)y = 3−a after eliminating z. Give both inconsistent values and the value giving infinitely many solutions.',
      rootTable(words('אין פתרון','No solution'),[[0],[1]],['a']),scalar(words('אינסוף פתרונות','Infinitely many solutions'),3)),
    step('לכל ערך אחר מצאו את הפתרון היחיד. כתבו את המונה בכל קואורדינטה לפי המכנה הנתון.',
      'For every other a, find the unique solution by supplying the numerator over each given denominator.',
      scalar('x = □/(1−a)',-2),scalar('y = □/a',1),scalar('z = □/(1−a)',2)),
    step('תארו את כל הפתרונות גם במקרה האינסופי.','Describe all solutions in the infinite case as well.',general([[1,3,0,2],[0,0,1,-1]],'(x,y,z)'))],
    {'[A | b]':[[1,'a',1,1],['a','a²',1,'2+a'],['a','3a',1,5]]}),
  ex(7,'סתירה באמצעות הצבה','Inconsistency by substitution',
    words('נתון x + 3y = 5, y − z = 2, x + 2y + z = 4. פתרו מעל ℝ.','Over ℝ solve x + 3y = 5, y − z = 2, x + 2y + z = 4.'),[
    step('הציבו z = y − 2 במשוואה השלישית. איזה ערך של x + 3y נדרש ממנה, ואיזה ערך נדרש מהראשונה? כמה פתרונות נותרים?',
      'Substitute z = y − 2 in equation three. What value of x + 3y does it require, what does equation one require, and how many solutions remain?',
      grid('x + 3y',[[6,5]],['R₃','R₁']),scalar('|S|',0))]),
  ex(8,'שני פירושים לאותה מטריצה','Two readings of the same matrix',real,[
    step('א. זו מטריצת המקדמים של מערכת הומוגנית בארבעה משתנים. הוסיפו אגף ימין אפס וכתבו איבר כללי.',
      'A. This is the coefficient matrix of a homogeneous four-variable system. Append a zero right-hand side and give the general solution.',
      general([[1,0,2,-1,0],[0,1,0,3,0]],'(x,y,z,w)')),
    step('ב. כעת העמודה האחרונה היא אגף ימין למערכת בשלושה משתנים. מהי קבוצת הפתרונות?',
      'B. Now the last column is the right-hand side of a three-variable system. Describe the entire solution set.',
      general([[1,0,2,-1],[0,1,0,3]],'(x,y,z)'))],{M:[[1,0,2,-1],[0,1,0,3]]}),
  {...ex(9,'מערכת מעל המרוכבים','A complex linear system',
    words('פתרו מעל ℂ את המערכת שבמטריצה המורחבת.','Solve the system represented by the augmented matrix over ℂ.'),[
    step('כתבו את שלושת רכיבי הפתרון לפי החלק הממשי והחלק המדומה.','Enter the real and imaginary parts of the three solution coordinates.',
      pair('x',-2,-3),pair('y',0,2),pair('z',-1,-2))],{'[A | b]':[['i',2,1,2],[1,2,0,'−2 + i'],[1,'1 − 2i',1,'1 − 3i']]}),progressId:'tut4-R1'},
  {...ex(10,'מישור הפתרונות של x + y + z = 2','The solution plane x + y + z = 2',
    words('מצאו את כל השלשות הממשיות המקיימות x + y + z = 2.','Find all real triples satisfying x + y + z = 2.'),[
    step('כתבו איבר כללי בעזרת שני פרמטרים. אפשר להזין גם סכום של וקטורים.','Use two parameters to describe a general element. An affine sum is also accepted.',{...general([[1,1,1,2]]),example:[['(2−t−s, t, s)']]})]),progressId:'tut4-R2'},
  ex(11,'שחזור המטריצה מפעולות שורה','Recovering a matrix from row operations',
    words('מ־A התקבלה B לאחר הפעולות לפי הסדר R₁ ↔ R₃, ‏R₂ → 3R₂, ‏R₂ → R₂ − 2R₁. מצאו את A מעל ℝ.',
      'Starting at A, apply R₁ ↔ R₃, then R₂ → 3R₂, then R₂ → R₂ − 2R₁, obtaining B. Recover A over ℝ.'),[
    step('הפכו את סדר הפעולות. תחילה בטלו את הוספת הכפולה ואחר כך את הכפל בסקלר. הזינו את שני הסקלרים ואת A אחרי ההחלפה האחרונה.',
      'Undo the operations in reverse order. First undo the row addition, then undo the scaling. Enter both factors and the matrix A after the final swap.',
      scalar('R₂ → R₂ + □R₁',2),scalar('R₂ → □R₂','1/3'),grid('A',[[2,0,1],['2/3','5/3',1],[1,2,0]]))],{B:[[1,2,0],[0,1,3],[2,0,1]]}),
  ex(12,'שש טענות על מערכות ודירוג','Six claims about systems and echelon forms',real,[
    step('א. האם לכל מערכת עם מטריצה מורחבת 2×4 אין פתרון? נמקו בעזרת המטריצה המורחבת שכולה אפסים. תנו פתרון אחד.',
      'A. Is every system with a 2×4 augmented matrix inconsistent? Use the all-zero augmented matrix and give one solution.',
      verdict('הטענה נכונה','The claim is true',false),
      {...grid('(x,y,z)',[[0],[0],[0]]),check:values => {
        for (let i=0;i<3;i++) {
          try { number(values[i]); } catch { return {index:i,code:'number'}; }
        }
        return null;
      }}),
    step('ב. האם מטריצות שונות מוכרחות להיות בעלות צורות קנוניות שונות? השוו את I₂ עם B = [1 1; 0 1]. כתבו את הצורה הקנונית של B.',
      'B. Must different matrices have different reduced forms? Compare I₂ with B = [1 1; 0 1]. Enter the reduced form of B.',
      verdict('הטענה נכונה','The claim is true',false),grid('rref(B)',[[1,0],[0,1]])),
    step('ג. האם במערכת עם m משוואות יש לכל היותר m משתנים חופשיים? בדקו את המשוואה x = 3 בשלושה משתנים x,y,z.',
      'C. Does a system of m equations have at most m free variables? Consider x = 3 in the three variables x,y,z.',
      verdict('הטענה נכונה','The claim is true',false),scalar('m',1),scalar(words('משתנים חופשיים','Free variables'),2)),
    step('ד. האם לכל מערכת עם אינסוף פתרונות יש שורת אפסים בדירוג? עבור אותה משוואה x = 3 כתבו איבר כללי וספרו את שורות האפסים.',
      'D. Must a system with infinitely many solutions have a zero row in echelon form? For the same equation x = 3 give the general solution and number of zero rows.',
      verdict('הטענה נכונה','The claim is true',false),general([[1,0,0,3]],'(x,y,z)'),scalar(words('שורות אפסים','Zero rows'),0)),
    {...step('ה. האם בכל עמודה של מטריצה קנונית יש בדיוק איבר אחד שאינו אפס? בדקו את מספר האיברים שאינם אפס בעמודות 3 ו־4 של R.',
      'E. Does each column of a reduced echelon matrix have exactly one nonzero entry? Count nonzero entries in columns 3 and 4 of R.',
      verdict('הטענה נכונה','The claim is true',false),grid('R',[[2,0]],['C₃','C₄'])),matrices:{R:[[1,0,1,0],[0,1,1,0]]}},
    step('ו. האם A ∼ B אם ורק אם הצורות הקנוניות שלהן שוות? נמקו את שני הכיוונים. נסמן ב־D צורה קנונית.',
      'F. Is A ∼ B equivalent to equality of reduced forms? Justify both directions, writing D for a reduced form.',
      verdict('הטענה נכונה','The claim is true',true),
      select('A → B → D','unique',[['size','לכל מטריצות מאותו סדר צורה קנונית אחת','All matrices of one size share a reduced form'],['unique','יחידות הצורה הקנונית מזהה את D גם כצורה של A','Uniqueness makes D the reduced form of A as well']]),
      select('A → D, B → D','reverse',[['reverse','הפכו את המסלול B → D ושרשרו אותו אחרי A → D','Reverse the path B → D and append it to A → D'],['transpose','שחלפו את D','Transpose D']]))]),
];
