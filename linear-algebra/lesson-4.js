import { groupLessonItems } from './lesson-sections.js';

const words = (he, en) => ({he, en});
const topics = [
  {id:'existence', title:words('קיום והאלגוריתם של גאוס', 'Existence and Gaussian elimination')},
  {id:'homogeneous', start:'homSolutions', title:words('מערכות הומוגניות', 'Homogeneous systems')},
  {id:'uniqueness', start:'eq_of_homSolutions_eq', title:words('משפט היחידות ושתי דוגמאות', 'The uniqueness theorem and two examples')},
  {id:'basic-solutions', start:'basicSol', title:words('פתרונות יסודיים', 'Basic solutions')},
  {id:'proof', start:'leadingCols_subset_of_homSolutions_eq', title:words('שלושת שלבי הוכחת היחידות', 'The three steps of the uniqueness proof')},
  {id:'row-equivalence', start:'existsUnique_rowEquiv_isReducedEchelon', title:words('הצורה הקנונית ומבחן לשקילות שורה', 'The canonical form and a test for row equivalence')},
];
export const groupLesson4 = items => groupLessonItems(items, topics);

export function lesson4Key(item) {
  if (item.label === 'intro') return 'intro';
  return item.lean.match(/`([^`]+)`/)?.[1] || item.lean;
}

const entries = {
  intro: words('נתחיל במטריצה A מעל שדה F. נוכיח שאפשר להגיע ממנה בפעולות שורה למטריצה מדורגת קנונית R. אחר כך נוכיח שאם מגיעים בשתי דרכים למטריצות קנוניות, התוצאות שוות.',
    'Start with a matrix A over a field F. We first show that row operations can produce a reduced echelon matrix R. We then show that any two such reductions end at the same matrix.'),
  IsLeading: words('האיבר המוביל בשורה שאינה אפס הוא האיבר הראשון השונה מאפס. בצורה המדורגת הקנונית שורות האפס בתחתית, האיברים המובילים מתקדמים ימינה משורה לשורה, כל איבר מוביל הוא 1 וכל יתר האיברים בעמודתו אפס. J(A) היא קבוצת העמודות המובילות. במערכת הומוגנית מדורגת המשתנים בעמודות האחרות חופשיים. פעולות שורה הפיכות, ושקילות שורה היא יחס שקילות. אם [A | b] ∼ [B | c], למערכות Ax = b ו־Bx = c אותה קבוצת פתרונות. בשורה i של מטריצה קנונית, נסמן ב־j את עמודת הציר. כל המקדמים משמאל לציר הם אפס, ובעמודות הציר האחרות המקדמים אפס. לכן משוואת השורה במערכת ההומוגנית קובעת את המשתנה המוביל לפי המשתנים החופשיים, xⱼ = −Σ(k ∉ J(A)) aᵢₖxₖ.',
    'The leading entry of a nonzero row is its first nonzero entry. In reduced echelon form, zero rows come last, leading entries move right as we move down, each leading entry is 1, and all other entries in its column are zero. J(A) denotes the pivot columns. In a reduced homogeneous system the remaining variables are free. Row operations are reversible and row equivalence is an equivalence relation. If [A | b] ∼ [B | c], then Ax = b and Bx = c have the same solution set. In row i of a reduced echelon matrix, let j be the pivot column. Entries left of the pivot and entries in the other pivot columns are zero. The homogeneous row equation thus determines the pivot variable from the free variables, xⱼ = −Σ(k ∉ J(A)) aᵢₖxₖ.'),
  exists_rowEquiv_isReducedEchelon: words('משפט הקיום. לכל מטריצה A מסדר m×n מעל F קיימת מטריצה R מדורגת קנונית כך ש־A ∼ R. ההוכחה גם נותנת דרך לחשב את R.',
    'Existence theorem. For every m×n matrix A over F there is a reduced echelon matrix R with A ∼ R. The proof gives a procedure for computing R.'),
  'GaussShape.skip': words('סורקים את העמודות משמאל לימין. (1) בוחרים את השורה הפנויה הראשונה. (2) מחפשים בעמודה הנוכחית איבר שאינו אפס בשורה זו או מתחתיה. אם אין כזה, עוברים לעמודה הבאה. (3) מחליפים שורות כדי להביא את האיבר לשורה הפנויה. (4) מחלקים אותה באיבר המוביל. (5) מוסיפים כפולות שלה לשאר השורות כדי לאפס את העמודה מעליו ומתחתיו. ממשיכים בשורה הבאה ובעמודות שמימין.',
    'Scan columns from left to right. (1) Take the first unused row. (2) In the current column, look for a nonzero entry in or below that row. If none exists, skip the column. (3) Swap rows to bring the entry into place. (4) Divide its row by the pivot. (5) Add multiples of that row to clear the column above and below. Continue with the next unused row and the columns to the right.'),
  'GaussShape.pivot_step': words('מחליפים שורות, כופלים שורה בסקלר שונה מאפס ומוסיפים לשורה כפולה של שורה אחרת. החלוקה בציר אפשרית משום שהוא איבר שונה מאפס בשדה. בכל מעבר מסיימים לטפל בעמודה אחת, ומספר העמודות סופי.',
    'Swap rows, scale a row by a nonzero scalar, or add a multiple of a different row. Division by the pivot is possible because it is nonzero in a field. Each pass finishes one column, and there are only finitely many columns.'),
  'Les4.A': words('עמודה 1 של A היא עמודת אפסים. בעמודה 2 מחליפים בין השורות הראשונה והשנייה, מחלקים את הראשונה ב־2 ומחסרים אותה מהשלישית. בעמודה 3 כבר אין ציר חדש. בעמודה 4 מחלקים את השורה השנייה ב־2 ומחסרים חצי ממנה מכל אחת מהשורות הראשונה והשלישית. מתקבלת R עם שתי שורות שאינן אפס ועם J(R) = {2, 4}.',
    'Column 1 of A is zero. In column 2, swap rows 1 and 2, divide row 1 by 2, and subtract it from row 3. Column 3 gives no new pivot. In column 4, divide row 2 by 2 and subtract half of it from rows 1 and 3. The result R has two nonzero rows and J(R) = {2, 4}.'),
  gaussShape_start: words('לפני שמתחילים אין עמודות שטופלו. לאחר טיפול במספר עמודות, עמודות הציר שכבר נבחרו הן עמודות יחידה, ובשורות שעדיין פנויות כל העמודות שטופלו הן אפס. לכן בחירת הציר הבא ואיפוס העמודה שלו משמרים את הצירים הקודמים. באינדוקציה משלימים את כל העמודות ומקבלים מטריצה קנונית. במטריצת האפס אין צורך בשום פעולה.',
    'Initially no columns have been processed. After each pass the chosen pivot columns are unit columns, and the unused rows are zero throughout the processed columns. The next pivot and the operations clearing its column therefore preserve all earlier pivots. Induction over the columns yields reduced echelon form. The zero matrix needs no operations.'),
  'answered by the corollary below': words('מה קורה אם בעמודה 2 של הדוגמה בוחרים את ה־1 בשורה השלישית במקום את ה־2 בשורה השנייה? שני המסלולים מותרים. כדי להוכיח שתמיד נקבל אותה תוצאה, נברר מה אפשר לשחזר מקבוצת הפתרונות.',
    'What if we use the 1 in row 3 of column 2 in the example instead of the 2 in row 2? Both choices are legal. To prove that all choices give the same result, we ask what the solution set determines.'),
  homSolutions: words('במערכת הומוגנית אגף ימין הוא וקטור האפס. למטריצה A מסדר m×n נסמן S₀(A) = {x ∈ Fⁿ | Ax = 0}. וקטור שייך לקבוצה בדיוק כאשר כל משוואות השורה מתקיימות.',
    'A homogeneous system has zero right-hand side. For an m×n matrix A, write S₀(A) = {x ∈ Fⁿ | Ax = 0}. A vector belongs to this set precisely when it satisfies every row equation.'),
  zero_mem_homSolutions: words('וקטור האפס תמיד שייך ל־S₀(A), כי A0 = 0. המטריצה A לבדה קובעת את המערכת ההומוגנית ואת קבוצת פתרונותיה.',
    'The zero vector always belongs to S₀(A) because A0 = 0. The matrix A alone determines the homogeneous system and its solution set.'),
  'Les4.R_homSystem': words('שתי השורות של R נותנות x₂ + 2x₃ + 3x₅ = 0 וכן x₄ − x₅ = 0. העמודות החופשיות הן 1, 3 ו־5. נציב x₁ = t, x₃ = u, x₅ = w ונקבל x = (t, −2u − 3w, u, w, w), לכל t,u,w ∈ ℝ. אלה גם כל הפתרונות של Ax = 0.',
    'The two nonzero rows of R give x₂ + 2x₃ + 3x₅ = 0 and x₄ − x₅ = 0. Columns 1, 3 and 5 are free. Setting x₁ = t, x₃ = u and x₅ = w gives x = (t, −2u − 3w, u, w, w), for all real t,u,w. These are also all the solutions of Ax = 0.'),
  'RowEquiv.homSolutions_eq': words('אם A ∼ B, מפעילים את אותן פעולות על המטריצה המורחבת [A | 0]. העמודה האחרונה נשארת אפס בכל פעולה, ובסוף מתקבלת [B | 0]. הפעולות הפיכות, לכן כל פתרון של אחת המערכות הוא גם פתרון של האחרת, ומתקיים S₀(A) = S₀(B).',
    'If A ∼ B, perform the same row operations on the augmented matrix [A | 0]. Its last column stays zero throughout, so the result is [B | 0]. Reversibility gives both inclusions and hence S₀(A) = S₀(B).'),
  eq_of_homSolutions_eq: words('משפט היחידות. יהיו A ו־B מטריצות מדורגות קנוניות מאותו סדר מעל אותו שדה. אם S₀(A) = S₀(B), אז A = B. שתי הדוגמאות הבאות מראות כיצד הבדל בעמודת ציר או בעמודה חופשית מתגלה בפתרונות.',
    'Uniqueness theorem. Let A and B be reduced echelon matrices of the same size over the same field. If S₀(A) = S₀(B), then A = B. The next two examples show how a pivot difference or a free-column difference can be detected by a solution.'),
  'Les4.E1A': words('ב־A העמודות המובילות הן 1 ו־2. ב־B הן 1 ו־3. בפתרון של B אפשר לבחור x₂ = 1 ולקבל v = (−2, 1, 0). אז Bv = 0, אבל Av = (−2, 1). לכן קבוצות הפתרונות שונות.',
    'The pivots of A are in columns 1 and 2. Those of B are in columns 1 and 3. In B choose the free coordinate x₂ = 1, giving v = (−2, 1, 0). Then Bv = 0 while Av = (−2, 1), so the solution sets differ.'),
  'informal; made precise by claims A, B': words('אם j חופשית ב־B, אפשר לבנות פתרון של B שבו xⱼ = 1 וכל הרכיבים שמימין ל־j הם אפס. אילו j הייתה עמודת ציר ב־A, משוואת הציר הייתה מחייבת xⱼ = 0 באותו וקטור.',
    'If j is free in B, we can construct a solution of B with xⱼ = 1 and all later coordinates zero. If j were a pivot of A, its row equation would force xⱼ = 0 for that same vector.'),
  'Les4.E2A': words('כאן J(A) = J(B) = {1, 3}, אך בעמודה 4 מופיעים המקדמים 3 ו־5 בשורה הראשונה. נבחר x₂ = 0 ו־x₄ = 1. הפתרון של A הוא v = (−3, 0, −4, 1). הצבה ב־B נותנת Bv = (2, 0).',
    'Here J(A) = J(B) = {1, 3}, but the first-row entries in column 4 are 3 and 5. Set x₂ = 0 and x₄ = 1. The solution for A is v = (−3, 0, −4, 1). Substitution into B gives Bv = (2, 0).'),
  'informal; made precise by step 2': words('מציבים 1 במשתנה החופשי xₖ ואפס בכל שאר המשתנים החופשיים. בשורת ציר i נקבל xⱼᵢ + aᵢₖ = 0. לכן מן הרכיב xⱼᵢ של הפתרון אפשר לקרוא את aᵢₖ עם סימן הפוך.',
    'Set the free variable xₖ to 1 and all other free variables to zero. Pivot row i gives x at pivot jᵢ plus aᵢₖ equal to zero. Negating that pivot coordinate of the solution recovers aᵢₖ.'),
  basicSol: words('לכל עמודה חופשית k של מטריצה קנונית מגדירים פתרון יסודי v⁽ᵏ⁾. ברכיב k כותבים 1, בשאר הרכיבים החופשיים כותבים אפס, וברכיב של ציר jᵢ כותבים −aᵢₖ. כך קובעים את כל n הרכיבים של וקטור העמודה.',
    'Each free column k of a reduced echelon matrix gives a basic solution v⁽ᵏ⁾. Put 1 in coordinate k, zero in the other free coordinates, and −aᵢₖ in pivot coordinate jᵢ. This specifies all n entries of the column vector.'),
  basicSol_mem_homSolutions: words('טענה א, חלק ראשון. בשורת ציר i של Av⁽ᵏ⁾ נשארים שני מחוברים: −aᵢₖ מרכיב הציר ו־aᵢₖ מרכיב k. סכומם אפס. גם שורות האפס מתקיימות, ולכן v⁽ᵏ⁾ ∈ S₀(A).',
    'Claim A, part one. In pivot row i of Av⁽ᵏ⁾, the pivot contributes −aᵢₖ and coordinate k contributes aᵢₖ. Their sum is zero. Zero rows also vanish, so v⁽ᵏ⁾ ∈ S₀(A).'),
  basicSol_eq_zero_of_lt: words('טענה א, חלק שני. כל רכיב של v⁽ᵏ⁾ שמקומו אחרי k הוא אפס. זה נכון בהגדרה ברכיב חופשי. אם הרכיב הוא ציר jᵢ > k, האיבר aᵢₖ נמצא משמאל לאיבר המוביל בשורה ולכן הוא אפס.',
    'Claim A, part two. Every coordinate of v⁽ᵏ⁾ after k is zero. This holds by definition at a free coordinate. At a pivot jᵢ > k, the entry aᵢₖ is left of the leading entry of its row and is therefore zero.'),
  eq_zero_of_mem_homSolutions: words('טענה ב. נניח ש־j היא עמודת ציר, x ∈ S₀(A) וכל הרכיבים של x אחרי j הם אפס. בשורת הציר המקדמים שמשמאל ל־j הם אפס, וכל האיברים שמימין מוכפלים ברכיבי אפס. נשארת המשוואה xⱼ = 0.',
    'Claim B. Suppose j is a pivot, x ∈ S₀(A), and every coordinate after j vanishes. In the pivot row all coefficients before j are zero, and every term after j is multiplied by zero. The row equation reduces to xⱼ = 0.'),
  leadingCols_subset_of_homSolutions_eq: words('שלב 1. אם j עמודת ציר ב־A וחופשית ב־B, הפתרון היסודי של B לעמודה j שייך גם ל־S₀(A). לפי טענה א הרכיב שלו ב־j הוא 1 וכל רכיב מאוחר יותר הוא אפס. לפי טענה ב ב־A הרכיב ב־j הוא אפס. זו סתירה. קיבלנו J(A) ⊆ J(B), ובהחלפת התפקידים מתקבל שוויון. סדר הצירים קובע גם באיזו שורה נמצא כל ציר.',
    'Step 1. If j were a pivot in A and free in B, the basic solution of B for j would also belong to S₀(A). It has a 1 at j and, by Claim A, zeros thereafter. Claim B in A forces a zero at j, a contradiction. Thus J(A) ⊆ J(B). Reversing the roles gives equality. The ordering of the pivots fixes their rows as well.'),
  apply_eq_of_homSolutions_eq_of_not_mem: words('שלב 2. לעמודה חופשית k נציב את הפתרון היסודי של A גם ב־B. בשורת הציר המשותף jᵢ נותנת A את הערך −aᵢₖ ו־B נותנת −bᵢₖ לאותו רכיב. לכן aᵢₖ = bᵢₖ. בשורות האפס השוויון מיידי.',
    'Step 2. For a free column k, substitute the basic solution of A into B as well. At shared pivot jᵢ the same coordinate is −aᵢₖ in A and −bᵢₖ in B. Hence aᵢₖ = bᵢₖ. In the zero rows equality holds immediately.'),
  'IsReducedRowEchelon.eq_of_homSolutions_eq': words('שלב 3. עמודת ציר היא עמודת יחידה, ומיקומו של ה־1 זהה בשתי המטריצות לפי שלב 1. כל העמודות החופשיות שוות לפי שלב 2. כיסינו כל עמודה ולכן A = B.',
    'Step 3. Each pivot column is a unit column with its 1 in the same row in both matrices by Step 1. All free columns agree by Step 2. This covers every column, so A = B.'),
  'Les4.nonhomogeneous_counterexample': words('נפרש את העמודה האחרונה בכל אחת משתי המטריצות שלהלן כאגף ימין. השורה השנייה נותנת 0 = 1, ולשתי המערכות אותה קבוצת פתרונות ריקה. אף על פי כן המטריצות המורחבות קנוניות ושונות. לכן שוויון קבוצות פתרונות של מערכות לא הומוגניות אינו מספיק למשפט היחידות הזה.',
    'Read the last column of each displayed matrix as the right-hand side. In both, the second row says 0 = 1, so the two solution sets are both empty. Yet the augmented matrices are reduced and distinct. Equal solution sets for nonhomogeneous systems therefore do not suffice for this uniqueness theorem.'),
  existsUnique_rowEquiv_isReducedEchelon: words('לכל מטריצה A מעל שדה יש בדיוק מטריצה מדורגת קנונית אחת השקולה לה בשורות. מסמנים אותה rref(A).',
    'For every matrix A over a field there is exactly one reduced echelon matrix row equivalent to it. Denote that matrix by rref(A).'),
  eq_of_rowEquiv_of_rowEquiv: words('הקיום התקבל מאלגוריתם גאוס. ליחידות, יהיו R ו־Q תוצאות קנוניות של שני דירוגים של A. מהפיכות הפעולות ומהרכבתן נובע R ∼ A ∼ Q. לכן S₀(R) = S₀(Q), ומשפט היחידות נותן R = Q.',
    'Gaussian elimination proves existence. For uniqueness let R and Q be reduced results from two reductions of A. Reversing and composing row operations gives R ∼ A ∼ Q. Hence S₀(R) = S₀(Q), and the uniqueness theorem gives R = Q.'),
  rref: words('מספר השורות שאינן אפס ומיקומי הצירים בצורה הקנונית נקבעים על ידי A. בדוגמת הקורס המספר הוא 2 ועמודות הציר הן 2 ו־4. כדי לבדוק שקילות שורה של שתי מטריצות מאותו סדר, מדרגים את שתיהן עד לצורה הקנונית. הן שקולות אם ורק אם התוצאות שוות איבר־איבר.',
    'A determines the number of nonzero rows and the pivot positions in its canonical form. In the course example there are two nonzero rows and the pivot columns are 2 and 4. To test two same-sized matrices for row equivalence, reduce each completely. They are row equivalent exactly when the results agree entry by entry.'),
  'restates the items above': words('הדירוג מבטיח קיום. הפתרונות היסודיים חושפים תחילה את מיקומי הצירים ואחר כך את מקדמי העמודות החופשיות. כך קבוצת הפתרונות ההומוגנית קובעת את המטריצה הקנונית, והצורה הקנונית מאפשרת להכריע שקילות שורה.',
    'Elimination gives existence. Basic solutions identify the pivot positions and then the free-column coefficients. The homogeneous solution set thus determines the reduced matrix, and the reduced matrix decides row equivalence.'),
};
export const lesson4Wording = item => entries[lesson4Key(item)];

export const lesson4Matrices = {
  'Les4.A': {A:[[0,0,0,2,-2],[0,2,4,1,5],[0,1,2,1,2]], R:[[0,1,2,0,3],[0,0,0,1,-1],[0,0,0,0,0]]},
  'Les4.E1A': {A:[[1,0,2],[0,1,3]], B:[[1,2,0],[0,0,1]]},
  'Les4.E2A': {A:[[1,2,0,3],[0,0,1,4]], B:[[1,2,0,5],[0,0,1,4]]},
  'Les4.nonhomogeneous_counterexample': {'[A | b]':[[1,0,0],[0,0,1]], '[B | c]':[[0,1,0],[0,0,1]]},
};
lesson4Matrices['Les4.R_homSystem'] = {R:lesson4Matrices['Les4.A'].R};
