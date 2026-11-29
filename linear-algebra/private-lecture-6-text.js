// Private lecture 6, in the order of course-summary.tex. Inline formulas use dollar delimiters.
export const chapters = [
  {title:{"he":"שחלוף וחוקי החשבון","en":"Transpose and its laws"}, pages:[
    {id:"notation", title:{"he":"הסימונים שנשתמש בהם","en":"Notation for this lecture"}, blocks:[
      ["p","סיכום מוקלד של השיעור. לאורך כל השיעור $\\F$ הוא שדה. כמו בשיעורים 4–5, לא ננמק כל מעבר באקסיומות השדה. נמשיך להשתמש בסימונים משיעור 5: $R_i(A)$ ו-$C_j(A)$ הן השורה ה-$i$ והעמודה ה-$j$ של $A$, $e_j \\in \\F^n$ היא העמודה עם $1$ ברכיב ה-$j$ ו-$0$ בשאר הרכיבים, ו-$\\varepsilon_l$ היא מטריצת השורה המתאימה.","Throughout the lecture $\\F$ is a field. As in Lectures 4 and 5, we use the field axioms without citing each application. We keep the notation of Lecture 5. $R_i(A)$ is row $i$ and $C_j(A)$ is column $j$ of $A$. The column $e_j \\in \\F^n$ has $1$ in position $j$ and $0$ elsewhere, and $\\varepsilon_l$ denotes the corresponding unit row."],
    ]},
    {id:"transpose", title:{"he":"הגדרה · המטריצה המשוחלפת","en":"Definition · The transpose of a matrix"}, ref:"6.1", blocks:[
      ["p","תהי $A \\in \\Mat{m}{n}$. **המטריצה המשוחלפת** של $A$ היא המטריצה $A^T \\in \\Mat{n}{m}$ שאיבריה","Let $A \\in \\Mat{m}{n}$. The **transpose** of $A$ is the matrix $A^T \\in \\Mat{n}{m}$ with entries"],
      ["(A^T)_{ij} := a_{ji}, \\qquad 1 \\leq i \\leq n, \\ \\ 1 \\leq j \\leq m."],
      ["p","כלומר, השורות של $A^T$ הן העמודות של $A$ (וההפך): ״הופכים״ את $A$ סביב האלכסון.","The rows of $A^T$ are the columns of $A$, and conversely. Transposing reflects the entries of $A$ across its diagonal."],
    ]},
    {id:"example-transpose", title:{"he":"שחלוף מטריצה מלבנית","en":"Transposing a rectangular matrix"}, blocks:[
      ["p","למשל:","For example, tracking each column gives"],
      ["A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 0 & 3 & 1 \\end{bmatrix} \\in M_{2 \\times 3}(\\R), \\qquad A^T = \\begin{bmatrix} 1 & 0 \\\\ -1 & 3 \\\\ 2 & 1 \\end{bmatrix} \\in M_{3 \\times 2}(\\R)."],
    ]},
    {id:"vectors", title:{"he":"משורה לעמודה ומעמודה לשורה","en":"Transposing rows and columns"}, blocks:[
      ["item","אם $x \\in \\F^n$ היא עמודה, אז $x^T \\in M_{1 \\times n}(\\F)$ היא מטריצת שורה, ולהפך. למשל $e_l^T = \\varepsilon_l$.","If $x \\in \\F^n$ is a column, then $x^T \\in M_{1 \\times n}(\\F)$ is a row matrix, and conversely. For example, $e_l^T = \\varepsilon_l$."],
      ["item","לכל $i$ ו-$j$: $R_i(A^T) = C_i(A)^T$ ו-$C_j(A^T) = R_j(A)^T$.","For each $i$ and $j$ we have $R_i(A^T) = C_i(A)^T$ and $C_j(A^T) = R_j(A)^T$."],
    ]},
    {id:"laws", title:{"he":"טענה · חוקי השחלוף","en":"Claim · Transpose identities"}, ref:"6.2", blocks:[
      ["p","לכל $A, B \\in \\Mat{m}{n}$ ולכל $\\alpha \\in \\F$:","For every $A, B \\in \\Mat{m}{n}$ and every $\\alpha \\in \\F$ the following identities hold."],
      ["item","(1) $(A^T)^T = A$","(1) $(A^T)^T = A$."],
      ["item","(2) $(A + B)^T = A^T + B^T$","(2) $(A + B)^T = A^T + B^T$."],
      ["item","(3) $(\\alpha A)^T = \\alpha A^T$","(3) $(\\alpha A)^T = \\alpha A^T$."],
      ["item","(4) $I_n^T = I_n$.","(4) $I_n^T = I_n$."],
    ]},
    {id:"laws-proof", title:{"he":"הוכחה לפי האיבר במקום המתאים","en":"Proof by comparing entries"}, blocks:[
      ["p","משווים איבר-איבר. למשל, ב-(1): $\\big((A^T)^T\\big)_{ij} = (A^T)_{ji} = a_{ij}$, וב-(2): $\\big((A + B)^T\\big)_{ij} = a_{ji} + b_{ji} = (A^T)_{ij} + (B^T)_{ij}$. סעיף (3) באותו אופן, ו-(4) נובע מכך שהאיבר $(i, j)$ של $I_n$ שווה לאיבר $(j, i)$ שלה. ∎","Compare corresponding entries. For (1) we have $\\big((A^T)^T\\big)_{ij} = (A^T)_{ji} = a_{ij}$, and for (2) we have $\\big((A + B)^T\\big)_{ij} = a_{ji} + b_{ji} = (A^T)_{ij} + (B^T)_{ij}$. The same calculation with scalar multiplication gives (3). For (4), entry $(i, j)$ of $I_n$ equals its entry $(j, i)$. ∎"],
    ]},
    {id:"product", title:{"he":"משפט · שחלוף של מכפלה","en":"Theorem · Transposing a product"}, ref:"6.3", blocks:[
      ["p","יהיו $A \\in \\Mat{m}{n}$ ו-$B \\in \\Mat{n}{k}$. אז","Let $A \\in \\Mat{m}{n}$ and $B \\in \\Mat{n}{k}$. Then"],
      ["(AB)^T = B^T A^T."],
    ]},
    {id:"dimensions", title:{"he":"סדר הגורמים וממדי המכפלה","en":"Factor order and product dimensions"}, blocks:[
      ["p","שימו לב לסדר: $B^T \\in \\Mat{k}{n}$ ו-$A^T \\in \\Mat{n}{m}$, ולכן המכפלה $B^T A^T$ מוגדרת ושייכת ל-$\\Mat{k}{m}$, כמו $(AB)^T$. המכפלה $A^T B^T$ בדרך כלל אפילו אינה מוגדרת.","The order matters. Since $B^T \\in \\Mat{k}{n}$ and $A^T \\in \\Mat{n}{m}$, the product $B^T A^T$ is defined and belongs to $\\Mat{k}{m}$, just like $(AB)^T$. The product $A^T B^T$ need not even be defined."],
    ]},
    {id:"product-proof", title:{"he":"הוכחת נוסחת המכפלה","en":"Proof of the product rule"}, blocks:[
      ["p","לכל $1 \\leq i \\leq k$ ו-$1 \\leq j \\leq m$:","For every $1 \\leq i \\leq k$ and $1 \\leq j \\leq m$ we have"],
      ["\\big((AB)^T\\big)_{ij} = (AB)_{ji} = \\sum_{l=1}^{n} a_{jl} \\, b_{li} = \\sum_{l=1}^{n} (B^T)_{il} \\, (A^T)_{lj} = (B^T A^T)_{ij}. \\qquad \\blacksquare"],
    ]},
    {id:"product-example", title:{"he":"אותו חישוב בשתי דרכים","en":"Two ways to compute the same product"}, blocks:[
      ["p","למשל, עבור $A$ מהדוגמה הקודמת ו-$B = \\left[\\begin{smallmatrix} 2 & 1 \\\\ 1 & 0 \\\\ 0 & 4 \\end{smallmatrix}\\right]$ ראינו בשיעור 5 ש-$AB = \\left[\\begin{smallmatrix} 1 & 9 \\\\ 3 & 4 \\end{smallmatrix}\\right]$. ואכן","For $A$ from the preceding example and $B = \\left[\\begin{smallmatrix} 2 & 1 \\\\ 1 & 0 \\\\ 0 & 4 \\end{smallmatrix}\\right]$, Lecture 5 gave $AB = \\left[\\begin{smallmatrix} 1 & 9 \\\\ 3 & 4 \\end{smallmatrix}\\right]$. Indeed,"],
      ["B^T A^T = \\begin{bmatrix} 2 & 1 & 0 \\\\ 1 & 0 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ -1 & 3 \\\\ 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 - 1 + 0 & 0 + 3 + 0 \\\\ 1 + 0 + 8 & 0 + 0 + 4 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 9 & 4 \\end{bmatrix} = (AB)^T,"],
      ["p","ואילו $A^T B^T$ היא מטריצה מסדר $3 \\times 3$.","whereas $A^T B^T$ has size $3 \\times 3$."],
    ]},
    {id:"many", title:{"he":"מסקנה · שחלוף מכפלה של כמה מטריצות","en":"Corollary · Transposing a product of several matrices"}, ref:"6.4", blocks:[
      ["p","אם המכפלה $A_1 A_2 \\cdots A_k$ מוגדרת, אז $(A_1 A_2 \\cdots A_k)^T = A_k^T \\cdots A_2^T A_1^T$.","If the product $A_1 A_2 \\cdots A_k$ is defined, then $(A_1 A_2 \\cdots A_k)^T = A_k^T \\cdots A_2^T A_1^T$."],
    ]},
    {id:"induction", title:{"he":"המעבר באינדוקציה","en":"The induction step"}, blocks:[
      ["p","באינדוקציה על $k$. עבור $k = 1$ אין מה להוכיח. בצעד, לפי המשפט ולפי הנחת האינדוקציה,","We induct on $k$. For $k = 1$ the identity is immediate. For the induction step, use the product theorem and the induction hypothesis to obtain"],
      ["(A_1 \\cdots A_k A_{k+1})^T = \\big((A_1 \\cdots A_k) A_{k+1}\\big)^T = A_{k+1}^T (A_1 \\cdots A_k)^T = A_{k+1}^T A_k^T \\cdots A_1^T. \\qquad \\blacksquare"],
    ]},
  ]},
  {title:{"he":"סימטריה ואנטי-סימטריה","en":"Symmetry and antisymmetry"}, pages:[
    {id:"symmetric", title:{"he":"הגדרה · מטריצה סימטרית","en":"Definition · A symmetric matrix"}, ref:"6.5", blocks:[
      ["p","מטריצה ריבועית $A \\in \\Mat{n}{n}$ היא **סימטרית** אם $A^T = A$.","A square matrix $A \\in \\Mat{n}{n}$ is **symmetric** if $A^T = A$."],
    ]},
    {id:"antisymmetric", title:{"he":"מטריצה אנטי-סימטרית","en":"An antisymmetric matrix"}, blocks:[
      ["p","מטריצה ריבועית $A \\in \\Mat{n}{n}$ היא **אנטי-סימטרית** אם $A^T = -A$.","A square matrix $A \\in \\Mat{n}{n}$ is **antisymmetric** if $A^T = -A$."],
    ]},
    {id:"symmetry-examples", title:{"he":"דוגמאות וסימני איברי האלכסון","en":"Examples and diagonal entries"}, blocks:[
      ["p","למשל $\\left[\\begin{smallmatrix} 1 & 2 \\\\ 2 & 5 \\end{smallmatrix}\\right]$ סימטרית ו-$\\left[\\begin{smallmatrix} 0 & 1 \\\\ -1 & 0 \\end{smallmatrix}\\right]$ אנטי-סימטרית. באלכסון של מטריצה אנטי-סימטרית מתקיים $a_{ii} = -a_{ii}$.","For example, $\\left[\\begin{smallmatrix} 1 & 2 \\\\ 2 & 5 \\end{smallmatrix}\\right]$ is symmetric and $\\left[\\begin{smallmatrix} 0 & 1 \\\\ -1 & 0 \\end{smallmatrix}\\right]$ is antisymmetric. Each diagonal entry of an antisymmetric matrix satisfies $a_{ii} = -a_{ii}$."],
    ]},
    {id:"symmetric-products", title:{"he":"טענה · שתי מכפלות סימטריות","en":"Claim · Two symmetric products"}, ref:"6.6", blocks:[
      ["p","לכל $A \\in \\Mat{m}{n}$, המטריצות $A A^T \\in \\Mat{m}{m}$ ו-$A^T A \\in \\Mat{n}{n}$ סימטריות.","For every $A \\in \\Mat{m}{n}$, the matrices $A A^T \\in \\Mat{m}{m}$ and $A^T A \\in \\Mat{n}{n}$ are symmetric."],
    ]},
    {id:"symmetry-proof", title:{"he":"הוכחה בעזרת שחלוף מכפלה","en":"Proof using the product rule"}, blocks:[
      ["p","לפי המשפט ולפי הטענה: $(A A^T)^T = (A^T)^T A^T = A A^T$, ובאותו אופן $(A^T A)^T = A^T (A^T)^T = A^T A$. ∎","The product rule and the double-transpose rule give $(A A^T)^T = (A^T)^T A^T = A A^T$. Similarly, $(A^T A)^T = A^T (A^T)^T = A^T A$. ∎"],
    ]},
    {id:"decomposition", title:{"he":"טענה · פירוק יחיד לסכום","en":"Claim · Unique decomposition into a sum"}, ref:"6.7", blocks:[
      ["p","נניח ש-$\\operatorname{char}(\\F) \\neq 2$. אז כל מטריצה $A \\in \\Mat{n}{n}$ ניתנת לכתיבה **באופן יחיד** כסכום $A = S + K$, כאשר $S$ סימטרית ו-$K$ אנטי-סימטרית.","Assume $\\operatorname{char}(\\F) \\neq 2$. Every matrix $A \\in \\Mat{n}{n}$ can then be written **uniquely** as a sum $A = S + K$ with $S$ symmetric and $K$ antisymmetric."],
    ]},
    {id:"two", title:{"he":"הפיכות הסקלר שתיים","en":"Why two is invertible"}, blocks:[
      ["p","נסמן $2 = \\oF + \\oF$. כיוון ש-$\\operatorname{char}(\\F) \\neq 2$, מתקיים $2 \\neq \\zF$, ולכן יש לו הפכי.","Put $2 = \\oF + \\oF$. Since $\\operatorname{char}(\\F) \\neq 2$, we have $2 \\neq \\zF$, so this element has an inverse."],
    ]},
    {id:"existence", title:{"he":"הוכחת הקיום","en":"Proof of existence"}, blocks:[
      ["p","**קיום.** נגדיר $S = 2^{-1}(A + A^T)$ ו-$K = 2^{-1}(A - A^T)$. אז $S + K = 2^{-1} \\cdot 2 A = A$. לפי הטענה על תכונות השחלוף, $S^T = 2^{-1}(A^T + A) = S$ ו-$K^T = 2^{-1}(A^T - A) = -K$.","**Existence.** Define $S = 2^{-1}(A + A^T)$ and $K = 2^{-1}(A - A^T)$. Then $S + K = 2^{-1} \\cdot 2 A = A$. The transpose laws give $S^T = 2^{-1}(A^T + A) = S$ and $K^T = 2^{-1}(A^T - A) = -K$."],
    ]},
    {id:"uniqueness", title:{"he":"הוכחת היחידות","en":"Proof of uniqueness"}, blocks:[
      ["p","**יחידות.** אם $S + K = S' + K'$ כאשר $S, S'$ סימטריות ו-$K, K'$ אנטי-סימטריות, נסמן $M = S - S' = K' - K$. אז $M^T = S - S' = M$ וגם $M^T = K - K' = -M$. לכן $M = -M$, כלומר $2M = 0$, ולאחר כפל ב-$2^{-1}$ מקבלים $M = 0$. לכן $S = S'$ ו-$K = K'$. ∎","**Uniqueness.** Suppose $S + K = S' + K'$ with $S, S'$ symmetric and $K, K'$ antisymmetric. Put $M = S - S' = K' - K$. Then $M^T = S - S' = M$ and also $M^T = K - K' = -M$. Thus $M = -M$, or $2M = 0$. Multiplying by $2^{-1}$ gives $M = 0$. Hence $S = S'$ and $K = K'$. ∎"],
    ]},
    {id:"parts-example", title:{"he":"פירוק מעל הממשיים","en":"A decomposition over the reals"}, blocks:[
      ["p","למשל, מעל $\\R$:","For example, over $\\R$ we have"],
      ["\\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 1 & 3 \\end{bmatrix} + \\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}."],
    ]},
    {id:"characteristic", title:{"he":"מה משתנה במציין שתיים?","en":"What changes in characteristic two?"}, blocks:[
      ["p","ההנחה על המציין הכרחית. מעל $\\Zn{2}$ מתקיים $-1 = 1$, ולכן כל מטריצה אנטי-סימטרית היא סימטרית, וגם כל סכום של מטריצות סימטריות הוא סימטרי. לכן $\\left[\\begin{smallmatrix} 0 & 1 \\\\ 0 & 0 \\end{smallmatrix}\\right] \\in M_{2 \\times 2}(\\Zn{2})$, שאינה סימטרית, אינה סכום כזה.","The characteristic assumption is essential. Over $\\Zn{2}$ we have $-1 = 1$, so every antisymmetric matrix is symmetric. A sum of symmetric matrices is symmetric as well. Therefore the nonsymmetric matrix $\\left[\\begin{smallmatrix} 0 & 1 \\\\ 0 & 0 \\end{smallmatrix}\\right] \\in M_{2 \\times 2}(\\Zn{2})$ has no such decomposition."],
    ]},
  ]},
  {title:{"he":"שחלוף, הפיכות וצירופים לינאריים","en":"Transpose, invertibility and linear combinations"}, pages:[
    {id:"inverse", title:{"he":"משפט · שחלוף והפיכות","en":"Theorem · Transpose and invertibility"}, ref:"6.8", blocks:[
      ["p","תהי $A \\in \\Mat{n}{n}$. אז $A$ הפיכה אם ורק אם $A^T$ הפיכה, ובמקרה זה","Let $A \\in \\Mat{n}{n}$. Then $A$ is invertible if and only if $A^T$ is invertible, in which case"],
      ["(A^T)^{-1} = (A^{-1})^T."],
    ]},
    {id:"inverse-proof", title:{"he":"הוכחת שני הכיוונים","en":"Proof of both implications"}, blocks:[
      ["p","נניח ש-$A$ הפיכה. לפי המשפט על שחלוף של מכפלה,","Suppose $A$ is invertible. By the product transpose theorem,"],
      ["A^T (A^{-1})^T = (A^{-1} A)^T = I_n^T = I_n, \\qquad (A^{-1})^T A^T = (A A^{-1})^T = I_n^T = I_n."],
      ["p","לכן $A^T$ הפיכה, וההופכית שלה היא $(A^{-1})^T$. בכיוון השני, אם $A^T$ הפיכה, אז לפי מה שהוכחנו גם $(A^T)^T = A$ הפיכה. ∎","Thus $A^T$ is invertible with inverse $(A^{-1})^T$. Conversely, if $A^T$ is invertible, applying the implication just proved shows that $(A^T)^T = A$ is invertible. ∎"],
    ]},
    {id:"inverse-example", title:{"he":"דוגמה מספרית להופכית של משוחלפת","en":"Computing the inverse of a transpose"}, blocks:[
      ["p","למשל, עבור $A = \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 5 \\end{smallmatrix}\\right]$, לפי הנוסחה משיעור 5, $A^{-1} = \\left[\\begin{smallmatrix} -5 & 2 \\\\ 3 & -1 \\end{smallmatrix}\\right]$. ואכן ההופכית של $A^T = \\left[\\begin{smallmatrix} 1 & 3 \\\\ 2 & 5 \\end{smallmatrix}\\right]$ היא $\\left[\\begin{smallmatrix} -5 & 3 \\\\ 2 & -1 \\end{smallmatrix}\\right] = (A^{-1})^T$.","For example, take $A = \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 5 \\end{smallmatrix}\\right]$. The formula from Lecture 5 gives $A^{-1} = \\left[\\begin{smallmatrix} -5 & 2 \\\\ 3 & -1 \\end{smallmatrix}\\right]$. The inverse of $A^T = \\left[\\begin{smallmatrix} 1 & 3 \\\\ 2 & 5 \\end{smallmatrix}\\right]$ is indeed $\\left[\\begin{smallmatrix} -5 & 3 \\\\ 2 & -1 \\end{smallmatrix}\\right] = (A^{-1})^T$."],
      ["p","יש דמיון בין שחלוף להופכית: בשניהם הסדר של מכפלה מתהפך, $(AB)^T = B^T A^T$ ו-$(AB)^{-1} = B^{-1} A^{-1}$. המשפט אומר ששתי הפעולות מתחלפות.","Transpose and inverse both reverse the order of a product, as in $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1} A^{-1}$. The theorem shows that transposing and taking the inverse commute with each other."],
    ]},
    {id:"elementary", title:{"he":"טענה · שחלוף מטריצות אלמנטריות","en":"Claim · Transposing elementary matrices"}, ref:"6.9", blocks:[
      ["item","(1) המטריצות האלמנטריות של $R_i \\leftrightarrow R_k$ ושל $R_i \\to c R_i$ סימטריות.","(1) The elementary matrices for $R_i \\leftrightarrow R_k$ and $R_i \\to c R_i$ are symmetric."],
      ["item","(2) המשוחלפת של המטריצה האלמנטרית של $R_i \\to R_i + c R_k$ היא המטריצה האלמנטרית של $R_k \\to R_k + c R_i$.","(2) The transpose of the elementary matrix for $R_i \\to R_i + c R_k$ is the elementary matrix for $R_k \\to R_k + c R_i$."],
      ["p","בפרט, המשוחלפת של מטריצה אלמנטרית היא מטריצה אלמנטרית.","In particular, the transpose of an elementary matrix is elementary."],
    ]},
    {id:"elementary-proof", title:{"he":"מעקב אחרי המקדם שמחוץ לאלכסון","en":"Tracking the off-diagonal coefficient"}, blocks:[
      ["p","לפי התיאור משיעור 5: (1) המטריצה של $R_i \\leftrightarrow R_k$ היא $I_m$ עם $1$ במקומות $(i, k)$ ו-$(k, i)$ ו-$0$ במקומות $(i, i)$ ו-$(k, k)$, והמטריצה של $R_i \\to c R_i$ היא $I_m$ עם $c$ במקום $(i, i)$. שתיהן סימטריות. (2) המטריצה של $R_i \\to R_i + c R_k$ היא $I_m$ עם $c$ במקום $(i, k)$. בשחלוף, $c$ עובר למקום $(k, i)$, וזו המטריצה של $R_k \\to R_k + c R_i$. ∎","Using Lecture 5, (1) the matrix for $R_i \\leftrightarrow R_k$ is $I_m$ with $1$ at positions $(i, k)$ and $(k, i)$, and $0$ at positions $(i, i)$ and $(k, k)$. The matrix for $R_i \\to c R_i$ is $I_m$ with $c$ at position $(i, i)$. Both are symmetric. (2) The matrix for $R_i \\to R_i + c R_k$ is $I_m$ with $c$ at position $(i, k)$. Under transposition, $c$ moves to position $(k, i)$, giving the matrix for $R_k \\to R_k + c R_i$. ∎"],
    ]},
    {id:"combinations", title:{"he":"טענה · מכפלה כצירוף של עמודות או שורות","en":"Claim · A product as a combination of columns or rows"}, ref:"6.10", blocks:[
      ["p","תהי $A \\in \\Mat{m}{n}$. לכל $x \\in \\F^n$ ולכל $y \\in \\F^m$:","Let $A \\in \\Mat{m}{n}$. For every $x \\in \\F^n$ and every $y \\in \\F^m$ we have"],
      ["Ax = \\sum_{j=1}^{n} x_j \\, C_j(A), \\qquad y^T A = \\sum_{i=1}^{m} y_i \\, R_i(A)."],
    ]},
    {id:"combinations-proof", title:{"he":"הוכחה באמצעות הרכיבים","en":"Proof using coordinates"}, blocks:[
      ["p","הרכיב ה-$i$ של $\\sum_j x_j C_j(A)$ הוא $\\sum_j x_j a_{ij} = (Ax)_i$. השוויון השני הוא הטענה על שורות של מכפלה משיעור 5, עבור $y^T \\in M_{1 \\times m}(\\F)$. ∎","Coordinate $i$ of $\\sum_j x_j C_j(A)$ is $\\sum_j x_j a_{ij} = (Ax)_i$. The second identity is the row formula for a product from Lecture 5, applied to $y^T \\in M_{1 \\times m}(\\F)$. ∎"],
    ]},
    {id:"trivial", title:{"he":"צירוף לינארי והצירוף הטריוויאלי","en":"Linear combinations and the trivial combination"}, blocks:[
      ["p","ביטוי מהצורה $c_1 v_1 + \\dots + c_k v_k$ נקרא **צירוף לינארי** של $v_1, \\dots, v_k$. הצירוף **טריוויאלי** אם $c_1 = \\dots = c_k = 0$. לפי הטענה, $Ax$ הוא צירוף לינארי של העמודות של $A$, ו-$y^T A$ הוא צירוף לינארי של השורות של $A$.","An expression $c_1 v_1 + \\dots + c_k v_k$ is called a **linear combination** of $v_1, \\dots, v_k$. The combination is **trivial** if $c_1 = \\dots = c_k = 0$. By the claim, $Ax$ is a linear combination of the columns of $A$, and $y^T A$ is a linear combination of the rows of $A$."],
    ]},
    {id:"four-tests", title:{"he":"משפט · ארבעה תנאים שקולים להפיכות","en":"Theorem · Four equivalent invertibility tests"}, ref:"6.11", blocks:[
      ["p","תהי $A \\in \\Mat{n}{n}$. התנאים הבאים שקולים:","Let $A \\in \\Mat{n}{n}$. The following conditions are equivalent."],
      ["item","(1) $A$ הפיכה","(1) $A$ is invertible."],
      ["item","(2) $A^T$ הפיכה","(2) $A^T$ is invertible."],
      ["item","(3) הצירוף הלינארי היחיד של **העמודות** של $A$ ששווה ל-$0$ הוא הטריוויאלי","(3) The only linear combination of the **columns** of $A$ equal to $0$ is the trivial one."],
      ["item","(4) הצירוף הלינארי היחיד של **השורות** של $A$ ששווה ל-$0$ הוא הטריוויאלי.","(4) The only linear combination of the **rows** of $A$ equal to $0$ is the trivial one."],
    ]},
    {id:"four-proof", title:{"he":"קשר בין פתרון הומוגני למקדמי צירוף","en":"Homogeneous solutions as coefficients of relations"}, blocks:[
      ["p","$(1) \\Leftrightarrow (2)$ הוא המשפט הקודם. לפי הטענה, (3) אומר בדיוק ש-$S_0(A) = \\{0\\}$, ולכן $(1) \\Leftrightarrow (3)$ לפי המשפט משיעור 5. באותו אופן, $(2) \\Leftrightarrow S_0(A^T) = \\{0\\}$. לבסוף, לכל $y \\in \\F^n$:","The preceding theorem gives $(1) \\Leftrightarrow (2)$. By the claim, (3) says exactly that $S_0(A) = \\{0\\}$, so $(1) \\Leftrightarrow (3)$ by Lecture 5. Likewise, $(2) \\Leftrightarrow S_0(A^T) = \\{0\\}$. Finally, for every $y \\in \\F^n$,"],
      ["A^T y = 0 \\iff (A^T y)^T = 0 \\iff y^T A = 0 \\iff \\sum_{i=1}^{n} y_i \\, R_i(A) = 0,"],
      ["p","ולכן $S_0(A^T) = \\{0\\}$ שקול ל-(4). ∎","and thus $S_0(A^T) = \\{0\\}$ is equivalent to (4). ∎"],
    ]},
    {id:"dependency", title:{"he":"מטריצה שאינה הפיכה וקשר בין שורותיה","en":"A singular matrix and a relation among its rows"}, blocks:[
      ["p","למשל, המטריצה $A = \\left[\\begin{smallmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{smallmatrix}\\right] \\in M_{3 \\times 3}(\\R)$ אינה הפיכה, כי יש צירוף לא טריוויאלי של השורות ששווה ל-$0$:","For example, the matrix $A = \\left[\\begin{smallmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{smallmatrix}\\right] \\in M_{3 \\times 3}(\\R)$ is singular because its rows have a nontrivial combination equal to $0$."],
      ["R_1(A) - 2 R_2(A) + R_3(A) = \\begin{bmatrix} 1 - 8 + 7 & 2 - 10 + 8 & 3 - 12 + 9 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 & 0 \\end{bmatrix}."],
      ["p","לפי המשפט, יש גם צירוף לא טריוויאלי של העמודות ששווה ל-$0$, אף שלא רואים אותו מיד. (למשל $C_1(A) - 2 C_2(A) + C_3(A) = 0$.)","By the theorem, a nontrivial combination of the columns also equals $0$. For instance, $C_1(A) - 2 C_2(A) + C_3(A) = 0$."],
    ]},
  ]},
  {title:{"he":"פעולות עמודה אלמנטריות","en":"Elementary column operations"}, pages:[
    {id:"column-ops", title:{"he":"הגדרה · שלושת סוגי פעולות העמודה","en":"Definition · The three elementary column operations"}, ref:"6.12", blocks:[
      ["p","**פעולות עמודה אלמנטריות** על מטריצה עם $n$ עמודות הן:","The **elementary column operations** on a matrix with $n$ columns are the following."],
      {"columns":[{"he":"פעולת העמודה","en":"Column operation"},{"he":"מה משתנה במטריצה?","en":"What changes in the matrix?"}],"rows":[[{"he":"(I) $C_i \\leftrightarrow C_k$","en":"(I) $C_i \\leftrightarrow C_k$"},{"he":"החלפת העמודות $i$ ו-$k$","en":"Interchange columns $i$ and $k$."}],[{"he":"(II) $C_i \\to c \\, C_i$, כאשר $c \\neq 0$","en":"(II) $C_i \\to c \\, C_i$, with $c \\neq 0$"},{"he":"כפל העמודה $i$ בסקלר $c$","en":"Multiply column $i$ by the scalar $c$."}],[{"he":"(III) $C_i \\to C_i + c \\, C_k$, כאשר $k \\neq i$","en":"(III) $C_i \\to C_i + c \\, C_k$, with $k \\neq i$"},{"he":"הוספת $c$ פעמים העמודה $k$ לעמודה $i$.","en":"Add $c$ times column $k$ to column $i$."}]]},
    ]},
    {id:"star", title:{"he":"התאמה בין פעולת עמודה לפעולת שורה","en":"Matching a column operation to a row operation"}, blocks:[
      ["p","לכל פעולת עמודה $g$ נתאים את פעולת השורה $f$ ״מאותה צורה״ (כלומר, עם $R$ במקום $C$). העמודות של $A$ הן השורות של $A^T$ (משוחלפות), ולכן ביצוע $g$ על $A$ הוא כמו ביצוע $f$ על $A^T$ ושחלוף בחזרה:","To each column operation $g$ associate the row operation $f$ of the same form, using $R$ in place of $C$. The columns of $A$ are the rows of $A^T$ transposed. Thus applying $g$ to $A$ amounts to applying $f$ to $A^T$ and transposing back."],
      ["g(A) = \\big( f(A^T) \\big)^T. \\qquad(\\ast)"],
    ]},
    {id:"right-action", title:{"he":"משפט · פעולת עמודה ככפל מימין","en":"Theorem · Column operations as right multiplication"}, ref:"6.13", blocks:[
      ["p","תהי $g$ פעולת עמודה אלמנטרית על מטריצות עם $n$ עמודות. אז לכל $A \\in \\Mat{m}{n}$:","Let $g$ be an elementary column operation on matrices with $n$ columns. For every $A \\in \\Mat{m}{n}$ we have"],
      ["g(A) = A \\, g(I_n)."],
      ["p","כלומר, ביצוע פעולת עמודה אלמנטרית שקול לכפל **מימין** במטריצה $g(I_n)$.","An elementary column operation is thus multiplication **on the right** by $g(I_n)$."],
    ]},
    {id:"right-proof", title:{"he":"הוכחה בעזרת המשוואה המסומנת","en":"Proof using the marked equation"}, blocks:[
      ["p","לפי $(\\ast)$, לפי המשפט $f(B) = f(I_n) B$ משיעור 5 ולפי המשפט על שחלוף של מכפלה:","Using $(\\ast)$, the theorem $f(B) = f(I_n) B$ from Lecture 5, and the transpose of a product, we obtain"],
      ["g(A) = \\big( f(A^T) \\big)^T = \\big( f(I_n) A^T \\big)^T = A \\, f(I_n)^T."],
      ["p","מצד שני, לפי $(\\ast)$ עבור $A = I_n$: $g(I_n) = \\big( f(I_n^T) \\big)^T = f(I_n)^T$. לכן $g(A) = A \\, g(I_n)$. ∎","Applying $(\\ast)$ to $A = I_n$ gives $g(I_n) = \\big( f(I_n^T) \\big)^T = f(I_n)^T$. Consequently $g(A) = A \\, g(I_n)$. ∎"],
    ]},
    {id:"which-factor", title:{"he":"היכן נמצא המקדם במטריצה האלמנטרית?","en":"Where is the coefficient in the elementary matrix?"}, blocks:[
      ["p","**איזו מטריצה?** $g(I_n) = f(I_n)^T$ היא מטריצה אלמנטרית. עבור החלפה וכפל בסקלר זו אותה מטריצה כמו של פעולת השורה המתאימה. אבל עבור (III), המטריצה של $C_i \\to C_i + c \\, C_k$ היא $I_n$ עם $c$ במקום $(k, i)$, כלומר המטריצה של $R_k \\to R_k + c R_i$. האינדקסים מתחלפים!","**Which matrix?** The matrix $g(I_n) = f(I_n)^T$ is elementary. For a swap or a scaling it is the same matrix as for the corresponding row operation. For type (III), the matrix for $C_i \\to C_i + c \\, C_k$ is $I_n$ with $c$ at position $(k, i)$. This is the matrix for $R_k \\to R_k + c R_i$. The two indices exchange places."],
    ]},
    {id:"two-sides", title:{"he":"אותה מטריצה, משמאל ומימין","en":"The same matrix on the left and on the right"}, blocks:[
      ["p","למשל, תהי $E = \\left[\\begin{smallmatrix} 1 & 0 \\\\ 2 & 1 \\end{smallmatrix}\\right]$, המטריצה של $R_2 \\to R_2 + 2R_1$. אז:","For example, let $E = \\left[\\begin{smallmatrix} 1 & 0 \\\\ 2 & 1 \\end{smallmatrix}\\right]$ be the matrix for $R_2 \\to R_2 + 2R_1$. Then"],
      ["E \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} a & b \\\\ c + 2a & d + 2b \\end{bmatrix}, \\qquad \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} E = \\begin{bmatrix} a + 2b & b \\\\ c + 2d & d \\end{bmatrix}."],
      ["p","משמאל, $E$ מוסיפה פעמיים את השורה **הראשונה** לשורה **השנייה**. מימין, היא מוסיפה פעמיים את העמודה **השנייה** לעמודה **הראשונה** ($C_1 \\to C_1 + 2C_2$).","On the left, $E$ adds twice row **one** to row **two**. On the right, it adds twice column **two** to column **one** ($C_1 \\to C_1 + 2C_2$)."],
    ]},
    {id:"sequence", title:{"he":"מסקנה · סדרה של פעולות עמודה","en":"Corollary · A sequence of column operations"}, ref:"6.14", blocks:[
      ["p","אם $B$ מתקבלת מ-$A$ על ידי פעולות העמודה $g_1, \\dots, g_k$ (בסדר הזה), ו-$F_t = g_t(I_n)$, אז","If $B$ is obtained from $A$ by the column operations $g_1, \\dots, g_k$ in this order, and $F_t = g_t(I_n)$, then"],
      ["B = A \\, F_1 F_2 \\cdots F_k."],
    ]},
    {id:"sequence-proof", title:{"he":"הוכחת סדר הכפל","en":"Proof of the order of the factors"}, blocks:[
      ["p","באינדוקציה על $k$, כמו המסקנה המקבילה לפעולות שורה בשיעור 5. הפעם כל פעולה נוספת מוסיפה גורם **מימין**.","Induct on $k$ as for row operations in Lecture 5. Each additional operation appends its factor **on the right**."],
      ["p","לפעולה אחת קיבלנו $g_1(A)=AF_1$. אם אחרי $t$ פעולות התקבלה $B_t=AF_1\\cdots F_t$, הפעלת הפעולה הבאה נותנת את השוויון הבא.","For a single operation, $g_1(A)=AF_1$. Suppose $t$ operations give $B_t=AF_1\\cdots F_t$. Applying the next operation gives the following equality."],
      ["g_{t+1}(B_t)=B_t F_{t+1}=A F_1\\cdots F_t F_{t+1}.\\qquad\\blacksquare"],
    ]},
    {id:"equivalent", title:{"he":"הגדרה · שקילות עמודה","en":"Definition · Column equivalence"}, ref:"6.15", blocks:[
      ["p","$A, B \\in \\Mat{m}{n}$ **שקולות עמודה** אם אפשר לקבל את $B$ מ-$A$ על ידי מספר סופי של פעולות עמודה אלמנטריות.","Matrices $A, B \\in \\Mat{m}{n}$ are **column equivalent** if $B$ can be obtained from $A$ by finitely many elementary column operations."],
    ]},
    {id:"equivalence-test", title:{"he":"משפט · שקילות באמצעות גורם הפיך","en":"Theorem · Equivalence via an invertible factor"}, ref:"6.16", blocks:[
      ["p","יהיו $A, B \\in \\Mat{m}{n}$.","Let $A, B \\in \\Mat{m}{n}$."],
      ["item","(1) $A \\sim B$ (שקולות שורה) אם ורק אם קיימת $Q \\in \\Mat{m}{m}$ הפיכה כך ש-$B = QA$.","(1) $A \\sim B$ (row equivalence) if and only if there is an invertible $Q \\in \\Mat{m}{m}$ with $B = QA$."],
      ["item","(2) $A$ ו-$B$ שקולות עמודה אם ורק אם קיימת $P \\in \\Mat{n}{n}$ הפיכה כך ש-$B = AP$.","(2) $A$ and $B$ are column equivalent if and only if there is an invertible $P \\in \\Mat{n}{n}$ with $B = AP$."],
    ]},
    {id:"row-equivalence-proof", title:{"he":"הוכחת האפיון לשורות","en":"Proving the row characterization"}, blocks:[
      ["p","**(1)** אם $A \\sim B$, אז לפי המסקנה משיעור 5, $B = E_k \\cdots E_1 A$, כאשר $E_t$ מטריצות אלמנטריות. מטריצות אלמנטריות הפיכות, ולכן $Q = E_k \\cdots E_1$ הפיכה. בכיוון השני, אם $Q$ הפיכה, אז לפי המשפט משיעור 5 היא מכפלה של מטריצות אלמנטריות, $Q = E_k \\cdots E_1$. לכן $B = E_k \\cdots E_1 A$ מתקבלת מ-$A$ על ידי $k$ פעולות שורה.","**(1)** If $A \\sim B$, the corollary from Lecture 5 gives $B = E_k \\cdots E_1 A$ where the $E_t$ are elementary. Every elementary matrix is invertible, so $Q = E_k \\cdots E_1$ is invertible. Conversely, if $Q$ is invertible, the theorem from Lecture 5 factors it into elementary matrices, $Q = E_k \\cdots E_1$. Thus $B = E_k \\cdots E_1 A$ is obtained from $A$ by $k$ row operations."],
    ]},
    {id:"column-equivalence-proof", title:{"he":"הוכחת האפיון לעמודות","en":"Proving the column characterization"}, blocks:[
      ["p","**(2)** אם המטריצות שקולות עמודה, סדרת פעולות העמודה נותנת $B=AF_1\\cdots F_k$. נבחר $P=F_1\\cdots F_k$. זוהי מכפלה של מטריצות אלמנטריות, ולכן היא הפיכה.","**(2)** If the matrices are column equivalent, the column operations give $B=AF_1\\cdots F_k$. Choose $P=F_1\\cdots F_k$. As a product of elementary matrices it is invertible."],
      ["p","בכיוון ההפוך מפרקים את $P$ ההפיכה לגורמים אלמנטריים. כל גורם הוא $g(I_n)$ לפעולת עמודה $g$ מתאימה. מפעילים את הפעולות על המטריצה הנתונה לפי סדר הגורמים ומקבלים את המטריצה המבוקשת. ∎","Conversely, factor the invertible $P$ into elementary matrices. Each factor equals $g(I_n)$ for a suitable column operation $g$. Applying these operations in factor order takes the original matrix to the required matrix. ∎"],
    ]},
  ]},
  {title:{"he":"מציאת הופכית בפעולות עמודה","en":"Finding an inverse by column operations"}, pages:[
    {id:"column-inverse", title:{"he":"טענה · אותן פעולות נותנות את ההופכית","en":"Claim · The same operations give the inverse"}, ref:"6.17", blocks:[
      ["p","תהי $A \\in \\Mat{n}{n}$. אם פעולות העמודה $g_1, \\dots, g_k$ מעבירות את $A$ ל-$I_n$, אז $A$ הפיכה, ואותן פעולות מעבירות את $I_n$ ל-$A^{-1}$.","Let $A \\in \\Mat{n}{n}$. If column operations $g_1, \\dots, g_k$ take $A$ to $I_n$, then $A$ is invertible, and the same operations take $I_n$ to $A^{-1}$."],
    ]},
    {id:"column-inverse-proof", title:{"he":"הוכחה בעזרת הופכית מצד אחד","en":"Proof using a one-sided inverse"}, blocks:[
      ["p","נסמן $P = F_1 \\cdots F_k$, כאשר $F_t = g_t(I_n)$. לפי המסקנה, $AP = I_n$. $A$ ו-$P$ ריבועיות, ולכן לפי המשפט משיעור 5, $A$ הפיכה ו-$P = A^{-1}$. לפי המסקנה עבור $I_n$, אותן פעולות מעבירות את $I_n$ ל-$I_n P = P = A^{-1}$. ∎","Put $P = F_1 \\cdots F_k$ where $F_t = g_t(I_n)$. The corollary gives $AP = I_n$. Since $A$ and $P$ are both square, the theorem from Lecture 5 shows that $A$ is invertible and $P = A^{-1}$. Applying the corollary to $I_n$, the same operations take $I_n$ to $I_n P = P = A^{-1}$. ∎"],
    ]},
    {id:"algorithm", title:{"he":"כתיבת מטריצת היחידה מתחת למטריצה הנתונה","en":"Stacking the identity below the matrix"}, blocks:[
      ["p","**האלגוריתם.** כותבים את $I_n$ **מתחת** ל-$A$, ומבצעים פעולות עמודה על המטריצה $\\left[\\begin{smallmatrix} A \\\\ I_n \\end{smallmatrix}\\right] \\in M_{2n \\times n}(\\F)$ עד שבחלק העליון מתקבלת $I_n$. אז בחלק התחתון מופיעה $A^{-1}$. למשל, עבור $A = \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 5 \\end{smallmatrix}\\right]$:","**Algorithm.** Place $I_n$ **below** $A$ and apply column operations to $\\left[\\begin{smallmatrix} A \\\\ I_n \\end{smallmatrix}\\right] \\in M_{2n \\times n}(\\F)$ until the upper block becomes $I_n$. The lower block then contains $A^{-1}$. For example, take $A = \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 5 \\end{smallmatrix}\\right]$."],
    ]},
    {id:"inverse-work", title:{"he":"מציאת ההופכית שלב אחר שלב","en":"Finding the inverse step by step"}, blocks:[
      ["\\begin{bmatrix} 1 & 2 \\\\ 3 & 5 \\\\ \\hline 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\op{C_2 \\to C_2 - 2C_1} \\begin{bmatrix} 1 & 0 \\\\ 3 & -1 \\\\ \\hline 1 & -2 \\\\ 0 & 1 \\end{bmatrix} \\op{C_2 \\to -C_2} \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\\\ \\hline 1 & 2 \\\\ 0 & -1 \\end{bmatrix} \\op{C_1 \\to C_1 - 3C_2} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ \\hline -5 & 2 \\\\ 3 & -1 \\end{bmatrix},"],
      ["p","ואכן $A^{-1} = \\left[\\begin{smallmatrix} -5 & 2 \\\\ 3 & -1 \\end{smallmatrix}\\right]$, כמו בדוגמה הקודמת.","Indeed $A^{-1} = \\left[\\begin{smallmatrix} -5 & 2 \\\\ 3 & -1 \\end{smallmatrix}\\right]$, as in the earlier example."],
    ]},
    {id:"tracking", title:{"he":"אחרי אילו גורמים עוקבים?","en":"Which factors must we track?"}, blocks:[
      ["p","אסור לערבב: באלגוריתם עם $[A \\mid I_n]$ משיעור 5 משתמשים רק בפעולות **שורה**, ובאלגוריתם עם $\\left[\\begin{smallmatrix} A \\\\ I_n \\end{smallmatrix}\\right]$ רק בפעולות **עמודה**. (אם מבצעים גם וגם ומגיעים ל-$QAP = I_n$, אז $A^{-1} = PQ$, אבל צריך לעקוב אחרי $Q$ ואחרי $P$ בנפרד.)","In the Lecture 5 algorithm with $[A \\mid I_n]$, use only **row** operations. For $\\left[\\begin{smallmatrix} A \\\\ I_n \\end{smallmatrix}\\right]$ use only **column** operations. If both are used and $QAP = I_n$ is reached, then $A^{-1} = PQ$, but $Q$ and $P$ must be tracked separately."],
    ]},
  ]},
  {title:{"he":"צורה קנונית לפעולות שורה ועמודה","en":"Normal form under row and column operations"}, pages:[
    {id:"normal", title:{"he":"משפט · בלוק יחידה ובלוקי אפסים","en":"Theorem · An identity block and zero blocks"}, ref:"6.18", blocks:[
      ["p","תהי $A \\in \\Mat{m}{n}$, ויהי $r$ מספר האיברים המובילים בצורה המדורגת הקנונית של $A$. אז קיימות $Q \\in \\Mat{m}{m}$ ו-$P \\in \\Mat{n}{n}$ הפיכות כך ש-","Let $A \\in \\Mat{m}{n}$ and let $r$ be the number of leading entries in the reduced row echelon form of $A$. There exist invertible matrices $Q \\in \\Mat{m}{m}$ and $P \\in \\Mat{n}{n}$ such that"],
      ["QAP = \\begin{bmatrix} I_r & 0 \\\\ 0 & 0 \\end{bmatrix},"],
      ["p","כלומר המטריצה שבה $(QAP)_{ii} = 1$ עבור $1 \\leq i \\leq r$, ושאר האיברים $0$.","That is, $(QAP)_{ii} = 1$ for $1 \\leq i \\leq r$, and every other entry is $0$."],
    ]},
    {id:"reduce", title:{"he":"תחילת ההוכחה בדירוג שורות","en":"Starting the proof with row reduction"}, blocks:[
      ["p","תהי $R$ הצורה המדורגת הקנונית של $A$, עם עמודות מובילות $j_1 < \\dots < j_r$, ונסמן $J = \\{j_1, \\dots, j_r\\}$. לפי המשפט על שקילות שורה, $R = QA$ עבור $Q$ הפיכה. נמשיך עם פעולות עמודה על $R$.","Let $R$ be the reduced row echelon form of $A$, with pivot columns $j_1 < \\dots < j_r$, and put $J = \\{j_1, \\dots, j_r\\}$. By the row-equivalence theorem, $R = QA$ for some invertible $Q$. Now perform column operations on $R$."],
    ]},
    {id:"clear", title:{"he":"ניקוי העמודות החופשיות","en":"Clearing the free columns"}, blocks:[
      ["p","**שלב 1: ניקוי השורות.** העמודה $j_i$ של $R$ היא $e_i$. לכל $1 \\leq i \\leq r$ ולכל $j \\notin J$ עם $r_{ij} \\neq 0$, נבצע $C_j \\to C_j - r_{ij} \\, C_{j_i}$. הפעולה מחסרת $r_{ij} e_i$ מהעמודה $j$: היא מאפסת את האיבר $(i, j)$ ולא משנה אף איבר אחר. העמודות המובילות לא משתנות לאורך השלב. בסופו, העמודה $j_i$ היא $e_i$ לכל $i \\leq r$, ושאר העמודות הן $0$.","**Step 1. Clear the rows.** Column $j_i$ of $R$ is $e_i$. For each $1 \\leq i \\leq r$ and each $j \\notin J$ with $r_{ij} \\neq 0$, perform $C_j \\to C_j - r_{ij} \\, C_{j_i}$. This subtracts $r_{ij} e_i$ from column $j$, clearing entry $(i, j)$ and preserving every other entry. The pivot columns are unchanged throughout. At the end, column $j_i$ is $e_i$ for every $i \\leq r$, and every other column is $0$."],
    ]},
    {id:"reorder", title:{"he":"העברת עמודות היחידה שמאלה","en":"Moving the unit columns to the left"}, blocks:[
      ["p","**שלב 2: סידור העמודות.** בעזרת החלפות עמודות מעבירים את העמודות $j_1, \\dots, j_r$ למקומות $1, \\dots, r$. מקבלים את המטריצה $\\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$.","**Step 2. Reorder the columns.** Swap columns to move columns $j_1, \\dots, j_r$ to positions $1, \\dots, r$. This yields $\\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$."],
    ]},
    {id:"normal-conclusion", title:{"he":"קיום הגורמים ההפיכים","en":"Existence of invertible factors"}, blocks:[
      ["p","לפי המשפט על שקילות עמודה, יש $P$ הפיכה כך ש-$RP = \\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$, כלומר $QAP = \\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$. ∎","By the column-equivalence theorem, there is an invertible $P$ with $RP = \\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$. Hence $QAP = \\left[\\begin{smallmatrix} I_r & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$. ∎"],
    ]},
    {id:"normal-example", title:{"he":"דוגמה עם שתי עמודות מובילות","en":"A worked example with two pivot columns"}, blocks:[
      ["p","למשל, עבור $R = \\left[\\begin{smallmatrix} 1 & 2 & 0 & 3 \\\\ 0 & 0 & 1 & 4 \\end{smallmatrix}\\right]$ (כאן $J = \\{1, 3\\}$ ו-$r = 2$):","For example, take $R = \\left[\\begin{smallmatrix} 1 & 2 & 0 & 3 \\\\ 0 & 0 & 1 & 4 \\end{smallmatrix}\\right]$. Here $J = \\{1, 3\\}$ and $r = 2$."],
      ["R \\xrightarrow[\\;C_4 \\to C_4 - 3C_1\\;]{\\;C_2 \\to C_2 - 2C_1\\;} \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 4 \\end{bmatrix} \\op{C_4 \\to C_4 - 4C_3} \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix} \\op{C_2 \\leftrightarrow C_3} \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}."],
    ]},
    {id:"rank", title:{"he":"מספר האיברים המובילים והדרגה","en":"Pivot count and rank"}, blocks:[
      ["p","בהמשך הקורס נראה שאם $QAP = \\left[\\begin{smallmatrix} I_s & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$ עבור $Q, P$ הפיכות כלשהן, אז בהכרח $s = r$. המספר $r$ ייקרא **הדרגה** של $A$.","Later we will prove that if $QAP = \\left[\\begin{smallmatrix} I_s & 0 \\\\ 0 & 0 \\end{smallmatrix}\\right]$ for any invertible $Q, P$, then necessarily $s = r$. The number $r$ is the **rank** of $A$."],
    ]},
  ]},
  {title:{"he":"עקבה","en":"Trace"}, pages:[
    {id:"trace", title:{"he":"הגדרה · עקבה של מטריצה ריבועית","en":"Definition · Trace of a square matrix"}, ref:"6.19", blocks:[
      ["p","תהי $A \\in \\Mat{n}{n}$. **העקבה** של $A$ היא סכום האיברים באלכסון שלה:","Let $A \\in \\Mat{n}{n}$. The **trace** of $A$ is the sum of its diagonal entries."],
      ["\\Tr(A) := \\sum_{i=1}^{n} a_{ii} = a_{11} + a_{22} + \\dots + a_{nn}."],
    ]},
    {id:"identity-trace", title:{"he":"עקבת מטריצת היחידה בשדות שונים","en":"The trace of the identity over different fields"}, blocks:[
      ["p","למשל $\\Tr \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 4 \\end{smallmatrix}\\right] = 1 + 4 = 5$, ו-$\\Tr(I_n) = n \\cdot \\oF$. שימו לב: מעל $\\Zn{p}$ מתקיים $\\Tr(I_p) = p \\cdot 1 = 0$.","For example, $\\Tr \\left[\\begin{smallmatrix} 1 & 2 \\\\ 3 & 4 \\end{smallmatrix}\\right] = 1 + 4 = 5$, and $\\Tr(I_n) = n \\cdot \\oF$. In particular, over $\\Zn{p}$ we have $\\Tr(I_p) = p \\cdot 1 = 0$."],
    ]},
    {id:"trace-laws", title:{"he":"טענה · חוקי החשבון של העקבה","en":"Claim · Trace identities"}, ref:"6.20", blocks:[
      ["p","לכל $A, B \\in \\Mat{n}{n}$ ולכל $\\alpha \\in \\F$:","For every $A, B \\in \\Mat{n}{n}$ and every $\\alpha \\in \\F$ we have"],
      ["\\Tr(A + B) = \\Tr(A) + \\Tr(B), \\qquad \\Tr(\\alpha A) = \\alpha \\Tr(A), \\qquad \\Tr(A^T) = \\Tr(A)."],
    ]},
    {id:"trace-laws-proof", title:{"he":"הוכחת הלינאריות והשמירה בשחלוף","en":"Proof of linearity and transpose invariance"}, blocks:[
      ["p","$\\Tr(A + B) = \\sum_i (a_{ii} + b_{ii}) = \\sum_i a_{ii} + \\sum_i b_{ii}$, ובאותו אופן $\\Tr(\\alpha A) = \\sum_i \\alpha a_{ii} = \\alpha \\sum_i a_{ii}$. לבסוף, $A$ ו-$A^T$ שוות על האלכסון: $(A^T)_{ii} = a_{ii}$. ∎","We have $\\Tr(A + B) = \\sum_i (a_{ii} + b_{ii}) = \\sum_i a_{ii} + \\sum_i b_{ii}$ and similarly $\\Tr(\\alpha A) = \\sum_i \\alpha a_{ii} = \\alpha \\sum_i a_{ii}$. Finally, $A$ and $A^T$ agree on the diagonal since $(A^T)_{ii} = a_{ii}$. ∎"],
    ]},
    {id:"nonmultiplicative", title:{"he":"דוגמה נגדית לכפליות","en":"A counterexample to multiplicativity"}, blocks:[
      ["p","העקבה **אינה** כפלית: למשל מעל $\\R$, $\\Tr(I_2 I_2) = 2$, ואילו $\\Tr(I_2) \\Tr(I_2) = 4$.","Trace is **not multiplicative**. Over $\\R$, for instance, $\\Tr(I_2 I_2) = 2$ whereas $\\Tr(I_2) \\Tr(I_2) = 4$."],
    ]},
    {id:"trace-product", title:{"he":"משפט · עקבות של מכפלות בשני הסדרים","en":"Theorem · Traces of products in opposite orders"}, ref:"6.21", blocks:[
      ["p","יהיו $A \\in \\Mat{m}{n}$ ו-$B \\in \\Mat{n}{m}$. אז","Let $A \\in \\Mat{m}{n}$ and $B \\in \\Mat{n}{m}$. Then"],
      ["\\Tr(AB) = \\Tr(BA)."],
      ["p","שימו לב ש-$AB \\in \\Mat{m}{m}$ ו-$BA \\in \\Mat{n}{n}$, כך שהמטריצות יכולות להיות אפילו מסדרים שונים.","Here $AB \\in \\Mat{m}{m}$ and $BA \\in \\Mat{n}{n}$, so the two matrices may even have different sizes."],
    ]},
    {id:"trace-product-proof", title:{"he":"הוכחה בעזרת סכום כפול","en":"Proof using a double sum"}, blocks:[
      ["\\Tr(AB) = \\sum_{i=1}^{m} (AB)_{ii} = \\sum_{i=1}^{m} \\sum_{l=1}^{n} a_{il} \\, b_{li} = \\sum_{l=1}^{n} \\sum_{i=1}^{m} b_{li} \\, a_{il} = \\sum_{l=1}^{n} (BA)_{ll} = \\Tr(BA)."],
      ["p","במעבר האמצעי החלפנו את סדר הסכימה (אלה אותם $mn$ מחוברים) ואת סדר הגורמים בכל מחובר (הכפל בשדה חילופי). ∎","The middle equality changes the order of summation, since both sums have the same $mn$ terms, and exchanges the two scalar factors in each term by commutativity of the field. ∎"],
    ]},
    {id:"trace-example", title:{"he":"עקבות של מטריצות מסדרים שונים","en":"Traces of matrices of different sizes"}, blocks:[
      ["p","למשל, עבור $A = \\left[\\begin{smallmatrix} 1 & 2 & 3 \\end{smallmatrix}\\right]$ ו-$B = \\left[\\begin{smallmatrix} 4 \\\\ 5 \\\\ 6 \\end{smallmatrix}\\right]$: $AB = \\left[ 32 \\right]$, ו-$BA$ היא מטריצה $3 \\times 3$ שבאלכסון שלה $4, 10, 18$. בשני המקרים העקבה היא $32$.","For $A = \\left[\\begin{smallmatrix} 1 & 2 & 3 \\end{smallmatrix}\\right]$ and $B = \\left[\\begin{smallmatrix} 4 \\\\ 5 \\\\ 6 \\end{smallmatrix}\\right]$, the product $AB = \\left[ 32 \\right]$ has one entry, while $BA$ is a $3 \\times 3$ matrix with diagonal entries $4, 10, 18$. Both traces equal $32$."],
    ]},
    {id:"cyclic", title:{"he":"מסקנה · סיבוב מעגלי ושינוי על ידי מטריצה הפיכה","en":"Corollary · Cyclic rotation and conjugation"}, ref:"6.22", blocks:[
      ["item","(1) לכל $A, B, C$ שהמכפלות בהן מוגדרות ו-$ABC$ ריבועית: $\\Tr(ABC) = \\Tr(BCA) = \\Tr(CAB)$.","(1) For $A, B, C$ with defined products and $ABC$ square, $\\Tr(ABC) = \\Tr(BCA) = \\Tr(CAB)$."],
      ["item","(2) לכל $A \\in \\Mat{n}{n}$ ולכל $P \\in \\Mat{n}{n}$ הפיכה: $\\Tr(P^{-1} A P) = \\Tr(A)$.","(2) For every $A \\in \\Mat{n}{n}$ and every invertible $P \\in \\Mat{n}{n}$, $\\Tr(P^{-1} A P) = \\Tr(A)$."],
    ]},
    {id:"cyclic-proof", title:{"he":"הוכחת השוויון בסיבוב מעגלי","en":"Proof of cyclic invariance"}, blocks:[
      ["p","**(1)** לפי המשפט עם $A$ ו-$BC$: $\\Tr(A(BC)) = \\Tr((BC)A)$. שוב לפי המשפט, עם $B$ ו-$CA$: $\\Tr(B(CA)) = \\Tr((CA)B)$.","**(1)** Apply the theorem to $A$ and $BC$ to obtain $\\Tr(A(BC)) = \\Tr((BC)A)$. Apply it again to $B$ and $CA$ to obtain $\\Tr(B(CA)) = \\Tr((CA)B)$."],
    ]},
    {id:"conjugation-proof", title:{"he":"הוכחת השוויון עבור גורמים הופכיים","en":"Proof of invariance under conjugation"}, blocks:[
      ["p","**(2)** לפי המשפט עם $P^{-1}$ ו-$AP$: $\\Tr(P^{-1}(AP)) = \\Tr((AP)P^{-1}) = \\Tr(A)$. ∎","**(2)** Applying the theorem to $P^{-1}$ and $AP$ gives $\\Tr(P^{-1}(AP)) = \\Tr((AP)P^{-1}) = \\Tr(A)$. ∎"],
    ]},
    {id:"permutation", title:{"he":"החלפה שאינה סיבוב מעגלי","en":"A permutation that is not a cyclic rotation"}, blocks:[
      ["p","מותר רק לסובב את הגורמים באופן מעגלי, ולא לסדר אותם מחדש כרצוננו. למשל, עבור","Cyclic rotations preserve trace. An arbitrary rearrangement can change it. For example, take"],
      ["A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}, \\qquad C = \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}"],
      ["p","מתקיים $ABC = A$, ולכן $\\Tr(ABC) = 1$. לעומת זאת $BA = 0$, ולכן $\\Tr(BAC) = 0$.","We have $ABC = A$, hence $\\Tr(ABC) = 1$. On the other hand, $BA = 0$, hence $\\Tr(BAC) = 0$."],
    ]},
    {id:"commutator", title:{"he":"טענה · מתי ההפרש של שתי המכפלות אינו מטריצת היחידה?","en":"Claim · When is the difference of products never the identity?"}, ref:"6.23", blocks:[
      ["p","נניח ש-$n \\cdot \\oF \\neq \\zF$ (למשל $\\F = \\R$, או $\\F = \\Zn{p}$ עם $p \\nmid n$). אז אין מטריצות $A, B \\in \\Mat{n}{n}$ כך ש-$AB - BA = I_n$.","Assume $n \\cdot \\oF \\neq \\zF$, for example $\\F = \\R$, or $\\F = \\Zn{p}$ with $p \\nmid n$. Then there are no matrices $A, B \\in \\Mat{n}{n}$ satisfying $AB - BA = I_n$."],
    ]},
    {id:"commutator-proof", title:{"he":"סתירה באמצעות העקבה","en":"A contradiction using trace"}, blocks:[
      ["p","אם $AB - BA = I_n$, אז לפי הטענה ולפי המשפט","Suppose $AB - BA = I_n$. The trace identities give"],
      ["n \\cdot \\oF = \\Tr(I_n) = \\Tr(AB - BA) = \\Tr(AB) - \\Tr(BA) = \\zF,"],
      ["p","בסתירה להנחה. ∎","contradicting the assumption. ∎"],
    ]},
    {id:"mod-two", title:{"he":"דוגמה נגדית מעל שדה בן שני איברים","en":"A counterexample over the field of two elements"}, blocks:[
      ["p","**ההנחה הכרחית.** מעל $\\Zn{2}$, עם $n = 2$, ניקח $A = \\left[\\begin{smallmatrix} 0 & 1 \\\\ 0 & 0 \\end{smallmatrix}\\right]$ ו-$B = \\left[\\begin{smallmatrix} 0 & 0 \\\\ 1 & 0 \\end{smallmatrix}\\right]$. אז","**The assumption is essential.** Over $\\Zn{2}$, with $n = 2$, take $A = \\left[\\begin{smallmatrix} 0 & 1 \\\\ 0 & 0 \\end{smallmatrix}\\right]$ and $B = \\left[\\begin{smallmatrix} 0 & 0 \\\\ 1 & 0 \\end{smallmatrix}\\right]$. Then"],
      ["AB - BA = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} - \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix} = I_2,"],
      ["p","כי ב-$\\Zn{2}$ מתקיים $-1 = 1$.","because in $\\Zn{2}$ we have $-1 = 1$."],
    ]},
    {id:"squares", title:{"he":"טענה · עקבה כסכום ריבועים מעל הממשיים","en":"Claim · Trace as a sum of squares over the reals"}, ref:"6.24", blocks:[
      ["p","תהי $A \\in M_{m \\times n}(\\R)$. אז $\\Tr(A^T A) = \\sum_{i=1}^{m} \\sum_{j=1}^{n} a_{ij}^2$. בפרט, אם $A^T A = 0$, אז $A = 0$.","Let $A \\in M_{m \\times n}(\\R)$. Then $\\Tr(A^T A) = \\sum_{i=1}^{m} \\sum_{j=1}^{n} a_{ij}^2$. In particular, if $A^T A = 0$ then $A = 0$."],
    ]},
    {id:"squares-proof", title:{"he":"מהאלכסון לאיברי המטריצה","en":"From diagonal entries to all entries of the matrix"}, blocks:[
      ["p","לכל $1 \\leq j \\leq n$, $(A^T A)_{jj} = \\sum_{i=1}^{m} (A^T)_{ji} \\, a_{ij} = \\sum_{i=1}^{m} a_{ij}^2$. סוכמים על $j$ ומקבלים את הנוסחה. אם $A^T A = 0$, אז סכום הריבועים של כל האיברים של $A$ הוא $0$. מעל $\\R$ ריבועים אינם שליליים, ולכן כל $a_{ij} = 0$. ∎","For each $1 \\leq j \\leq n$, $(A^T A)_{jj} = \\sum_{i=1}^{m} (A^T)_{ji} \\, a_{ij} = \\sum_{i=1}^{m} a_{ij}^2$. Sum over $j$ to obtain the formula. If $A^T A = 0$, the sum of the squares of all entries of $A$ is $0$. Over $\\R$ squares are nonnegative, so every $a_{ij} = 0$. ∎"],
    ]},
    {id:"fields", title:{"he":"דוגמאות מעל המרוכבים ומעל שדה בן שני איברים","en":"Examples over the complex numbers and the two-element field"}, blocks:[
      ["p","גם כאן השדה חשוב. מעל $\\C$, עבור $A = \\left[\\begin{smallmatrix} 1 & i \\end{smallmatrix}\\right]$, מתקיים $A^T A = \\left[\\begin{smallmatrix} 1 & i \\\\ i & -1 \\end{smallmatrix}\\right]$, שהעקבה שלה $0$, אף ש-$A \\neq 0$. מעל $\\Zn{2}$, עבור $A = \\left[\\begin{smallmatrix} 1 & 1 \\end{smallmatrix}\\right]$, מתקיים $\\Tr(A^T A) = 1 + 1 = 0$.","The field matters here too. Over $\\C$, take $A = \\left[\\begin{smallmatrix} 1 & i \\end{smallmatrix}\\right]$. Then $A^T A = \\left[\\begin{smallmatrix} 1 & i \\\\ i & -1 \\end{smallmatrix}\\right]$ has trace $0$ although $A \\neq 0$. Over $\\Zn{2}$, taking $A = \\left[\\begin{smallmatrix} 1 & 1 \\end{smallmatrix}\\right]$ gives $\\Tr(A^T A) = 1 + 1 = 0$."],
      ["p","בשתי הדוגמאות האלה העקבה מתאפסת. גם למסקנה על מטריצת האפס יש דוגמה נגדית מעל המרוכבים: אם נבחר עמודה $v=\\begin{bmatrix}1\\\\i\\end{bmatrix}$, אז $v^T v=[1+i^2]=[0]$ אף ש-$v\\ne0$.","Both examples have zero trace. For a counterexample to the zero-matrix implication over the complex numbers, take the column $v=\\begin{bmatrix}1\\\\i\\end{bmatrix}$. Then $v^T v=[1+i^2]=[0]$ although $v\\ne0$."],
    ]},
  ]},
  {title:{"he":"סיכום השיעור","en":"Lesson review"}, pages:[
    {id:"review", title:{"he":"שחלוף, פעולות עמודה ועקבה","en":"Transpose, column operations and trace"}, blocks:[
      ["p","בשחלוף מכפלה מתהפך סדר הגורמים: $(AB)^T=B^T A^T$. מכאן קיבלנו את חוקי הסימטריה, את הקשר בין ההופכיות של מטריצה ושל המשוחלפת שלה, ואת האפיון של הפיכות באמצעות השורות והעמודות.","Transposing a product reverses the factor order: $(AB)^T=B^T A^T$. This gave symmetry laws, the connection between the inverses of a matrix and its transpose, and tests for invertibility using rows and columns."],
      ["p","פעולות שורה מיוצגות בכפל משמאל, ופעולות עמודה בכפל מימין. השילוב שלהן נותן את הצורה הקנונית. העקבה נשמרת בשחלוף ובסיבוב מעגלי של גורמי מכפלה, והמסקנות שמסיקים מעקבה אפס תלויות בשדה.","Row operations multiply on the left and column operations on the right. Together they give normal form. Trace is invariant under transposition and cyclic rotation of factors. What zero trace implies depends on the field."],
    ]},
  ]},
];
