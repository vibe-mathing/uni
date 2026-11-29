// The four sections of lecture 4 in course-summary.tex, in reading order.
export const chapters = [
  {title:{"he": "תזכורת משיעור 3", "en": "Review of Lesson 3"}, pages:[
    {id:"aims", title:{"he": "מה נוכיח על הצורה המדורגת הקנונית?", "en": "What will we prove about reduced row echelon form?"}, blocks:[
      ["p", "סיכום מוקלד של השיעור. לאורך כל השיעור $\\F$ הוא שדה, ו-$m, n \\in \\N$. מעתה לא ננמק כל מעבר באקסיומות השדה: נשתמש בחופשיות בכללי החשבון הרגילים, שכולם נובעים מהאקסיומות (שיעור 1 ותרגיל 1).", "Throughout the lecture $\\F$ is a field and $m, n \\in \\N$. We use the ordinary rules of arithmetic proved from the field axioms in Lesson 1 and Exercise Sheet 1."],
      ["p", "בשיעור הזה נוכיח שני משפטים:", "We will prove two statements."],
      ["item", "**קיום:** כל מטריצה שקולת שורה למטריצה מדורגת קנונית.", "**Existence.** Every matrix is row equivalent to a matrix in reduced row echelon form."],
      ["item", "**יחידות:** המטריצה המדורגת הקנונית הזו יחידה.", "**Uniqueness.** Exactly one such reduced matrix is row equivalent to the original matrix."],
    ]},
    {id:"leading-entry", title:{"he": "האיבר המוביל בשורה", "en": "The leading entry of a row"}, blocks:[
      ["item", "**האיבר המוביל** של שורה שאינה שורת אפסים הוא האיבר הראשון משמאל בשורה ששונה מ-$0$. (בשיעור 3 קראנו לו גם \"האיבר הפותח\".)", "The **leading entry** of a nonzero row is its first entry from the left different from $0$. We also called it a pivot in Lesson 3."],
    ]},
    {id:"reduced-form", title:{"he": "ארבעת התנאים לצורה מדורגת קנונית", "en": "The four conditions for reduced row echelon form"}, blocks:[
      ["item", "מטריצה $A \\in \\Mat{m}{n}$ היא **מדורגת קנונית** אם קיים $0 \\leq r \\leq m$ כך ש:", "A matrix $A \\in \\Mat{m}{n}$ is in **reduced row echelon form** if there exists $0 \\leq r \\leq m$ satisfying the following four conditions."],
      ["p", "(1) השורות $1, \\dots, r$ אינן שורות אפסים, והשורות $r + 1, \\dots, m$ הן שורות אפסים;", "(1) Rows $1, \\dots, r$ are nonzero, and rows $r + 1, \\dots, m$ are zero."],
      ["p", "(2) האיבר המוביל של השורה ה-$i$ נמצא בעמודה $j_i$, ו-$j_1 < j_2 < \\dots < j_r$;", "(2) Row $i$ leads in column $j_i$, with $j_1 < j_2 < \\dots < j_r$."],
      ["p", "(3) כל איבר מוביל שווה ל-$1$;", "(3) Each leading entry is $1$."],
      ["p", "(4) בעמודה של איבר מוביל, כל שאר האיברים הם $0$.", "(4) Every other entry in a pivot column is $0$."],
    ]},
    {id:"pivot-columns", title:{"he": "עמודות מובילות ומשתנים חופשיים", "en": "Pivot columns and free variables"}, blocks:[
      ["p", "נסמן $J(A) = \\{j_1, \\dots, j_r\\}$, ונקרא לעמודות האלה **העמודות המובילות** של $A$. במערכת $Ax = b$, המשתנים $x_j$ עם $j \\in J(A)$ **תלויים**, והשאר **חופשיים**.", "Write $J(A) = \\{j_1, \\dots, j_r\\}$ for the **pivot columns** of $A$. In the system $Ax = b$ the variables $x_j$ with $j \\in J(A)$ are **dependent** and all remaining variables are **free**."],
    ]},
    {id:"row-equivalence", title:{"he": "פעולות שורה, שקילות ופתרונות", "en": "Row operations, equivalence and solutions"}, blocks:[
      ["item", "**פעולות שורה אלמנטריות:** (I) $R_i \\leftrightarrow R_k$; (II) $R_i \\to c R_i$ עם $c \\neq 0$; (III) $R_i \\to R_i + c R_k$ עם $k \\neq i$. כל פעולה כזו הפיכה על ידי פעולה מאותו סוג.", "**Elementary row operations.** (I) $R_i \\leftrightarrow R_k$. (II) $R_i \\to c R_i$ with $c \\neq 0$. (III) $R_i \\to R_i + c R_k$ with $k \\neq i$. Each operation has an inverse of the same type."],
      ["item", "$A \\sim B$ (**שקולות שורה**) אם אפשר לעבור מ-$A$ ל-$B$ במספר סופי של פעולות שורה אלמנטריות. זה יחס שקילות.", "Write $A \\sim B$ (**row equivalent**) if we can get from $A$ to $B$ by a finite sequence of elementary row operations. This is an equivalence relation."],
      ["item", "**המשפט משיעור 3:** אם $[A \\mid b] \\sim [A' \\mid b']$, אז למערכות $Ax = b$ ו-$A'x = b'$ יש אותה קבוצת פתרונות.", "**The theorem from Lesson 3.** If $[A \\mid b] \\sim [A' \\mid b']$, then $Ax = b$ and $A'x = b'$ have the same solution set."],
    ]},
    {id:"pivot-formula", title:{"he": "למה · קריאת משוואת שורת ציר", "en": "Lemma · Reading a pivot row"}, ref:"4.1", blocks:[
      ["p", " **(משיעור 3)** אם $A$ מדורגת קנונית עם $J = J(A)$, אז לכל $s \\in \\F^n$ ולכל $1 \\leq i \\leq r$:", "Suppose $A$ is reduced with $J = J(A)$. Then for every $s \\in \\F^n$ and every $1 \\leq i \\leq r$,"],
      ["(As)_i = s_{j_i} + \\sum_{l \\notin J} a_{il} \\, s_l,"],
      ["p", "ולכל $r < i \\leq m$: $(As)_i = 0$.", "and for each $r < i \\leq m$ we have $(As)_i = 0$."],
      ["p", "כמו כן, בשורה ה-$i$ (עבור $i \\leq r$) מתקיים $a_{il} = 0$ לכל $l < j_i$, כי $a_{i j_i}$ הוא האיבר הראשון בשורה ששונה מ-$0$.", "Also, in row $i$ (for $i \\leq r$) we have $a_{il} = 0$ whenever $l < j_i$, since $a_{i j_i}$ is the first entry in that row different from $0$."],
    ]},
  ]},
  {title:{"he": "משפט הקיום", "en": "The existence theorem"}, pages:[
    {id:"existence", title:{"he": "משפט · קיום צורה מדורגת קנונית", "en": "Theorem · Existence of reduced row echelon form"}, ref:"4.2", blocks:[
      ["p", "**(קיום)** כל מטריצה $A \\in \\Mat{m}{n}$ שקולת שורה למטריצה מדורגת קנונית.", "**Existence.** Every $A \\in \\Mat{m}{n}$ is row equivalent to a matrix in reduced row echelon form."],
      ["p", "את המשפט נוכיח בעזרת אלגוריתם, שמקבל את $A$ ומחזיר מטריצה מדורגת קנונית השקולה שורה ל-$A$.", "To prove this, we give an algorithm that takes $A$ and returns a reduced matrix row equivalent to $A$."],
    ]},
    {id:"algorithm", title:{"he": "אלגוריתם גאוס · הקלט והפלט", "en": "Gaussian elimination · Input and output"}, blocks:[
      ["p", "**קלט:** מטריצה $A \\in \\Mat{m}{n}$.   **פלט:** מטריצה מדורגת קנונית השקולה שורה ל-$A$.", "**Input.** A matrix $A \\in \\Mat{m}{n}$. **Output.** A matrix in reduced row echelon form that is row equivalent to $A$."],
      ["p", "לאורך האלגוריתם נשמור מספר $r$: מספר האיברים המובילים שכבר מצאנו. בהתחלה $r = 0$. עוברים על העמודות משמאל לימין, $j = 1, 2, \\dots, n$, ובכל עמודה $j$ מבצעים את השלבים הבאים. בכל שלב, $a_{kl}$ הם האיברים של המטריצה **הנוכחית**.", "Keep a counter $r$ for the number of pivots already found, initially $r = 0$. Visit the columns from left to right, $j = 1, 2, \\dots, n$. For each column $j$ perform the following steps. At every step $a_{kl}$ refers to the entries of the **current** matrix."],
    ]},
    {id:"algorithm-steps", title:{"he": "חיפוש, החלפה, נרמול, איפוס ועדכון", "en": "Search, swap, normalize, clear and update"}, blocks:[
      ["p", "(1) **חיפוש.** מחפשים שורה $i$ עם $r < i \\leq m$ ו-$a_{ij} \\neq 0$. אם אין שורה כזו, עוברים לעמודה הבאה.", "(1) **Search.** Find a row $i$ with $r < i \\leq m$ and $a_{ij} \\neq 0$. If none exists, move to the next column."],
      ["p", "(2) **החלפה.** אם $i \\neq r + 1$, מבצעים $R_i \\leftrightarrow R_{r+1}$. עכשיו $a_{r+1, j} \\neq 0$.", "(2) **Swap.** If $i \\neq r + 1$, perform $R_i \\leftrightarrow R_{r+1}$. Now $a_{r+1, j} \\neq 0$."],
      ["p", "(3) **נרמול.** מבצעים $R_{r+1} \\to (a_{r+1, j})^{-1} R_{r+1}$. עכשיו $a_{r+1, j} = 1$.", "(3) **Normalize.** Perform $R_{r+1} \\to (a_{r+1, j})^{-1} R_{r+1}$. Now $a_{r+1, j} = 1$."],
      ["p", "(4) **איפוס.** לכל $k \\neq r + 1$, מבצעים $R_k \\to R_k - a_{kj} R_{r+1}$. עכשיו $a_{kj} = 0$ לכל $k \\neq r + 1$.", "(4) **Clear.** For each $k \\neq r + 1$ perform $R_k \\to R_k - a_{kj} R_{r+1}$. Afterwards $a_{kj} = 0$ for every $k \\neq r + 1$."],
      ["p", "(5) **עדכון.** מגדילים את $r$ ב-$1$: מצאנו איבר מוביל חדש, בשורה $r$ ובעמודה $j$.", "(5) **Update.** Increase $r$ by $1$. The new pivot is in row $r$ and column $j$."],
      ["p", "אחרי הטיפול בעמודה $n$, עוצרים.", "Stop after processing column $n$."],
    ]},
    {id:"legality", title:{"he": "מדוע הפעולות מותרות ומדוע התהליך מסתיים?", "en": "Why are the operations valid and finite?"}, blocks:[
      ["item", "כל הפעולות אלמנטריות: בשלב (2) מסוג (I); בשלב (3) מסוג (II), כי $(a_{r+1,j})^{-1} \\neq 0$; ובשלב (4) מסוג (III), כי $k \\neq r + 1$.", "All operations are elementary. Step (2) uses type I. Step (3) uses type II because $(a_{r+1,j})^{-1} \\neq 0$. Step (4) uses type III because $k \\neq r + 1$."],
      ["item", "בשלב (3) השתמשנו בכך שלאיבר ששונה מ-$0$ יש הפכי. כאן חשוב ש-$\\F$ הוא **שדה**.", "Step (3) uses the existence of an inverse for every entry different from $0$. This is where the assumption that $\\F$ is a **field** matters."],
      ["item", "בכל עמודה מבצעים לכל היותר $m + 1$ פעולות, ולכן האלגוריתם מסתיים.", "Each column requires at most $m + 1$ elementary operations, so the algorithm terminates."],
    ]},
    {id:"worked-input", title:{"he": "דוגמה · מטריצה בעלת חמש עמודות", "en": "Example · A matrix with five columns"}, blocks:[
      ["p", "נדרג מעל $\\R$ את המטריצה", "Over $\\R$, reduce the following matrix."],
      ["A = \\begin{bmatrix} 0 & 0 & 0 & 2 & -2 \\\\ 0 & 2 & 4 & 1 & 5 \\\\ 0 & 1 & 2 & 1 & 2 \\end{bmatrix}."],
      ["p", "**עמודה $1$ ($r = 0$).** כל האיברים בעמודה הם $0$, ולכן עוברים לעמודה הבאה.", "**Column $1$ ($r = 0$).** Every entry is $0$. Move on to the next column."],
    ]},
    {id:"worked-first-pivot", title:{"he": "הציר הראשון · עמודה 2", "en": "First pivot · Column 2"}, blocks:[
      ["p", "**עמודה $2$ ($r = 0$).** השורה הראשונה עם איבר ששונה מ-$0$ היא שורה $2$. מחליפים אותה עם שורה $1$, מנרמלים, ומאפסים את שורה $3$:", "**Column $2$ ($r = 0$).** The first entry different from $0$ is in row $2$. Swap it into row $1$, normalize and clear row $3$."],
      ["\\op{R_1 \\leftrightarrow R_2} \\begin{bmatrix} 0 & 2 & 4 & 1 & 5 \\\\ 0 & 0 & 0 & 2 & -2 \\\\ 0 & 1 & 2 & 1 & 2 \\end{bmatrix} \\op{R_1 \\to \\frac{1}{2} R_1} \\begin{bmatrix} 0 & 1 & 2 & \\frac{1}{2} & \\frac{5}{2} \\\\ 0 & 0 & 0 & 2 & -2 \\\\ 0 & 1 & 2 & 1 & 2 \\end{bmatrix} \\op{R_3 \\to R_3 - R_1} \\begin{bmatrix} 0 & 1 & 2 & \\frac{1}{2} & \\frac{5}{2} \\\\ 0 & 0 & 0 & 2 & -2 \\\\ 0 & 0 & 0 & \\frac{1}{2} & -\\frac{1}{2} \\end{bmatrix}"],
      ["p", "עכשיו $r = 1$.", "Now $r = 1$."],
    ]},
    {id:"worked-second-pivot", title:{"he": "הציר השני · עמודה 4", "en": "Second pivot · Column 4"}, blocks:[
      ["p", "**עמודה $3$ ($r = 1$).** בשורות $2$ ו-$3$ יש בעמודה הזו $0$, ולכן עוברים לעמודה הבאה.", "**Column $3$ ($r = 1$).** In rows $2$ and $3$ the entries in this column are $0$. Move on."],
      ["p", "**עמודה $4$ ($r = 1$).** בשורה $2$ יש $2 \\neq 0$, ולכן אין צורך בהחלפה. מנרמלים, ומאפסים את שורות $1$ ו-$3$:", "**Column $4$ ($r = 1$).** Row $2$ has $2 \\neq 0$ so no swap is needed. Normalize and clear rows $1$ and $3$."],
      ["\\op{R_2 \\to \\frac{1}{2} R_2} \\begin{bmatrix} 0 & 1 & 2 & \\frac{1}{2} & \\frac{5}{2} \\\\ 0 & 0 & 0 & 1 & -1 \\\\ 0 & 0 & 0 & \\frac{1}{2} & -\\frac{1}{2} \\end{bmatrix} \\xrightarrow[\\;R_3 \\to R_3 - \\frac{1}{2} R_2\\;]{\\;R_1 \\to R_1 - \\frac{1}{2} R_2\\;} \\begin{bmatrix} 0 & 1 & 2 & 0 & 3 \\\\ 0 & 0 & 0 & 1 & -1 \\\\ 0 & 0 & 0 & 0 & 0 \\end{bmatrix}"],
      ["p", "עכשיו $r = 2$.", "Now $r = 2$."],
    ]},
    {id:"worked-result", title:{"he": "קריאת עמודות הציר מהתוצאה", "en": "Reading off the pivot columns"}, blocks:[
      ["p", "**עמודה $5$ ($r = 2$).** בשורה $3$ יש $0$. האלגוריתם מסתיים.", "**Column $5$ ($r = 2$).** Row $3$ contains $0$. The algorithm terminates."],
      ["p", "קיבלנו מטריצה מדורגת קנונית, עם $r = 2$ ועמודות מובילות $J = \\{2, 4\\}$. בדוגמה רואים את כל מה שיכול לקרות: עמודת אפסים בהתחלה, החלפת שורות, נרמול באיבר ששונה מ-$1$, עמודה שמדלגים עליה, ושורת אפסים בסוף.", "This is reduced row echelon form with $r = 2$ and pivot columns $J = \\{2, 4\\}$. The example shows an initial zero column, a swap, normalization of an entry different from $1$, a skipped column and a final zero row."],
    ]},
    {id:"proof-legend", title:{"he": "הוכחת הקיום · מה מסומן בתרשימים?", "en": "Existence proof · Reading the diagrams"}, blocks:[
      ["p", "נעקוב אחרי האלגוריתם על מטריצה **כללית**, ונצייר בכל שלב איך היא נראית. נסמן:", "We must prove that the algorithm ends in a reduced matrix row equivalent to its input. Follow a **general** matrix through the algorithm. The diagrams use the following symbols."],
      ["item", "$\\ast$ — ערך לא ידוע ב-$\\F$ (ייתכן גם $0$);", "$\\ast$ denotes any value in $\\F$, possibly $0$."],
      ["item", "$\\sq$ — ערך לא ידוע ב-$\\F$ **ששונה מ-$0$**;", "$\\sq$ denotes a value in $\\F$ **different from $0$**."],
      ["item", "רקע כחול — בלוק של אפסים; באדום או בכחול — איברים שהשתנו באותו שלב;", "Blue shading marks a block of zeros. Red or blue entries mark changes at the current step."],
      ["item", "מסגרת מקווקוות — החלק של המטריצה שבו האלגוריתם ממשיך לחפש.", "A dashed outline marks the part of the matrix still to be searched."],
    ]},
    {id:"initial-shape", title:{"he": "מטריצת ההתחלה ומקרה האפס", "en": "The initial matrix and the zero case"}, blocks:[
      ["p", "**ההתחלה.** מטריצה כללית, שעליה אנחנו לא יודעים דבר:", "**Initial state.** Start with an arbitrary matrix."],
      {"diagram": {"rows": ["∗∗⋯∗", "∗∗⋯∗", "⋮⋮ ⋮", "∗∗⋯∗"], "zero": [], "search": [], "columns": {}, "rowLabels": {}, "marks": []}},
      ["p", "אם $A$ היא מטריצת האפס, בשלב (1) לא נמצאת שורה באף עמודה, והאלגוריתם לא משנה דבר. מטריצת האפס כבר מדורגת קנונית (עם $r = 0$), ולכן סיימנו. אחרת:", "If $A$ is the zero matrix, no search finds a pivot and the matrix stays unchanged. It is already reduced with $r = 0$. Now consider a nonzero matrix."],
    ]},
    {id:"zero-prefix", title:{"he": "חיפוש העמודה הראשונה שאינה אפס", "en": "Finding the first nonzero column"}, blocks:[
      ["p", "**חיפוש.** האלגוריתם עובר על העמודות משמאל לימין, ומדלג על עמודות שכולן אפסים. נסמן ב-$j_1$ את העמודה הראשונה **שאינה** עמודת אפסים. אז העמודות $1, \\dots, j_1 - 1$ יוצרות בלוק של אפסים:", "**Search.** Scan the columns from left to right, skipping columns that consist entirely of zeros. Let $j_1$ be the first nonzero column. Columns $1, \\dots, j_1 - 1$ form an initial block of zeros."],
      {"diagram": {"rows": ["0⋯0∗∗⋯∗", "0⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯0∗∗⋯∗"], "zero": [[1, 1, 4, 3]], "search": [], "columns": {"4": "j₁"}, "rowLabels": {}, "marks": []}},
    ]},
    {id:"candidate", title:{"he": "בחירת איבר שונה מאפס", "en": "Selecting a nonzero entry"}, blocks:[
      ["p", "בעמודה $j_1$ לא כל האיברים הם $0$. יהי $i$ מספר של שורה שבה האיבר בעמודה $j_1$ שונה מ-$0$. נחליף את הכוכבית שלו בריבוע:", "Column $j_1$ contains an entry different from $0$. Choose a row $i$ whose entry in column $j_1$ differs from $0$. The square marks this entry."],
      {"diagram": {"rows": ["0⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯0■∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯0∗∗⋯∗"], "zero": [[1, 1, 5, 3]], "search": [], "columns": {"4": "j₁"}, "rowLabels": {"3": "← i"}, "marks": []}},
    ]},
    {id:"first-swap", title:{"he": "העלאת האיבר לשורה הראשונה", "en": "Moving the first pivot into place"}, blocks:[
      ["p", "**החלפה.** $R_1 \\leftrightarrow R_i$ (אם $i \\neq 1$). השורות רק מחליפות מקומות, ולכן בלוק האפסים נשאר:", "**Swap.** Perform $R_1 \\leftrightarrow R_i$ if $i \\neq 1$. Swapping rows preserves the initial zero block."],
      {"diagram": {"rows": ["0⋯0■∗⋯∗", "0⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯0∗∗⋯∗"], "zero": [[1, 1, 4, 3]], "search": [], "columns": {"4": "j₁"}, "rowLabels": {"1": "← 1"}, "marks": []}},
    ]},
    {id:"first-scale", title:{"he": "נרמול האיבר המוביל", "en": "Normalizing the leading entry"}, blocks:[
      ["p", "**נרמול.** $R_1 \\to \\sq^{-1} R_1$. זה אפשרי כי $\\sq \\neq 0$. האפסים בשורה $1$ נשארים אפסים, וה-$\\sq$ הופך ל-$1$:", "**Normalize.** Perform $R_1 \\to \\sq^{-1} R_1$. This is possible because $\\sq \\neq 0$. The zeros in row $1$ stay zero, and $\\sq$ becomes $1$."],
      {"diagram": {"rows": ["0⋯01∗⋯∗", "0⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯0∗∗⋯∗"], "zero": [[1, 1, 4, 3]], "search": [], "columns": {"4": "j₁"}, "rowLabels": {}, "marks": [[1, 4, "accent"]]}},
    ]},
    {id:"first-clear", title:{"he": "איפוס יתר העמודה", "en": "Clearing the rest of the column"}, blocks:[
      ["p", "**איפוס.** לכל $k \\geq 2$, $R_k \\to R_k - a_{k j_1} R_1$. בשורה $1$ יש אפסים בעמודות $1, \\dots, j_1 - 1$, ולכן העמודות האלה לא משתנות. בעמודה $j_1$ מתקבל $a_{k j_1} - a_{k j_1} \\cdot 1 = 0$:", "**Clear.** For each $k \\geq 2$ perform $R_k \\to R_k - a_{k j_1} R_1$. Row $1$ has zeros in columns $1, \\dots, j_1 - 1$, so those columns stay unchanged. In column $j_1$ the calculation gives $a_{k j_1} - a_{k j_1} \\cdot 1 = 0$."],
      {"diagram": {"rows": ["0⋯01∗⋯∗", "0⋯00∗⋯∗", "⋮ ⋮⋮⋮ ⋮", "0⋯00∗⋯∗"], "zero": [[1, 1, 4, 3], [2, 4, 4, 4]], "search": [[2, 5, 4, 7]], "columns": {"4": "j₁"}, "rowLabels": {}, "marks": [[2, 4, "blue"], [3, 4, "blue"], [4, 4, "blue"]]}},
      ["p", "עכשיו $r = 1$. מכאן והלאה האלגוריתם מחפש רק בשורות $2, \\dots, m$ ובעמודות שאחרי $j_1$, כלומר בבלוק שבמסגרת.", "Now $r = 1$. The remaining search is in rows $2, \\dots, m$ and columns strictly after $j_1$, inside the dashed block."],
    ]},
    {id:"second-search", title:{"he": "בחירת האיבר המוביל השני", "en": "Finding the second leading entry"}, blocks:[
      ["p", "אם הבלוק שבמסגרת כולו אפסים (או שאין בו שורות, כלומר $m = 1$), האלגוריתם מסתיים, והמטריצה כבר מדורגת קנונית. אחרת, בדיוק כמו קודם: האלגוריתם מדלג על העמודות שבהן כל האיברים בשורות $2, \\dots, m$ הם אפסים. תהי $j_2 > j_1$ העמודה הראשונה שבה יש איבר ששונה מ-$0$ באחת השורות $2, \\dots, m$, נניח בשורה $i \\geq 2$. בשורות $2, \\dots, m$ נוצר בלוק אפסים חדש, בעמודות $j_1 + 1, \\dots, j_2 - 1$:", "If the block is zero or contains no rows (that is, $m = 1$), the algorithm stops with a reduced matrix. Otherwise skip columns that vanish in rows $2, \\dots, m$. Let $j_2 > j_1$ be the first column containing an entry different from $0$ in rows $2, \\dots, m$, say in row $i \\geq 2$. Rows $2, \\dots, m$ now have a new zero block in columns $j_1 + 1, \\dots, j_2 - 1$."],
      {"diagram": {"rows": ["0⋯01∗⋯∗∗∗⋯∗", "0⋯000⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯0■∗⋯∗", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯0∗∗⋯∗"], "zero": [[1, 1, 6, 3], [2, 4, 6, 7]], "search": [], "columns": {"4": "j₁", "8": "j₂"}, "rowLabels": {"4": "← i"}, "marks": []}},
    ]},
    {id:"second-scale", title:{"he": "החלפה ונרמול בין השורות הפנויות", "en": "Swapping and normalizing among the remaining rows"}, blocks:[
      ["p", "**החלפה ונרמול.** $R_2 \\leftrightarrow R_i$, ואחר כך $R_2 \\to \\sq^{-1} R_2$. שורה $1$ לא משתנה, השורות $2, \\dots, m$ רק מחליפות מקומות, ובשורה $2$ האפסים נשארים אפסים:", "**Swap and normalize.** Perform $R_2 \\leftrightarrow R_i$ followed by $R_2 \\to \\sq^{-1} R_2$. Row $1$ stays fixed, the swaps involve only rows $2, \\dots, m$ and the zeros in row $2$ stay zero."],
      {"diagram": {"rows": ["0⋯01∗⋯∗∗∗⋯∗", "0⋯000⋯01∗⋯∗", "0⋯000⋯0∗∗⋯∗", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯0∗∗⋯∗"], "zero": [[1, 1, 5, 3], [2, 4, 5, 7]], "search": [], "columns": {"4": "j₁", "8": "j₂"}, "rowLabels": {"2": "← 2"}, "marks": [[2, 8, "accent"]]}},
    ]},
    {id:"second-clear", title:{"he": "איפוס מעל הציר החדש ומתחתיו", "en": "Clearing above and below the new pivot"}, blocks:[
      ["p", "**איפוס.** $R_k \\to R_k - a_{k j_2} R_2$ לכל $k \\neq 2$, **כולל שורה $1$**. בשורה $2$ יש אפסים בעמודות $1, \\dots, j_2 - 1$, ולכן העמודות האלה לא משתנות באף שורה. בפרט העמודה $j_1$ והאיבר המוביל של שורה $1$ נשארים כמו שהם:", "**Clear.** Perform $R_k \\to R_k - a_{k j_2} R_2$ for every $k \\neq 2$, **including row $1$**. Row $2$ is zero in columns $1, \\dots, j_2 - 1$. Those columns therefore remain unchanged throughout the matrix, preserving column $j_1$ and the pivot in row $1$."],
      {"diagram": {"rows": ["0⋯01∗⋯∗0∗⋯∗", "0⋯000⋯01∗⋯∗", "0⋯000⋯00∗⋯∗", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯00∗⋯∗"], "zero": [[1, 1, 5, 3], [2, 4, 5, 7], [3, 8, 5, 8]], "search": [[3, 9, 5, 11]], "columns": {"4": "j₁", "8": "j₂"}, "rowLabels": {}, "marks": [[1, 8, "blue"], [3, 8, "blue"], [4, 8, "blue"], [5, 8, "blue"]]}},
      ["p", "עכשיו $r = 2$, והאלגוריתם ממשיך לחפש בבלוק שבמסגרת.", "Now $r = 2$. Continue the search in the outlined block."],
    ]},
    {id:"invariant", title:{"he": "הטענה שנשמרת אחרי כל שלב", "en": "The property preserved after each stage"}, blocks:[
      ["p", "אחרי $k$ שלבים מצאנו איברים מובילים בעמודות $j_1 < j_2 < \\dots < j_k$, והמטריצה היא מהצורה:", "After $k$ stages the pivots occupy columns $j_1 < j_2 < \\dots < j_k$. The matrix has the following property."],
      ["item", "$(\\star)$ לכל $1 \\leq t \\leq k$: בשורה $t$ יש אפסים בעמודות $1, \\dots, j_t - 1$ ו-$1$ בעמודה $j_t$, ובעמודה $j_t$ יש $0$ בכל השורות האחרות. בשורות $k + 1, \\dots, m$ יש אפסים בעמודות $1, \\dots, j_k$.", "$(\\star)$ For each $1 \\leq t \\leq k$, row $t$ is zero in columns $1, \\dots, j_t - 1$ and has a $1$ in column $j_t$. In column $j_t$ all other rows have $0$. Rows $k + 1, \\dots, m$ are zero in columns $1, \\dots, j_k$."],
    ]},
    {id:"induction", title:{"he": "הוכחת הצעד הכללי", "en": "Proving the induction step"}, blocks:[
      ["p", "השלב ה-$(k + 1)$ זהה לשלב השני, עם שורה $k + 1$ במקום שורה $2$:", "Stage $(k + 1)$ follows the second stage, using row $k + 1$ in place of row $2$."],
      ["item", "מחפשים, בשורות $k + 1, \\dots, m$, את העמודה הראשונה $j_{k+1} > j_k$ שיש בה $\\sq$;", "In rows $k + 1, \\dots, m$ find the first column $j_{k+1} > j_k$ containing $\\sq$."],
      ["item", "מחליפים שורות **רק** בין השורות $k + 1, \\dots, m$, ולכן השורות $1, \\dots, k$ לא זזות;", "Swap only among rows $k + 1, \\dots, m$, keeping rows $1, \\dots, k$ fixed."],
      ["item", "מנרמלים את שורה $k + 1$, ומאפסים את עמודה $j_{k+1}$ בכל שאר השורות. בשורה $k + 1$ יש אפסים בעמודות $1, \\dots, j_{k+1} - 1$, ולכן העמודות האלה לא משתנות באף שורה, ובפרט העמודות $j_1, \\dots, j_k$ נשארות כמו שהן.", "Normalize row $k + 1$ and clear column $j_{k+1}$ in every other row. Since row $k + 1$ is zero in columns $1, \\dots, j_{k+1} - 1$, all of these columns stay unchanged, including the earlier pivot columns $j_1, \\dots, j_k$."],
      ["p", "מכאן שאחרי השלב המטריצה שוב מהצורה $(\\star)$, עם $k + 1$ איברים מובילים.", "This proves that the matrix again has property $(\\star)$, now with $k + 1$ pivots."],
    ]},
    {id:"terminal-shape", title:{"he": "מצב המטריצה בסוף האלגוריתם", "en": "The matrix when the algorithm stops"}, blocks:[
      ["p", "כל שלב מוסיף איבר מוביל בשורה חדשה ובעמודה שמימין לקודמת, ולכן יש לכל היותר $\\min(m, n)$ שלבים. האלגוריתם עוצר אחרי שלב $r$, כאשר אין יותר $\\sq$ בשורות $r + 1, \\dots, m$ בעמודות שאחרי $j_r$ (או כשאין שורות כאלה). לכן השורות $r + 1, \\dots, m$ הן שורות אפסים: בעמודות $1, \\dots, j_r$ לפי $(\\star)$, ובשאר העמודות כי לא נמצא בהן $\\sq$. המטריצה שמתקבלת היא:", "Each stage adds a pivot in a new row and a strictly later column, so there are at most $\\min(m, n)$ pivot stages. After stage $r$ there is no $\\sq$ in rows $r + 1, \\dots, m$ beyond column $j_r$, or no such rows remain. Rows $r + 1, \\dots, m$ are therefore zero. Columns $1, \\dots, j_r$ vanish there by $(\\star)$, and the remaining columns vanish there because no $\\sq$ was found. The resulting matrix has the following form."],
      {"diagram": {"rows": ["0⋯01∗⋯∗0∗⋯∗0∗⋯∗", "0⋯000⋯01∗⋯∗0∗⋯∗", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯000⋯01∗⋯∗", "0⋯000⋯000⋯000⋯0", "⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮⋮⋮ ⋮", "0⋯000⋯000⋯000⋯0"], "zero": [[1, 1, 7, 3], [2, 4, 7, 7], [4, 8, 7, 11], [5, 12, 7, 15]], "search": [], "columns": {"4": "j₁", "8": "j₂", "12": "jᵣ"}, "rowLabels": {"1": "← 1", "4": "← r", "7": "← m"}, "marks": []}},
    ]},
    {id:"existence-conclusion", title:{"he": "סיום הוכחת הקיום", "en": "Completing the existence proof"}, blocks:[
      ["item", "השורות $1, \\dots, r$ אינן שורות אפסים, השורות $r + 1, \\dots, m$ הן שורות אפסים, והאיבר המוביל של שורה $t$ נמצא בעמודה $j_t$, עם $j_1 < \\dots < j_r$. לכן המטריצה מדורגת.", "Rows $1, \\dots, r$ are nonzero, rows $r + 1, \\dots, m$ are zero, and row $t$ leads in column $j_t$ with $j_1 < \\dots < j_r$. Hence the matrix is in echelon form."],
      ["item", "כל איבר מוביל הוא $1$, ובעמודה שלו כל שאר האיברים הם $0$. לכן המטריצה מדורגת קנונית.", "Each pivot is $1$ and every other entry in its column is $0$. Thus the matrix is reduced."],
      ["p", "כל הפעולות שביצענו הן פעולות שורה אלמנטריות, ולכן המטריצה שקיבלנו שקולת שורה ל-$A$. ∎", "All operations were elementary, so the output is row equivalent to $A$. ∎"],
    ]},
  ]},
  {title:{"he": "משפט היחידות", "en": "The uniqueness theorem"}, pages:[
    {id:"choices", title:{"he": "האם בחירת הציר משנה את התוצאה?", "en": "Can the choice of pivot change the answer?"}, blocks:[
      ["p", "באלגוריתם יש בחירות (למשל, איזו שורה להעלות כשיש כמה שורות עם $\\sq$), ובחישוב ביד מותר להשתמש בכל פעולות השורה שרוצים. האם תמיד מגיעים לאותה מטריצה מדורגת קנונית? נראה שכן.", "The algorithm allows choices, such as which row to bring up when several contain $\\sq$. Hand calculations may use any elementary operations. Must all paths that reach reduced form give the same matrix?"],
    ]},
    {id:"homogeneous", title:{"he": "הגדרה · מערכת הומוגנית ומרחב הפתרונות שלה", "en": "Definition · A homogeneous system and its solution space"}, ref:"4.3", blocks:[
      ["p", "מערכת משוואות מהצורה $Ax = 0$, כלומר מערכת שכל התוצאות שלה הן $0$, נקראת **מערכת הומוגנית**. קבוצת הפתרונות שלה,", "A system $Ax = 0$, in which every right-hand side is $0$, is a **homogeneous system**. Its solution set"],
      ["S_0(A) := \\{\\, x \\in \\F^n \\;:\\; Ax = 0 \\,\\},"],
      ["p", "נקראת **מרחב הפתרונות של המערכת ההומוגנית**, או בקיצור המרחב ההומוגני של $A$.", "is the **homogeneous solution space** of $A$."],
      ["item", "$S_0(A)$ אף פעם אינה ריקה: $A \\cdot 0 = 0$, ולכן וקטור האפס $\\cv{0 \\\\ \\vdots \\\\ 0}$ הוא תמיד פתרון.", "$S_0(A)$ is always nonempty. Indeed $A \\cdot 0 = 0$, so the zero vector $\\cv{0 \\\\ \\vdots \\\\ 0}$ is a solution."],
      ["item", "$S_0(A)$ תלויה רק במטריצה $A$. (בהמשך הקורס נבין למה קוראים לה \"מרחב\".)", "$S_0(A)$ depends only on $A$. The word “space” will be explained later in the course."],
    ]},
    {id:"homogeneous-example", title:{"he": "דוגמה · כל הפתרונות בשלושה פרמטרים", "en": "Example · All solutions in three parameters"}, blocks:[
      ["p", "למשל, עבור המטריצה המדורגת הקנונית מהדוגמה בסעיף 2, המערכת ההומוגנית היא $x_2 + 2x_3 + 3x_5 = 0$, $x_4 - x_5 = 0$. המשתנים $x_1, x_3, x_5$ חופשיים, ולכן", "For the reduced matrix in our elimination example the homogeneous equations are $x_2 + 2x_3 + 3x_5 = 0$ and $x_4 - x_5 = 0$. The variables $x_1, x_3, x_5$ are free, giving"],
      ["S_0 = \\left\\{ \\begin{bmatrix} t \\\\ -2u - 3w \\\\ u \\\\ w \\\\ w \\end{bmatrix} \\;:\\; t, u, w \\in \\R \\right\\}."],
    ]},
    {id:"homogeneous-invariance", title:{"he": "טענה · שקילות שורה משמרת את המרחב ההומוגני", "en": "Claim · Row equivalence preserves homogeneous solutions"}, ref:"4.4", blocks:[
      ["p", "אם $A \\sim B$, אז $S_0(A) = S_0(B)$.", "If $A \\sim B$, then $S_0(A) = S_0(B)$."],
    ]},
    {id:"invariance-proof", title:{"he": "הוכחה בעזרת עמודת אפסים", "en": "Proof using a zero column"}, blocks:[
      ["p", "נבצע את אותן פעולות שורה, שמעבירות את $A$ ל-$B$, על המטריצה המורחבת $[A \\mid 0]$. בעמודה האחרונה יש רק אפסים, והיא נשארת כזו אחרי כל פעולה: החלפה מחליפה בין אפסים, $c \\cdot 0 = 0$, ו-$0 + c \\cdot 0 = 0$. ב-$n$ העמודות הראשונות הפעולות פועלות בדיוק כמו על $A$. לכן $[A \\mid 0] \\sim [B \\mid 0]$, ולפי המשפט משיעור 3, $S_0(A) = S_0(B)$. ∎", "Apply the elementary operations taking $A$ to $B$ to the augmented matrix $[A \\mid 0]$. Its last column stays zero throughout: swaps exchange zeros, $c \\cdot 0 = 0$, and $0 + c \\cdot 0 = 0$. In the first $n$ columns these are exactly the operations on $A$. Thus $[A \\mid 0] \\sim [B \\mid 0]$, and the theorem from Lesson 3 gives $S_0(A) = S_0(B)$. ∎"],
    ]},
    {id:"uniqueness", title:{"he": "משפט · המרחב ההומוגני קובע את המטריצה הקנונית", "en": "Theorem · Homogeneous solutions determine a reduced matrix"}, ref:"4.5", blocks:[
      ["p", "**(יחידות)** יהיו $A, B \\in \\Mat{m}{n}$ מטריצות מדורגות קנונית. אם $S_0(A) = S_0(B)$, אז $A = B$.", "**Uniqueness.** Suppose $A, B \\in \\Mat{m}{n}$ are both in reduced row echelon form. If $S_0(A) = S_0(B)$, then $A = B$."],
      ["p", "כלומר, מטריצה מדורגת קנונית נקבעת לגמרי על ידי המרחב ההומוגני שלה. לפני ההוכחה נראה בשתי דוגמאות איך, משתי מטריצות מדורגות קנונית שונות, מחלצים פתרון של אחת המערכות ההומוגניות שאינו פתרון של השנייה.", "Thus a reduced matrix of a given size is determined by its homogeneous solution space. First consider two examples of finding a solution of one of two distinct reduced systems that does not solve the other."],
    ]},
    {id:"different-pivots", title:{"he": "דוגמה ראשונה · עמודות מובילות שונות", "en": "First example · Different pivot columns"}, blocks:[
      ["p", "נתבונן במטריצות המדורגות הקנוניות מעל $\\R$", "Consider these reduced matrices over $\\R$."],
      ["A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 3 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\qquad J(A) = \\{1, 2\\}, \\quad J(B) = \\{1, 3\\}."],
      ["p", "העמודה $2$ מובילה ב-$A$, אבל ב-$B$ המשתנה $x_2$ חופשי.", "Column $2$ is a pivot in $A$, whereas in $B$ the variable $x_2$ is free."],
    ]},
    {id:"first-witness", title:{"he": "בניית פתרון של המערכת השנייה", "en": "Constructing a solution of the second system"}, blocks:[
      ["item", "**פתרון של $B$:** המערכת $Bx = 0$ היא $x_1 + 2x_2 = 0$, $x_3 = 0$. נבחר למשתנה החופשי $x_2 = 1$, ונקבל $x_1 = -2$ ו-$x_3 = 0$:", "**A solution for $B$.** The system $Bx = 0$ reads $x_1 + 2x_2 = 0$ and $x_3 = 0$. Set the free variable $x_2 = 1$, giving $x_1 = -2$ and $x_3 = 0$."],
      ["v = \\begin{bmatrix} -2 \\\\ 1 \\\\ 0 \\end{bmatrix}, \\qquad B v = \\begin{bmatrix} -2 + 2 + 0 \\\\ 0 + 0 + 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}."],
    ]},
    {id:"first-witness-check", title:{"he": "בדיקת אותו וקטור במערכת הראשונה", "en": "Testing the same vector in the first system"}, blocks:[
      ["item", "**$v$ אינו פתרון של $A$:** השורה השנייה של $A$ היא המשוואה $x_2 + 3x_3 = 0$. ב-$A$ המשתנה $x_2$ **תלוי**, והוא נקבע על ידי המשתנה $x_3$ שאחריו. ב-$v$ מתקיים $x_3 = 0$, ולכן הפתרון היה צריך לקיים $x_2 = 0$, אבל $v_2 = 1$. ואכן,", "**Why $v$ does not solve the system for $A$.** The second row of $A$ requires $x_2 + 3x_3 = 0$. In $A$ the variable $x_2$ is dependent and determined by the later variable $x_3$. Since $v$ has $x_3 = 0$, a solution would require $x_2 = 0$, yet $v_2 = 1$. Direct calculation gives"],
      ["A v = \\begin{bmatrix} -2 + 0 + 0 \\\\ 0 + 1 + 0 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 1 \\end{bmatrix} \\neq \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}."],
      ["p", "**העיקרון:** בעמודה $j$ שהיא מובילה באחת המטריצות וחופשית בשנייה, נבחר במטריצה שבה היא חופשית את $x_j = 1$, ואת $0$ בכל שאר המשתנים החופשיים. בפתרון שמתקבל, כל הרכיבים שאחרי $j$ הם $0$. במטריצה השנייה $x_j$ תלוי רק במשתנים שאחריו, ולכן שם הוא חייב להיות $0$.", "If column $j$ is a pivot in one matrix and free in the other, set $x_j = 1$ in the latter and every other free coordinate to $0$. Every coordinate after $j$ then equals $0$. In the former matrix $x_j$ depends only on later coordinates, so would have to be $0$."],
    ]},
    {id:"same-pivots", title:{"he": "דוגמה שנייה · אותן עמודות מובילות", "en": "Second example · The same pivot columns"}, blocks:[
      ["p", "נתבונן במטריצות המדורגות הקנוניות מעל $\\R$", "Consider these reduced matrices over $\\R$."],
      ["A = \\begin{bmatrix} 1 & 2 & 0 & \\nw{3} \\\\ 0 & 0 & 1 & 4 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 1 & 2 & 0 & \\nw{5} \\\\ 0 & 0 & 1 & 4 \\end{bmatrix}, \\qquad J(A) = J(B) = \\{1, 3\\}."],
      ["p", "הן נבדלות רק באיבר בשורה $1$ ובעמודה $4$, שהיא עמודה חופשית.", "They differ only in row $1$ of column $4$, which is free."],
    ]},
    {id:"second-witness", title:{"he": "פתרון שחושף מקדם בעמודה חופשית", "en": "A solution that detects a free-column coefficient"}, blocks:[
      ["item", "**פתרון של $A$:** נבחר $x_4 = 1$ ו-$x_2 = 0$ (את המשתנה החופשי של העמודה שבה המטריצות נבדלות נבחר להיות $1$, ואת שאר החופשיים $0$). המשתנים התלויים הם בדיוק מינוס המקדמים בעמודה $4$: $x_1 = -3$ ו-$x_3 = -4$:", "**A solution for $A$.** Set $x_4 = 1$ and $x_2 = 0$, choosing $1$ at the free column where the matrices differ and $0$ at the other free columns. The dependent coordinates are the negatives of the entries in column $4$, giving $x_1 = -3$ and $x_3 = -4$."],
      ["v = \\begin{bmatrix} -3 \\\\ 0 \\\\ -4 \\\\ 1 \\end{bmatrix}, \\qquad A v = \\begin{bmatrix} -3 + 0 + 0 + 3 \\\\ 0 + 0 - 4 + 4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}."],
    ]},
    {id:"second-witness-check", title:{"he": "בדיקה במטריצה השנייה", "en": "Testing the second matrix"}, blocks:[
      ["item", "**$v$ אינו פתרון של $B$:** כדי ש-$v$ יהיה פתרון של $B$, הרכיב $v_1$ צריך להיות מינוס המקדם של $B$ בשורה $1$ ובעמודה $4$, כלומר $-5$. ואכן,", "**Why $v$ does not solve the system for $B$.** For $v$ to solve the system for $B$, coordinate $v_1$ would have to be the negative of the entry of $B$ in row $1$ and column $4$, namely $-5$. Indeed,"],
      ["B v = \\begin{bmatrix} -3 + 0 + 0 + 5 \\\\ 0 + 0 - 4 + 4 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 0 \\end{bmatrix} \\neq \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}."],
      ["p", "**העיקרון:** הפתרון של $A$ עם $x_k = 1$ ושאר החופשיים $0$ \"זוכר\" את העמודה ה-$k$ של $A$: הרכיבים התלויים שלו הם מינוס האיברים של העמודה הזו. אם הוא פתרון גם של $B$, העמודה ה-$k$ של $B$ חייבת להיות אותה עמודה.", "A solution of $A$ with $x_k = 1$ and other free values $0$ records column $k$ of $A$ in its dependent coordinates, with a minus sign. If it also solves the system for $B$, column $k$ of $B$ must agree."],
    ]},
    {id:"basic-solution", title:{"he": "הגדרה · הפתרון היסודי לעמודה חופשית", "en": "Definition · The basic solution for a free column"}, ref:"4.6", blocks:[
      ["p", "שני העקרונות מהדוגמאות מבוססים על שתי טענות. בשתיהן $A \\in \\Mat{m}{n}$ מדורגת קנונית, עם $r$ שורות שאינן שורות אפסים ועמודות מובילות $J = J(A) = \\{j_1 < \\dots < j_r\\}$.", "Two lemmas formalize the examples. In both, $A \\in \\Mat{m}{n}$ is reduced with $r$ nonzero rows and pivot columns $J = J(A) = \\{j_1 < \\dots < j_r\\}$."],
      ["p", "לכל עמודה חופשית $k \\notin J$, **הפתרון היסודי** $v^{(k)} \\in \\F^n$ של $A$ הוא הווקטור שרכיביו:", "For each free column $k \\notin J$, the **basic solution** $v^{(k)} \\in \\F^n$ of $A$ is the vector defined coordinatewise as follows."],
      ["item", "$v^{(k)}_k = 1$;", "$v^{(k)}_k = 1$."],
      ["item", "$v^{(k)}_l = 0$ לכל $l \\notin J$ עם $l \\neq k$;", "$v^{(k)}_l = 0$ for every $l \\notin J$ with $l \\neq k$."],
      ["item", "$v^{(k)}_{j_i} = -a_{ik}$ לכל $1 \\leq i \\leq r$.", "$v^{(k)}_{j_i} = -a_{ik}$ for each $1 \\leq i \\leq r$."],
      ["p", "כלומר: המשתנה החופשי $x_k$ הוא $1$, שאר המשתנים החופשיים הם $0$, והמשתנים התלויים נקבעים לפיהם, כמו במשפט על פתרון מערכת עם מטריצה מדורגת קנונית משיעור 3. בדוגמה 2, $v = v^{(4)}$ של $A$.", "Free variable $x_k$ takes value $1$, all other free variables take $0$ and the dependent variables are determined by the reduced system as in Lesson 3. In Example 2, $v = v^{(4)}$ for $A$."],
    ]},
    {id:"basic-lemma", title:{"he": "למה · שתי תכונות של הפתרון היסודי", "en": "Lemma · Two properties of a basic solution"}, ref:"4.7", blocks:[
      ["p", " לכל $k \\notin J$:", "For every $k \\notin J$ both conclusions hold."],
      ["p", "(1) $v^{(k)} \\in S_0(A)$;", "(1) $v^{(k)} \\in S_0(A)$."],
      ["p", "(2) $v^{(k)}_l = 0$ לכל $l > k$.", "(2) $v^{(k)}_l = 0$ for every $l > k$."],
    ]},
    {id:"basic-membership", title:{"he": "הוכחה · הצבה בכל שורות המטריצה", "en": "Proof · Checking every row"}, blocks:[
      ["p", "**(1)** לפי למה 4.1, לכל $1 \\leq i \\leq r$:", "**(1)** By Lemma 4.1, for each $1 \\leq i \\leq r$,"],
      ["\\big(A v^{(k)}\\big)_i = v^{(k)}_{j_i} + \\sum_{l \\notin J} a_{il} \\, v^{(k)}_l = -a_{ik} + a_{ik} \\cdot 1 = 0,"],
      ["p", "כי מבין המשתנים החופשיים רק $v^{(k)}_k$ שונה מ-$0$. לכל $i > r$, $(A v^{(k)})_i = 0$, כי השורה ה-$i$ היא שורת אפסים.", "since among free coordinates only $v^{(k)}_k$ differs from $0$. For each $i > r$ we have $(A v^{(k)})_i = 0$ since row $i$ is zero."],
    ]},
    {id:"basic-tail", title:{"he": "הוכחה · כל הרכיבים שמימין מתאפסים", "en": "Proof · All later coordinates vanish"}, blocks:[
      ["p", "**(2)** יהי $l > k$. אם $l \\notin J$, אז $v^{(k)}_l = 0$ לפי ההגדרה. אם $l \\in J$, אז $l = j_i$ עבור $i$ כלשהו, ו-$k < j_i$. בשורה ה-$i$ כל האיברים שלפני העמודה $j_i$ הם $0$, ולכן $a_{ik} = 0$, ו-$v^{(k)}_{j_i} = -a_{ik} = 0$. ∎", "**(2)** Let $l > k$. If $l \\notin J$ then $v^{(k)}_l = 0$ by definition. If $l \\in J$ then $l = j_i$ for some $i$ and $k < j_i$. In row $i$ the entries before column $j_i$ are $0$, giving $a_{ik} = 0$ and thus $v^{(k)}_{j_i} = -a_{ik} = 0$. ∎"],
    ]},
    {id:"pivot-lemma", title:{"he": "למה · מתי רכיב הציר חייב להתאפס?", "en": "Lemma · When must the pivot coordinate vanish?"}, ref:"4.8", blocks:[
      ["p", " תהי $j \\in J$ עמודה מובילה של $A$, ויהי $x \\in S_0(A)$. אם $x_l = 0$ לכל $l > j$, אז גם $x_j = 0$.", "Let $j \\in J$ be a pivot column of $A$ and let $x \\in S_0(A)$. If $x_l = 0$ for every $l > j$, then $x_j = 0$ as well."],
    ]},
    {id:"pivot-lemma-proof", title:{"he": "הוכחה · פירוק הסכום משמאל ומימין לציר", "en": "Proof · Splitting the sum around the pivot"}, blocks:[
      ["p", "$j = j_t$ עבור $t$ כלשהו. לפי למה 4.1, השורה ה-$t$ של המערכת $Ax = 0$ היא", "Write $j = j_t$ for some $t$. By Lemma 4.1, row $t$ of $Ax = 0$ reads"],
      ["0 = (Ax)_t = x_{j_t} + \\sum_{l \\notin J} a_{tl} \\, x_l."],
      ["p", "במחוברים עם $l < j_t$ מתקיים $a_{tl} = 0$ (בשורה $t$ כל האיברים שלפני $j_t$ הם $0$), ובמחוברים עם $l > j_t$ מתקיים $x_l = 0$ (ההנחה). לכן הסכום הוא $0$, ו-$x_{j_t} = 0$. ∎", "In the terms with $l < j_t$ we have $a_{tl} = 0$ because in row $t$ all entries before $j_t$ are $0$. In the terms with $l > j_t$ we have $x_l = 0$ by assumption. The sum is therefore $0$ and $x_{j_t} = 0$. ∎"],
    ]},
    {id:"uniqueness-proof", title:{"he": "הוכחת היחידות · מה צריך להראות?", "en": "Uniqueness proof · What must be shown?"}, blocks:[
      ["p", "יהיו $A, B \\in \\Mat{m}{n}$ מדורגות קנונית, עם $S_0(A) = S_0(B)$.", "Let $A, B \\in \\Mat{m}{n}$ be reduced with $S_0(A) = S_0(B)$. We must prove that their entries agree in every position."],
    ]},
    {id:"identical-pivots", title:{"he": "שלב ראשון · שוויון עמודות הציר", "en": "Step one · The pivot columns agree"}, blocks:[
      ["p", "**שלב 1: $J(A) = J(B)$.** נניח בשלילה ש-$J(A) \\neq J(B)$. אז יש עמודה $j$ שנמצאת באחת הקבוצות ולא בשנייה. המשפט סימטרי ב-$A$ וב-$B$, ולכן נניח **בלי הגבלת הכלליות** ש-$j \\in J(B)$ ו-$j \\notin J(A)$ (אחרת נחליף את השמות של $A$ ו-$B$). זה המצב של דוגמה 1.", "**Step 1. Prove $J(A) = J(B)$.** Suppose $J(A) \\neq J(B)$. Some column $j$ belongs to exactly one pivot set. The hypotheses are symmetric in $A$ and $B$, so assume $j \\in J(B)$ and $j \\notin J(A)$, interchanging $A$ and $B$ if necessary. This is the situation of Example 1."],
      ["p", "נתבונן בפתרון היסודי $v = v^{(j)}$ של $A$, שמוגדר כי $j \\notin J(A)$. לפי למה 4.7:", "Take the basic solution $v = v^{(j)}$ of $A$. It exists because $j \\notin J(A)$. By Lemma 4.7 we have"],
      ["item", "$v \\in S_0(A) = S_0(B)$;", "$v \\in S_0(A) = S_0(B)$."],
      ["item", "$v_j = 1$, ו-$v_l = 0$ לכל $l > j$.", "$v_j = 1$, and $v_l = 0$ for every $l > j$."],
      ["p", "אבל $j \\in J(B)$, ולכן לפי למה 4.8 עבור $B$ ועבור $x = v \\in S_0(B)$, מתקיים $v_j = 0$. זו סתירה. לכן $J(A) = J(B)$.", "But $j \\in J(B)$. Applying Lemma 4.8 to $B$ and $x = v \\in S_0(B)$ gives $v_j = 0$, a contradiction. Hence $J(A) = J(B)$."],
      ["p", "מכאן ש-$A$ ו-$B$ הן בעלות אותן עמודות מובילות $J = \\{j_1 < \\dots < j_r\\}$, ובפרט אותו מספר $r$ של שורות שאינן שורות אפסים.", "Thus $A$ and $B$ have the same pivot columns $J = \\{j_1 < \\dots < j_r\\}$, and in particular the same number $r$ of nonzero rows."],
    ]},
    {id:"recover-columns", title:{"he": "שלב שני · שחזור העמודות החופשיות", "en": "Step two · Recovering the free columns"}, blocks:[
      ["p", "**שלב 2: העמודות החופשיות שוות.** זה המצב של דוגמה 2. תהי $k \\notin J$, ויהי $v = v^{(k)}$ הפתרון היסודי של $A$. לפי למה 4.7, $v \\in S_0(A) = S_0(B)$. $B$ מדורגת קנונית עם אותה קבוצה $J$, ולכן לפי למה 4.1 עבור $B$, לכל $1 \\leq i \\leq r$:", "**Step 2. Recover each free column.** Take $k \\notin J$ and let $v = v^{(k)}$ be the corresponding basic solution of $A$. Lemma 4.7 gives $v \\in S_0(A) = S_0(B)$. Matrix $B$ is reduced with the same pivot set $J$. By Lemma 4.1 applied to $B$, for each $1 \\leq i \\leq r$,"],
      ["0 = (B v)_i = v_{j_i} + \\sum_{l \\notin J} b_{il} \\, v_l = -a_{ik} + b_{ik} \\cdot 1."],
      ["p", "לכן $b_{ik} = a_{ik}$ לכל $1 \\leq i \\leq r$ ולכל $k \\notin J$.", "Hence $b_{ik} = a_{ik}$ for every $1 \\leq i \\leq r$ and every $k \\notin J$."],
    ]},
    {id:"all-entries", title:{"he": "שלב שלישי · שוויון בכל מקום במטריצה", "en": "Step three · Equality in every position"}, blocks:[
      ["p", "**שלב 3: כל האיברים שווים.** יהיו $1 \\leq i \\leq m$ ו-$1 \\leq k \\leq n$.", "**Step 3. Compare every entry.** Fix $1 \\leq i \\leq m$ and $1 \\leq k \\leq n$."],
      ["item", "אם $i > r$: השורה ה-$i$ היא שורת אפסים בשתי המטריצות, ולכן $a_{ik} = 0 = b_{ik}$.", "If $i > r$, row $i$ is zero in both matrices. Thus $a_{ik} = 0 = b_{ik}$."],
      ["item", "אם $i \\leq r$ ו-$k = j_t \\in J$: לפי תכונות $(3)$ ו-$(4)$, בשתי המטריצות האיבר הוא $1$ אם $t = i$, ו-$0$ אם $t \\neq i$.", "If $i \\leq r$ and $k = j_t \\in J$, properties $(3)$ and $(4)$ say that both matrices have $1$ there if $t = i$, and $0$ if $t \\neq i$."],
      ["item", "אם $i \\leq r$ ו-$k \\notin J$: $a_{ik} = b_{ik}$ לפי שלב 2.", "If $i \\leq r$ and $k \\notin J$, then $a_{ik} = b_{ik}$ by Step 2."],
      ["p", "לכן $A = B$. ∎", "Therefore $A = B$. ∎"],
    ]},
    {id:"counterexample", title:{"he": "דוגמה נגדית למערכות שאינן הומוגניות", "en": "A counterexample for nonhomogeneous systems"}, blocks:[
      ["p", "**מדוע דווקא מערכות הומוגניות?** למערכות לא הומוגניות הטענה המקבילה אינה נכונה. למשל, המטריצות המורחבות", "**Why use homogeneous systems?** The analogous claim for nonhomogeneous systems fails. Consider the augmented matrices"],
      ["\\aug{cc|c}{1 & 0 & 0 \\\\ 0 & 0 & 1} \\qquad \\aug{cc|c}{0 & 1 & 0 \\\\ 0 & 0 & 1}"],
      ["p", "מדורגות קנונית ושונות, אבל לשתי המערכות אין פתרון (בשתיהן המשוואה השנייה היא $0 = 1$). במערכת הומוגנית תמיד יש פתרונות, ובפרט הפתרונות היסודיים, והם \"מזהים\" את המטריצה.", "Both are reduced and they are distinct, yet both solution sets are empty since both second equations read $0 = 1$. For homogeneous systems zero always solves the equations, and the basic solutions for free columns distinguish the reduced matrices."],
    ]},
    {id:"corollary", title:{"he": "מסקנה · קיום ויחידות באותה מחלקת שקילות", "en": "Corollary · Exactly one reduced form in each equivalence class"}, ref:"4.9", blocks:[
      ["p", "לכל מטריצה $A \\in \\Mat{m}{n}$ יש מטריצה מדורגת קנונית **אחת ויחידה** השקולה שורה ל-$A$.", "For every $A \\in \\Mat{m}{n}$ there exists **exactly one** matrix in reduced row echelon form that is row equivalent to $A$."],
    ]},
    {id:"corollary-proof", title:{"he": "הוכחת המסקנה", "en": "Proof of the corollary"}, blocks:[
      ["p", "**קיום:** משפט 1. **יחידות:** יהיו $R$ ו-$R'$ מטריצות מדורגות קנונית, ונניח $A \\sim R$ ו-$A \\sim R'$. שקילות שורה היא יחס שקילות, ולכן $R \\sim A$ (סימטריה), ומכאן $R \\sim R'$ (טרנזיטיביות). לפי הטענה על מערכות הומוגניות, $S_0(R) = S_0(R')$, ולפי משפט היחידות $R = R'$. ∎", "**Existence** follows from Theorem 4.2. For **uniqueness**, let $R$ and $R'$ be reduced with $A \\sim R$ and $A \\sim R'$. By symmetry $R \\sim A$, and transitivity gives $R \\sim R'$. By Claim 4.4 we have $S_0(R) = S_0(R')$. Theorem 4.5 gives $R = R'$. ∎"],
    ]},
    {id:"rank", title:{"he": "מספר השורות שאינן אפס ועמודות הציר", "en": "The number of nonzero rows and the pivot columns"}, blocks:[
      ["item", "מעתה נדבר על **הצורה המדורגת הקנונית** של $A$. לא משנה באילו פעולות שורה משתמשים ובאיזה סדר: אם מגיעים למטריצה מדורגת קנונית, זו תמיד אותה מטריצה. למשל, כל דרך לדרג את המטריצה מהדוגמה בסעיף 2 תיתן בסוף את אותה מטריצה שקיבלנו שם.", "We may now speak of **the** reduced row echelon form of $A$. Any sequence of elementary operations that reaches reduced form produces this same matrix. In particular, any reduction of the earlier example that reaches reduced form gives the matrix already found."],
      ["item", "בפרט, גם מספר השורות שאינן שורות אפסים בצורה המדורגת הקנונית, $r$, וגם העמודות המובילות $J$, נקבעים על ידי $A$ בלבד. בהמשך נקרא ל-$r$ **הדרגה** של $A$.", "Consequently the number $r$ of nonzero rows of the reduced form and its pivot set $J$ depend only on $A$. Later we will call $r$ the **rank** of $A$."],
    ]},
    {id:"equivalence-test", title:{"he": "מבחן לשקילות שורה · שני הכיוונים", "en": "The row-equivalence test · Both directions"}, blocks:[
      ["item", "**מבחן לשקילות שורה:** $A \\sim B$ אם ורק אם ל-$A$ ול-$B$ יש אותה צורה מדורגת קנונית. (אם $A \\sim R$ ו-$B \\sim R$, אז $A \\sim B$ לפי סימטריה וטרנזיטיביות. בכיוון השני, אם $A \\sim B$ ו-$B \\sim R$, אז $A \\sim R$, ולפי היחידות $R$ היא גם הצורה המדורגת הקנונית של $A$.)", "**Test for row equivalence.** $A \\sim B$ if and only if $A$ and $B$ have the same reduced form. If $A \\sim R$ and $B \\sim R$, symmetry and transitivity give $A \\sim B$. Conversely, if $A \\sim B$ and $B \\sim R$, then $A \\sim R$ and by uniqueness $R$ is also the reduced form of $A$."],
    ]},
  ]},
  {title:{"he": "סיכום השיעור", "en": "Lesson summary"}, pages:[
    {id:"review-existence", title:{"he": "מן האלגוריתם אל המרחב ההומוגני", "en": "From the algorithm to the homogeneous solution space"}, blocks:[
      ["item", "**קיום:** אלגוריתם הדירוג של גאוס הופך כל מטריצה, בעזרת פעולות שורה אלמנטריות, למטריצה מדורגת קנונית. בהוכחה עקבנו אחרי צורת המטריצה: בכל שלב נוצר בלוק אפסים, מוצאים $\\sq$, מעלים אותו, מנרמלים ל-$1$, ומאפסים את שאר העמודה.", "**Existence.** Gaussian elimination transforms every matrix to a reduced matrix by elementary operations. At each stage we identified a zero block, found a nonzero $\\sq$, moved it into place, normalized it to $1$ and cleared the rest of the column."],
      ["item", "**המרחב ההומוגני:** $S_0(A) = \\{x : Ax = 0\\}$. אם $A \\sim B$, אז $S_0(A) = S_0(B)$.", "**Homogeneous solutions.** $S_0(A) = \\{x : Ax = 0\\}$. If $A \\sim B$, then $S_0(A) = S_0(B)$."],
    ]},
    {id:"review-uniqueness", title:{"he": "מפתרונות יסודיים ליחידות", "en": "From basic solutions to uniqueness"}, blocks:[
      ["item", "**פתרונות יסודיים:** לכל עמודה חופשית $k$ של מטריצה מדורגת קנונית, $v^{(k)}$ הוא הפתרון עם $x_k = 1$, שאר החופשיים $0$, והתלויים $-a_{ik}$. כל רכיביו שאחרי $k$ הם $0$.", "**Basic solutions.** For every free column $k$ of a reduced matrix, $v^{(k)}$ has $x_k = 1$, other free coordinates $0$, and pivot coordinates $-a_{ik}$. All its coordinates after $k$ are $0$."],
      ["item", "**יחידות:** שתי מטריצות מדורגות קנונית עם אותו מרחב הומוגני שוות. ההוכחה: הפתרונות היסודיים מראים קודם שהעמודות המובילות זהות, ואחר כך שהעמודות החופשיות זהות.", "**Uniqueness.** Reduced matrices of the same size with the same homogeneous solution space agree. Basic solutions first identify all pivot columns, then determine the entries in all free columns."],
      ["item", "**לסיכום:** לכל מטריצה יש צורה מדורגת קנונית יחידה, ו-$A \\sim B$ אם ורק אם הצורות שלהן שוות.", "**Conclusion.** Every matrix has a unique reduced row echelon form, and $A \\sim B$ if and only if their reduced forms agree."],
    ]},
  ]},
];
