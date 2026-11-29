// All six sections of lecture 5 in course-summary.tex. Dollar-delimited expressions are inline math.
export const chapters = [
  {title:{"he": "כפל מטריצות", "en": "Matrix multiplication"}, pages:[
    {id:"introduction", title:{"he": "השדה והסימונים בשיעור", "en": "The field and notation"}, blocks:[
      ["p", "סיכום מוקלד של השיעור. לאורך כל השיעור $\\F$ הוא שדה. כמו בשיעור 4, לא ננמק כל מעבר באקסיומות השדה.", "Throughout this lecture $\\F$ is a field. As in Lecture 4, we use the field laws without citing each axiom at every step."],
    ]},
    {id:"notation", title:{"he": "הגדרה · שורה, עמודה ווקטורי יחידה", "en": "Definition · Rows, columns and unit vectors"}, ref:"5.1", blocks:[
      ["p", "**(סימונים)** עבור $A \\in \\Mat{m}{n}$:", "**Notation.** For $A \\in \\Mat{m}{n}$ we use the following symbols."],
      ["item", "$R_i(A) \\in M_{1 \\times n}(\\F)$ היא השורה ה-$i$ של $A$, ו-$C_j(A) \\in \\F^m$ היא העמודה ה-$j$ של $A$.", "$R_i(A) \\in M_{1 \\times n}(\\F)$ is row $i$ of $A$, and $C_j(A) \\in \\F^m$ is column $j$ of $A$."],
      ["item", "$\\varepsilon_l \\in M_{1 \\times m}(\\F)$ היא מטריצת השורה שבמקום ה-$l$ שלה יש $1$ ובשאר המקומות $0$, ו-$e_j \\in \\F^n$ היא העמודה שברכיב ה-$j$ שלה יש $1$ ובשאר הרכיבים $0$.", "$\\varepsilon_l \\in M_{1 \\times m}(\\F)$ is the row with $1$ in position $l$ and $0$ elsewhere. Likewise, $e_j \\in \\F^n$ is the column with $1$ in position $j$ and $0$ elsewhere."],
    ]},
    {id:"product", title:{"he": "הגדרה · הגדרת כפל מטריצות", "en": "Definition · The matrix product"}, ref:"5.2", blocks:[
      ["p", "יהיו $A \\in \\Mat{m}{n}$ ו-$B \\in \\Mat{n}{k}$. **המכפלה** $AB \\in \\Mat{m}{k}$ היא המטריצה שאיבריה", "Let $A \\in \\Mat{m}{n}$ and $B \\in \\Mat{n}{k}$. Their **product** $AB \\in \\Mat{m}{k}$ is the matrix with entries"],
      ["(AB)_{ij} := \\sum_{l=1}^{n} a_{il} \\, b_{lj} = a_{i1} b_{1j} + a_{i2} b_{2j} + \\dots + a_{in} b_{nj}, \\qquad 1 \\leq i \\leq m, \\ \\ 1 \\leq j \\leq k."],
    ]},
    {id:"dimensions", title:{"he": "מתי המכפלה מוגדרת?", "en": "When is a product defined?"}, blocks:[
      ["item", "המכפלה מוגדרת רק כאשר **מספר העמודות של $A$ שווה למספר השורות של $B$**. הסדר של התוצאה: מספר השורות של $A$ על מספר העמודות של $B$.", "The product is defined precisely when **the number of columns of $A$ equals the number of rows of $B$**. Its dimensions are the number of rows of $A$ by the number of columns of $B$."],
      ["item", "האיבר $(AB)_{ij}$ מתקבל מהשורה ה-$i$ של $A$ ומהעמודה ה-$j$ של $B$: כופלים איבר-איבר ומחברים.", "To find entry $(AB)_{ij}$, take row $i$ of $A$ and column $j$ of $B$, multiply corresponding entries and add."],
      ["item", "אם נחשוב על $x \\in \\F^n$ כעל מטריצה מסדר $n \\times 1$, אז $Ax$ במובן של כפל מטריצות הוא בדיוק $Ax$ משיעור 3.", "Viewing $x \\in \\F^n$ as a matrix of size $n \\times 1$, its matrix product $Ax$ is precisely the matrix-vector product $Ax$ from Lecture 3."],
    ]},
    {id:"product-example", title:{"he": "דוגמה מעל הממשיים", "en": "A product over the reals"}, blocks:[
      ["p", "למשל, מעל $\\R$:", "For example, over $\\R$ we obtain"],
      ["A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 0 & 3 & 1 \\end{bmatrix}, \\quad B = \\begin{bmatrix} 2 & 1 \\\\ 1 & 0 \\\\ 0 & 4 \\end{bmatrix}, \\qquad AB = \\begin{bmatrix} 2 - 1 + 0 & 1 + 0 + 8 \\\\ 0 + 3 + 0 & 0 + 0 + 4 \\end{bmatrix} = \\begin{bmatrix} 1 & 9 \\\\ 3 & 4 \\end{bmatrix},"],
      ["BA = \\begin{bmatrix} 2 & 1 & 5 \\\\ 1 & -1 & 2 \\\\ 0 & 12 & 4 \\end{bmatrix}."],
    ]},
    {id:"order", title:{"he": "סדר הגורמים ומחלקי אפס", "en": "Factor order and zero divisors"}, blocks:[
      ["p", "כאן $AB \\in M_{2 \\times 2}(\\R)$ ו-$BA \\in M_{3 \\times 3}(\\R)$. גם למטריצות ריבועיות בדרך כלל $AB \\neq BA$:", "Here $AB \\in M_{2 \\times 2}(\\R)$ and $BA \\in M_{3 \\times 3}(\\R)$. Even for square matrices we generally have $AB \\neq BA$, as the following products show."],
      ["\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}, \\qquad \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}."],
      ["p", "כפל מטריצות **אינו** חילופי. גם \"אין מחלקי אפס\" לא נכון כאן: עבור $N = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ מתקיים $NN = 0$, אף ש-$N \\neq 0$.", "Matrix multiplication is **noncommutative**. Nonzero matrices can also have zero product. For $N = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ we have $NN = 0$ although $N \\neq 0$."],
    ]},
    {id:"rows-columns", title:{"he": "טענה · העמודות והשורות של מכפלה", "en": "Claim · Columns and rows of a product"}, ref:"5.3", blocks:[
      ["p", "יהיו $A \\in \\Mat{m}{n}$ ו-$B \\in \\Mat{n}{k}$. אז:", "Let $A \\in \\Mat{m}{n}$ and $B \\in \\Mat{n}{k}$. Then the following identities hold."],
      ["item", "(1) **עמודות:** לכל $1 \\leq j \\leq k$, $C_j(AB) = A \\, C_j(B)$.", "(1) **Columns.** For every $1 \\leq j \\leq k$, $C_j(AB) = A \\, C_j(B)$."],
      ["item", "(2) **שורות:** לכל $1 \\leq i \\leq m$, $R_i(AB) = R_i(A) \\, B = \\sum_{l=1}^{n} a_{il} \\, R_l(B)$.", "(2) **Rows.** For every $1 \\leq i \\leq m$, $R_i(AB) = R_i(A) \\, B = \\sum_{l=1}^{n} a_{il} \\, R_l(B)$."],
    ]},
    {id:"column-proof", title:{"he": "הוכחת הנוסחה לעמודות", "en": "Proof of the column formula"}, blocks:[
      ["p", "**(1)** הרכיב ה-$i$ של $C_j(AB)$ הוא $(AB)_{ij} = \\sum_{l} a_{il} b_{lj}$, וזה גם הרכיב ה-$i$ של $A \\, C_j(B)$, לפי ההגדרה של כפל מטריצה בעמודה.", "**(1)** Coordinate $i$ of $C_j(AB)$ is $(AB)_{ij} = \\sum_{l} a_{il} b_{lj}$. This is also coordinate $i$ of $A \\, C_j(B)$ by the definition of multiplication by a column."],
    ]},
    {id:"row-proof", title:{"he": "הוכחת הנוסחה לשורות", "en": "Proof of the row formula"}, blocks:[
      ["p", "**(2)** האיבר ה-$j$ של $\\sum_{l} a_{il} R_l(B)$ הוא $\\sum_{l} a_{il} b_{lj} = (AB)_{ij}$, וזה האיבר ה-$j$ של $R_i(AB)$. השוויון $R_i(AB) = R_i(A) B$ הוא המקרה $m = 1$ של ההגדרה. ∎", "**(2)** Entry $j$ of $\\sum_{l} a_{il} R_l(B)$ is $\\sum_{l} a_{il} b_{lj} = (AB)_{ij}$, which is entry $j$ of $R_i(AB)$. The equality $R_i(AB) = R_i(A) B$ is the case $m = 1$ of the definition. ∎"],
      ["p", "במילים: **כל עמודה של $AB$ היא $A$ כפול העמודה המתאימה של $B$**, ו**כל שורה של $AB$ היא צירוף של השורות של $B$**, עם המקדמים מהשורה המתאימה של $A$. בנוסחה (2) נשתמש בהמשך כדי להבין מה כפל משמאל עושה לשורות.", "In words, **each column of $AB$ is $A$ times the corresponding column of $B$**. **Each row of $AB$ is a linear combination of the rows of $B$**, with coefficients from the corresponding row of $A$. We will use (2) to describe the effect of left multiplication on rows."],
    ]},
    {id:"identity", title:{"he": "הגדרה · מטריצת היחידה", "en": "Definition · The identity matrix"}, ref:"5.4", blocks:[
      ["p", "**מטריצת היחידה** $I_n \\in \\Mat{n}{n}$ היא המטריצה שבאלכסון שלה $1$ ושאר איבריה $0$:", "The **identity matrix** $I_n \\in \\Mat{n}{n}$ has $1$ along its diagonal and $0$ in all other positions."],
      ["I_n = \\begin{bmatrix} 1 & 0 & \\cdots & 0 \\\\ 0 & 1 & \\cdots & 0 \\\\ \\vdots & & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & 1 \\end{bmatrix}, \\qquad R_i(I_n) = \\varepsilon_i, \\quad C_j(I_n) = e_j."],
    ]},
    {id:"neutral", title:{"he": "טענה · האיבר הניטרלי לכפל", "en": "Claim · The multiplicative identity"}, ref:"5.5", blocks:[
      ["p", "לכל $A \\in \\Mat{m}{n}$: $I_m A = A$ ו-$A I_n = A$.", "For every $A \\in \\Mat{m}{n}$ we have $I_m A = A$ and $A I_n = A$."],
    ]},
    {id:"neutral-proof", title:{"he": "הוכחה בעזרת שורות ועמודות", "en": "Proof using rows and columns"}, blocks:[
      ["p", "לפי הטענה על שורות, $R_i(I_m A) = \\sum_{l} (I_m)_{il} R_l(A) = R_i(A)$, כי $(I_m)_{il}$ הוא $1$ עבור $l = i$ ו-$0$ אחרת. לפי הטענה על עמודות, $C_j(A I_n) = A e_j = C_j(A)$ (תרגיל 3). ∎", "By the row formula, $R_i(I_m A) = \\sum_{l} (I_m)_{il} R_l(A) = R_i(A)$, since $(I_m)_{il}$ equals $1$ for $l = i$ and $0$ otherwise. The column formula gives $C_j(A I_n) = A e_j = C_j(A)$ (Exercise 3). ∎"],
    ]},
    {id:"laws", title:{"he": "משפט · חוקי הכפל", "en": "Theorem · Laws of matrix multiplication"}, ref:"5.6", blocks:[
      ["p", "לכל מטריצות שהמכפלות בהן מוגדרות, ולכל $\\alpha \\in \\F$:", "Whenever the products are defined, for any scalar $\\alpha \\in \\F$ the following hold."],
      ["item", "(1) **קיבוץ:** $(AB)C = A(BC)$;", "(1) **Associativity.** $(AB)C = A(BC)$."],
      ["item", "(2) **פילוג:** $A(B + C) = AB + AC$ ו-$(A + B)C = AC + BC$;", "(2) **Distributivity.** $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$."],
      ["item", "(3) **סקלרים:** $\\alpha (AB) = (\\alpha A) B = A (\\alpha B)$.", "(3) **Scalars.** $\\alpha (AB) = (\\alpha A) B = A (\\alpha B)$."],
    ]},
    {id:"associative", title:{"he": "הוכחת חוק הקיבוץ", "en": "Proof of associativity"}, blocks:[
      ["p", "**(1)** יהיו $A \\in \\Mat{m}{n}$, $B \\in \\Mat{n}{k}$ ו-$C \\in \\Mat{k}{p}$. לכל $i, j$:", "**(1)** Let $A \\in \\Mat{m}{n}$, $B \\in \\Mat{n}{k}$ and $C \\in \\Mat{k}{p}$. For every $i, j$ we have"],
      ["\\big((AB)C\\big)_{ij} = \\sum_{t=1}^{k} (AB)_{it} \\, c_{tj} = \\sum_{t=1}^{k} \\sum_{l=1}^{n} a_{il} b_{lt} c_{tj} = \\sum_{l=1}^{n} a_{il} \\sum_{t=1}^{k} b_{lt} c_{tj} = \\sum_{l=1}^{n} a_{il} (BC)_{lj} = \\big(A(BC)\\big)_{ij}."],
      ["p", "במעבר האמצעי החלפנו את סדר הסכימה: אלה אותם $nk$ מחוברים.", "The middle equality changes the order of summation. Both sides sum the same $nk$ terms."],
    ]},
    {id:"distributive", title:{"he": "הוכחת חוקי הפילוג והכפל בסקלר", "en": "Proof of distributivity and compatibility with scalars"}, blocks:[
      ["p", "**(2), (3)** משווים איבר-איבר: למשל $\\big(A(B + C)\\big)_{ij} = \\sum_l a_{il}(b_{lj} + c_{lj}) = \\sum_l a_{il} b_{lj} + \\sum_l a_{il} c_{lj} = (AB + AC)_{ij}$.", "**(2), (3)** Compare entries. For instance, $\\big(A(B + C)\\big)_{ij} = \\sum_l a_{il}(b_{lj} + c_{lj}) = \\sum_l a_{il} b_{lj} + \\sum_l a_{il} c_{lj} = (AB + AC)_{ij}$."],
      ["p", "בכיוון הפילוג השני מתקבל $\\big((A+B)C\\big)_{ij}=\\sum_l(a_{il}+b_{il})\\cdot c_{lj}=\\sum_l a_{il} c_{lj}+\\sum_l b_{il} c_{lj}=(AC+BC)_{ij}$.", "For the other distributive law we get $\\big((A+B)C\\big)_{ij}=\\sum_l(a_{il}+b_{il})\\cdot c_{lj}=\\sum_l a_{il} c_{lj}+\\sum_l b_{il} c_{lj}=(AC+BC)_{ij}$."],
      ["p", "לכפל בסקלר, $\\sum_l(\\alpha a_{il}) b_{lj}=\\alpha\\sum_l a_{il} b_{lj}=\\sum_l a_{il}(\\alpha b_{lj})$. אלו האיברים המתאימים בשלוש המטריצות שבסעיף (3), ולכן הן שוות. ∎", "For scalar multiplication, $\\sum_l(\\alpha a_{il}) b_{lj}=\\alpha\\sum_l a_{il} b_{lj}=\\sum_l a_{il}(\\alpha b_{lj})$. These are the corresponding entries of the three matrices in (3), hence the matrices are equal. ∎"],
    ]},
    {id:"powers", title:{"he": "חזקות של מטריצה ריבועית", "en": "Powers of a square matrix"}, blocks:[
      ["p", "בזכות חוק הקיבוץ נכתוב מכפלות כמו $ABC$ בלי סוגריים. עבור מטריצה ריבועית $A$ נסמן $A^2 = AA$, $A^3 = AAA$, וכן הלאה. בפרט, עבור $x \\in \\F^p$: $(AB)x = A(Bx)$.", "Associativity lets us write products such as $ABC$ without parentheses. For a square matrix $A$ we write $A^2 = AA$, $A^3 = AAA$, and so on. In particular, for $x \\in \\F^p$ we have $(AB)x = A(Bx)$."],
    ]},
  ]},
  {title:{"he": "מטריצות אלמנטריות", "en": "Elementary matrices"}, pages:[
    {id:"elementary", title:{"he": "הגדרה · מטריצה מפעולת שורה אחת", "en": "Definition · A matrix from one row operation"}, ref:"5.7", blocks:[
      ["p", "**מטריצה אלמנטרית** מסדר $m$ היא מטריצה שמתקבלת מ-$I_m$ על ידי פעולת שורה אלמנטרית **אחת**. אם $f$ היא פעולת השורה, המטריצה האלמנטרית המתאימה היא $f(I_m)$.", "An **elementary matrix** of order $m$ is obtained from $I_m$ by **one** elementary row operation. The elementary matrix corresponding to row operation $f$ is $f(I_m)$."],
    ]},
    {id:"three-types", title:{"he": "שלושת הסוגים של מטריצות אלמנטריות", "en": "The three types of elementary matrices"}, blocks:[
      ["p", "לפי שלושת סוגי הפעולות, יש שלושה סוגים של מטריצות אלמנטריות:", "The three kinds of row operation give three kinds of elementary matrix."],
      ["item", "(I) $R_i \\leftrightarrow R_k$: $I_m$ שבה השורות $i$ ו-$k$ הוחלפו;", "(I) $R_i \\leftrightarrow R_k$ gives $I_m$ with rows $i$ and $k$ interchanged."],
      ["item", "(II) $R_i \\to c R_i$ ($c \\neq 0$): $I_m$ שבה האיבר $(i, i)$ הוא $c$ במקום $1$;", "(II) $R_i \\to c R_i$ ($c \\neq 0$) gives $I_m$ with entry $(i, i)$ equal to $c$ in place of $1$."],
      ["item", "(III) $R_i \\to R_i + c R_k$ ($k \\neq i$): $I_m$ שבה האיבר $(i, k)$ הוא $c$ במקום $0$.", "(III) $R_i \\to R_i + c R_k$ ($k \\neq i$) gives $I_m$ with entry $(i, k)$ equal to $c$ in place of $0$."],
    ]},
    {id:"elementary-examples", title:{"he": "שלוש דוגמאות מסדר שלוש", "en": "Three examples of order three"}, blocks:[
      ["p", "למשל, מעל הממשיים, מסדר $3$:", "Here are examples of order $3$ over the real numbers."],
      ["I_3 \\op{R_1 \\leftrightarrow R_3} \\begin{bmatrix} 0 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}, \\qquad I_3 \\op{R_2 \\to 5 R_2} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 5 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\qquad I_3 \\op{R_3 \\to R_3 + 2 R_1} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 2 & 0 & 1 \\end{bmatrix}."],
    ]},
    {id:"left-action", title:{"he": "משפט · פעולת שורה ככפל משמאל", "en": "Theorem · Row operations as left multiplication"}, ref:"5.8", blocks:[
      ["p", "תהי $f$ פעולת שורה אלמנטרית על מטריצות עם $m$ שורות. אז לכל $A \\in \\Mat{m}{n}$:", "Let $f$ be an elementary row operation on matrices with $m$ rows. For every $A \\in \\Mat{m}{n}$ we have"],
      ["f(A) = f(I_m) \\, A."],
      ["p", "כלומר, ביצוע פעולת שורה אלמנטרית שקול לכפל **משמאל** במטריצה האלמנטרית המתאימה.", "Thus an elementary row operation is equivalent to multiplication **on the left** by its elementary matrix."],
    ]},
    {id:"action-proof", title:{"he": "הוכחה בעזרת נוסחת השורה", "en": "Proof using the row formula"}, blocks:[
      ["p", "נסמן $E = f(I_m)$. לפי הטענה על שורות של מכפלה, לכל $1 \\leq j \\leq m$:", "Put $E = f(I_m)$. By the row formula for products, for each $1 \\leq j \\leq m$ we have"],
      ["R_j(EA) = \\sum_{l=1}^{m} E_{jl} \\, R_l(A). \\qquad(\\ast)"],
      ["p", "בפרט, אם השורה ה-$j$ של $E$ היא $\\varepsilon_l$, אז $R_j(EA) = R_l(A)$. השורות של $I_m$ הן $\\varepsilon_1, \\dots, \\varepsilon_m$, ונבדוק כל סוג בנפרד:", "In particular, if row $j$ of $E$ is $\\varepsilon_l$, then $R_j(EA) = R_l(A)$. The rows of $I_m$ are $\\varepsilon_1, \\dots, \\varepsilon_m$. We consider each type in turn."],
    ]},
    {id:"swap", title:{"he": "החלפת שתי שורות", "en": "Interchanging two rows"}, blocks:[
      ["item", "**(I) $R_i \\leftrightarrow R_k$:** השורות של $E$ הן $R_i(E) = \\varepsilon_k$, $R_k(E) = \\varepsilon_i$, ו-$R_j(E) = \\varepsilon_j$ לכל $j \\neq i, k$. לפי $(\\ast)$: $R_i(EA) = R_k(A)$, $R_k(EA) = R_i(A)$, ושאר השורות של $A$ לא משתנות. זו בדיוק $f(A)$.", "**(I) $R_i \\leftrightarrow R_k$.** The rows of $E$ are $R_i(E) = \\varepsilon_k$, $R_k(E) = \\varepsilon_i$, and $R_j(E) = \\varepsilon_j$ for all $j \\neq i, k$. By $(\\ast)$ we have $R_i(EA) = R_k(A)$ and $R_k(EA) = R_i(A)$. The remaining rows of $A$ are unchanged. This gives exactly $f(A)$."],
    ]},
    {id:"scale-add", title:{"he": "כפל שורה והוספת כפולה של שורה", "en": "Scaling a row and adding a multiple"}, blocks:[
      ["item", "**(II) $R_i \\to c R_i$:** $R_i(E) = c \\, \\varepsilon_i$, ושאר השורות $\\varepsilon_j$. לפי $(\\ast)$: $R_i(EA) = c \\, R_i(A)$, ושאר השורות לא משתנות.", "**(II) $R_i \\to c R_i$.** We have $R_i(E) = c \\, \\varepsilon_i$ and the remaining rows are $\\varepsilon_j$. By $(\\ast)$ we obtain $R_i(EA) = c \\, R_i(A)$ and every other row is unchanged."],
      ["item", "**(III) $R_i \\to R_i + c R_k$:** $R_i(E) = \\varepsilon_i + c \\, \\varepsilon_k$, ושאר השורות $\\varepsilon_j$. לפי $(\\ast)$: $R_i(EA) = R_i(A) + c \\, R_k(A)$, ושאר השורות לא משתנות.", "**(III) $R_i \\to R_i + c R_k$.** We have $R_i(E) = \\varepsilon_i + c \\, \\varepsilon_k$ and the remaining rows are $\\varepsilon_j$. By $(\\ast)$ we obtain $R_i(EA) = R_i(A) + c \\, R_k(A)$ and every other row is unchanged."],
      ["p", "בכל המקרים $EA = f(A)$. ∎", "In all cases $EA = f(A)$. ∎"],
    ]},
    {id:"action-example", title:{"he": "דוגמה לכפל משמאל", "en": "Left multiplication in an example"}, blocks:[
      ["p", "למשל, מעל הממשיים, עבור $f$: $R_3 \\to R_3 + 2R_1$ ו-$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$:", "Over the reals, let $f$ be the operation $R_3 \\to R_3 + 2R_1$ and take $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$."],
      ["f(I_3) \\, A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 2 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 2 + 5 & 4 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 7 & 10 \\end{bmatrix} = f(A)."],
    ]},
    {id:"sequence", title:{"he": "מסקנה · סדרה של פעולות שורה", "en": "Corollary · A sequence of row operations"}, ref:"5.9", blocks:[
      ["p", "אם $B$ מתקבלת מ-$A$ על ידי פעולות השורה $f_1, f_2, \\dots, f_k$ (בסדר הזה), ו-$E_t = f_t(I_m)$, אז", "If $B$ is obtained from $A$ by the row operations $f_1, f_2, \\dots, f_k$ in that order, and $E_t = f_t(I_m)$, then"],
      ["B = E_k \\cdots E_2 E_1 \\, A."],
    ]},
    {id:"sequence-proof", title:{"he": "הוכחת סדר הגורמים", "en": "Proof of the factor order"}, blocks:[
      ["p", "אחרי הפעולה הראשונה מקבלים $E_1 A$; אחרי השנייה $E_2 (E_1 A) = E_2 E_1 A$ (לפי המשפט ולפי חוק הקיבוץ); וכך הלאה. ∎", "The first operation gives $E_1 A$. After the second we obtain $E_2 (E_1 A) = E_2 E_1 A$ by the theorem and associativity. Continuing in the same way gives the asserted product. ∎"],
      ["p", "הפעולה האחרונה מופיעה **ראשונה משמאל**. כפל משמאל פועל על השורות; כפל מימין במטריצה אלמנטרית מבצע את הפעולה המתאימה על העמודות, אבל לא נצטרך זאת כאן.", "The last operation appears **furthest to the left**. Left multiplication acts on rows. Right multiplication by an elementary matrix gives the corresponding column operation, which we will not need here."],
    ]},
  ]},
  {title:{"he": "מטריצות הפיכות", "en": "Invertible matrices"}, pages:[
    {id:"right", title:{"he": "הגדרה · הופכית מימין", "en": "Definition · A right inverse"}, ref:"5.10", blocks:[
      ["p", "תהי $A \\in \\Mat{m}{n}$.", "Let $A \\in \\Mat{m}{n}$."],
      ["item", "$B \\in \\Mat{n}{m}$ היא **הופכית מימין** של $A$ אם $AB = I_m$.", "$B \\in \\Mat{n}{m}$ is a **right inverse** of $A$ if $AB = I_m$."],
    ]},
    {id:"left", title:{"he": "הופכית משמאל", "en": "A left inverse"}, blocks:[
      ["item", "$C \\in \\Mat{n}{m}$ היא **הופכית משמאל** של $A$ אם $CA = I_n$.", "$C \\in \\Mat{n}{m}$ is a **left inverse** of $A$ if $CA = I_n$."],
    ]},
    {id:"invertible", title:{"he": "מטריצה הפיכה", "en": "An invertible matrix"}, blocks:[
      ["p", "מטריצה ריבועית $A \\in \\Mat{n}{n}$ נקראת **הפיכה** אם קיימת $B \\in \\Mat{n}{n}$ כך ש-$AB = BA = I_n$, כלומר $B$ הופכית גם מימין וגם משמאל.", "A square matrix $A \\in \\Mat{n}{n}$ is **invertible** if there exists $B \\in \\Mat{n}{n}$ with $AB = BA = I_n$, so that $B$ is both a right and a left inverse."],
    ]},
    {id:"rectangular", title:{"he": "הופכיות מימין למטריצת שורה", "en": "Right inverses of a row matrix"}, blocks:[
      ["p", "למשל, הנה מטריצה שיש לה הופכית מצד אחד בלבד. תהי $A = \\begin{bmatrix} 1 & 0 \\end{bmatrix} \\in M_{1 \\times 2}(\\R)$.", "Consider a matrix with an inverse on only one side. Let $A = \\begin{bmatrix} 1 & 0 \\end{bmatrix} \\in M_{1 \\times 2}(\\R)$."],
      ["item", "לכל $t \\in \\R$, $B_t = \\cv{1 \\\\ t}$ היא הופכית מימין: $A B_t = \\begin{bmatrix} 1 \\cdot 1 + 0 \\cdot t \\end{bmatrix} = \\begin{bmatrix} 1 \\end{bmatrix} = I_1$. יש אינסוף הופכיות מימין.", "For every $t \\in \\R$, $B_t = \\cv{1 \\\\ t}$ is a right inverse since $A B_t = \\begin{bmatrix} 1 \\cdot 1 + 0 \\cdot t \\end{bmatrix} = \\begin{bmatrix} 1 \\end{bmatrix} = I_1$. There are infinitely many right inverses."],
    ]},
    {id:"no-left", title:{"he": "מדוע אין הופכית משמאל בדוגמה?", "en": "Why does this example have no left inverse?"}, blocks:[
      ["item", "אין ל-$A$ הופכית משמאל: לכל $C = \\cv{c_1 \\\\ c_2}$,", "The matrix $A$ has no left inverse. For every $C = \\cv{c_1 \\\\ c_2}$ we obtain"],
      ["CA = \\begin{bmatrix} c_1 & 0 \\\\ c_2 & 0 \\end{bmatrix} \\neq \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I_2,"],
      ["p", "כי העמודה השנייה של $CA$ היא עמודת אפסים.", "since the second column of $CA$ is the zero column."],
    ]},
    {id:"left-right", title:{"he": "טענה · שוויון ההופכית משמאל וההופכית מימין", "en": "Claim · Equality of left and right inverses"}, ref:"5.11", blocks:[
      ["p", "אם ל-$A$ יש הופכית משמאל $C$ והופכית מימין $B$, אז $C = B$.", "If $A$ has a left inverse $C$ and a right inverse $B$, then $C = B$."],
    ]},
    {id:"left-right-proof", title:{"he": "הוכחת השוויון", "en": "Proof of equality"}, blocks:[
      ["p", "$C = C I = C (AB) = (CA) B = I B = B$. ∎", "$C = C I = C (AB) = (CA) B = I B = B$. ∎"],
    ]},
    {id:"unique", title:{"he": "טענה · יחידות ההופכית", "en": "Claim · Uniqueness of the inverse"}, ref:"5.12", blocks:[
      ["p", "למטריצה הפיכה $A$ יש הופכית **יחידה**. נסמן אותה $A^{-1}$.", "An invertible matrix $A$ has a **unique** inverse. We denote it by $A^{-1}$."],
    ]},
    {id:"unique-proof", title:{"he": "הוכחת היחידות", "en": "Proof of uniqueness"}, blocks:[
      ["p", "אם $B$ ו-$B'$ שתיהן הופכיות של $A$, אז $B'$ הופכית משמאל ו-$B$ הופכית מימין, ולכן לפי הטענה הקודמת $B' = B$. ∎", "If $B$ and $B'$ are both inverses of $A$, then $B'$ is a left inverse and $B$ is a right inverse, so the preceding claim yields $B' = B$. ∎"],
    ]},
    {id:"inverse-laws", title:{"he": "טענה · ההופכית של הופכית ושל מכפלה", "en": "Claim · Inverses of inverses and of products"}, ref:"5.13", blocks:[
      ["p", "יהיו $A, B \\in \\Mat{n}{n}$ הפיכות. אז:", "Let $A, B \\in \\Mat{n}{n}$ be invertible. Then both of the following hold."],
      ["item", "(1) $A^{-1}$ הפיכה, ו-$(A^{-1})^{-1} = A$;", "(1) $A^{-1}$ is invertible and $(A^{-1})^{-1} = A$."],
      ["item", "(2) $AB$ הפיכה, ו-$(AB)^{-1} = B^{-1} A^{-1}$.", "(2) $AB$ is invertible and $(AB)^{-1} = B^{-1} A^{-1}$."],
      ["p", "בפרט, מכפלה של מספר סופי של מטריצות הפיכות היא הפיכה.", "In particular, a finite product of invertible matrices is invertible."],
    ]},
    {id:"inverse-proof", title:{"he": "ההופכית של ההופכית", "en": "Inverting the inverse"}, blocks:[
      ["p", "**(1)** $A A^{-1} = A^{-1} A = I$, ולכן $A$ היא ההופכית של $A^{-1}$.", "**(1)** We have $A A^{-1} = A^{-1} A = I$, hence $A$ is the inverse of $A^{-1}$."],
    ]},
    {id:"reverse", title:{"he": "מדוע סדר הגורמים מתהפך?", "en": "Why does the order reverse?"}, blocks:[
      ["p", "**(2)** $(AB)(B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I A^{-1} = A A^{-1} = I$, ובאותו אופן $(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B = I$. הטענה על מכפלה של מספר סופי של מטריצות נובעת מכך באינדוקציה. ∎", "**(2)** We have $(AB)(B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I A^{-1} = A A^{-1} = I$, and likewise $(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B = I$. Induction now gives the statement for every finite product. ∎"],
      ["p", "הסדר מתהפך: $(AB)^{-1} = B^{-1} A^{-1}$, ובדרך כלל $(AB)^{-1} \\neq A^{-1} B^{-1}$. (כמו גרביים ונעליים: נועלים קודם גרביים ואחר כך נעליים, ומורידים בסדר הפוך.)", "The order reverses. We have $(AB)^{-1} = B^{-1} A^{-1}$ and in general $(AB)^{-1} \\neq A^{-1} B^{-1}$. Think of socks and shoes. Put on the socks first and the shoes second, then take them off in the opposite order."],
    ]},
    {id:"two-formula", title:{"he": "הופכית של מטריצה מסדר שתיים", "en": "Inverse of a two-by-two matrix"}, blocks:[
      ["item", "$I_n$ הפיכה, ו-$I_n^{-1} = I_n$.", "$I_n$ is invertible and $I_n^{-1} = I_n$."],
      ["item", "**מטריצות $2 \\times 2$.** תהי $A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ עם $ad - bc \\neq 0$. אז $A$ הפיכה, ו-", "**Matrices of size $2 \\times 2$.** Let $A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ with $ad - bc \\neq 0$. Then $A$ is invertible, with"],
      ["A^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}."],
    ]},
    {id:"two-check", title:{"he": "אימות הנוסחה ודוגמה מספרית", "en": "Checking the formula and a numerical example"}, blocks:[
      ["p", "אכן,", "Indeed, direct multiplication gives"],
      ["\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} = \\begin{bmatrix} ad - bc & 0 \\\\ 0 & ad - bc \\end{bmatrix} = (ad - bc) \\, I_2,"],
      ["p", "ובאותו אופן בסדר ההפוך. (בהמשך הקורס נראה שאם $ad - bc = 0$, אז $A$ אינה הפיכה.) למשל, מעל הממשיים,", "and multiplication in the opposite order gives the same result. Later in the course we will see that if $ad - bc = 0$, then $A$ is singular. For example, over the reals,"],
      ["\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}^{-1} = -\\frac{1}{2} \\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix} = \\begin{bmatrix} -2 & 1 \\\\ \\frac{3}{2} & -\\frac{1}{2} \\end{bmatrix}."],
    ]},
    {id:"zero-row", title:{"he": "מה נובע משורת אפסים?", "en": "What follows from a zero row?"}, blocks:[
      ["item", "**מטריצה עם שורת אפסים אינה הפיכה.** אם $R_i(A) = 0$, אז לכל $B$, לפי הטענה על שורות, $R_i(AB) = R_i(A) B = 0$. לכן $AB \\neq I_n$, כי $R_i(I_n) = \\varepsilon_i \\neq 0$.", "**A square matrix with a zero row is singular.** If $R_i(A) = 0$, then for every $B$ the row formula gives $R_i(AB) = R_i(A) B = 0$. Therefore $AB \\neq I_n$ since $R_i(I_n) = \\varepsilon_i \\neq 0$."],
      ["item", "$N = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ אינה הפיכה: יש לה שורת אפסים. (או: אילו הייתה הפיכה, היינו מקבלים $N = N^{-1} N N = N^{-1} \\cdot 0 = 0$.)", "$N = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ is singular because it has a zero row. Alternatively, an inverse would give $N = N^{-1} N N = N^{-1} \\cdot 0 = 0$."],
    ]},
    {id:"elementary-inverse", title:{"he": "טענה · ההופכית של מטריצה אלמנטרית", "en": "Claim · The inverse of an elementary matrix"}, ref:"5.14", blocks:[
      ["p", "כל מטריצה אלמנטרית $E = f(I_m)$ הפיכה, וההופכית שלה היא המטריצה האלמנטרית $g(I_m)$, כאשר $g$ היא פעולת השורה ההפוכה ל-$f$.", "Every elementary matrix $E = f(I_m)$ is invertible. Its inverse is the elementary matrix $g(I_m)$, where $g$ is the operation inverse to $f$."],
    ]},
    {id:"elementary-inverse-proof", title:{"he": "הוכחה בעזרת הפעולה ההפוכה", "en": "Proof using the inverse operation"}, blocks:[
      ["p", "לפי שיעור 3, לכל פעולת שורה $f$ יש פעולה הפוכה $g$, מאותו סוג, כך ש-$g(f(A)) = A$ ו-$f(g(A)) = A$ לכל $A$. לפי המשפט $f(A) = f(I) A$, עם $A = f(I)$ ועם $A = g(I)$:", "From Lecture 3, each row operation $f$ has an inverse $g$ of the same type with $g(f(A)) = A$ and $f(g(A)) = A$ for every $A$. Applying the theorem $f(A) = f(I) A$ with $A = f(I)$ and with $A = g(I)$ gives"],
      ["g(I) \\, f(I) = g\\big(f(I)\\big) = I, \\qquad f(I) \\, g(I) = f\\big(g(I)\\big) = I."],
      ["p", "לכן $g(I)$ היא ההופכית של $f(I)$. ∎", "Thus $g(I)$ is the inverse of $f(I)$. ∎"],
    ]},
    {id:"undo", title:{"he": "שלוש הפעולות ההפוכות", "en": "The three inverse operations"}, blocks:[
      ["p", "במפורש, לפי הפעולות ההפוכות משיעור 3:", "The inverse operations from Lecture 3 give the following explicit rules."],
      {"inverseOperations": [["R_i \\leftrightarrow R_k", "R_i \\leftrightarrow R_k"], ["R_i \\to c R_i", "R_i \\to c^{-1} R_i"], ["R_i \\to R_i + c R_k", "R_i \\to R_i - c R_k"]]},
    ]},
    {id:"undo-example", title:{"he": "ביטול פעולת שורה בכפל", "en": "Undoing a row operation by multiplication"}, blocks:[
      ["p", "למשל:", "For example,"],
      ["\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 2 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ -2 & 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 2 - 2 & 0 & 1 \\end{bmatrix} = I_3."],
    ]},
  ]},
  {title:{"he": "מתי מטריצה הפיכה, ואיך מוצאים את ההופכית", "en": "When a matrix is invertible and how to find its inverse"}, pages:[
    {id:"criteria", title:{"he": "משפט · ארבעה תנאים שקולים להפיכות", "en": "Theorem · Four equivalent criteria for invertibility"}, ref:"5.15", blocks:[
      ["p", "תהי $A \\in \\Mat{n}{n}$. התנאים הבאים שקולים:", "Let $A \\in \\Mat{n}{n}$. The following conditions are equivalent."],
      ["item", "(1) $A \\sim I_n$, כלומר הצורה המדורגת הקנונית של $A$ היא $I_n$;", "(1) $A \\sim I_n$, meaning that the reduced row echelon form of $A$ is $I_n$."],
      ["item", "(2) $A$ היא מכפלה של מטריצות אלמנטריות;", "(2) $A$ is a product of elementary matrices."],
      ["item", "(3) $A$ הפיכה;", "(3) $A$ is invertible."],
      ["item", "(4) $S_0(A) = \\{0\\}$, כלומר הפתרון היחיד של $Ax = 0$ הוא $x = 0$.", "(4) $S_0(A) = \\{0\\}$, meaning that the only solution of $Ax = 0$ is $x = 0$."],
      ["p", "יתר על כן, אם $f_1, \\dots, f_k$ הן פעולות שורה שמעבירות את $A$ ל-$I_n$, אז אותן פעולות מעבירות את $I_n$ ל-$A^{-1}$.", "Moreover, if $f_1, \\dots, f_k$ are row operations that take $A$ to $I_n$, the same operations take $I_n$ to $A^{-1}$."],
    ]},
    {id:"factorization", title:{"he": "מדירוג לפירוק למטריצות אלמנטריות", "en": "From reduction to elementary factors"}, blocks:[
      ["p", "**$(1) \\Rightarrow (2)$, והטענה האחרונה.** יהיו $f_1, \\dots, f_k$ פעולות שורה שמעבירות את $A$ ל-$I_n$, ו-$E_t = f_t(I_n)$. לפי המסקנה בסעיף 2, $P A = I_n$, כאשר $P = E_k \\cdots E_1$.", "**$(1) \\Rightarrow (2)$ and the final assertion.** Let $f_1, \\dots, f_k$ be row operations taking $A$ to $I_n$, and put $E_t = f_t(I_n)$. The corollary in Section 2 gives $P A = I_n$ where $P = E_k \\cdots E_1$."],
      ["p", "כל $E_t$ הפיכה, ולכן $P$ הפיכה, עם $P^{-1} = E_1^{-1} \\cdots E_k^{-1}$. מכאן", "Each $E_t$ is invertible, hence $P$ is invertible, with $P^{-1} = E_1^{-1} \\cdots E_k^{-1}$. Therefore"],
      ["A = I_n A = (P^{-1} P) A = P^{-1} (P A) = P^{-1} = E_1^{-1} E_2^{-1} \\cdots E_k^{-1},"],
      ["p", "וזו מכפלה של מטריצות אלמנטריות (ההופכית של מטריצה אלמנטרית היא אלמנטרית). בנוסף $A^{-1} = (P^{-1})^{-1} = P = E_k \\cdots E_1 I_n$, וזו בדיוק התוצאה של הפעלת $f_1, \\dots, f_k$ על $I_n$.", "which is a product of elementary matrices since the inverse of an elementary matrix is elementary. Also, $A^{-1} = (P^{-1})^{-1} = P = E_k \\cdots E_1 I_n$ is exactly the result of applying $f_1, \\dots, f_k$ to $I_n$."],
    ]},
    {id:"kernel", title:{"he": "מפירוק להפיכות ומהפיכות לפתרון היחיד", "en": "From factorization to invertibility and a unique solution"}, blocks:[
      ["p", "**$(2) \\Rightarrow (3)$.** מטריצות אלמנטריות הפיכות, ומכפלה של מטריצות הפיכות הפיכה.", "**$(2) \\Rightarrow (3)$.** Elementary matrices are invertible, and a product of invertible matrices is invertible."],
      ["p", "**$(3) \\Rightarrow (4)$.** אם $Ax = 0$, אז $x = I_n x = (A^{-1} A) x = A^{-1} (A x) = A^{-1} 0 = 0$.", "**$(3) \\Rightarrow (4)$.** If $Ax = 0$, then $x = I_n x = (A^{-1} A) x = A^{-1} (A x) = A^{-1} 0 = 0$."],
    ]},
    {id:"free-column", title:{"he": "מהפתרון היחיד למטריצת היחידה", "en": "From a unique solution to the identity matrix"}, blocks:[
      ["p", "**$(4) \\Rightarrow (1)$.** תהי $R$ הצורה המדורגת הקנונית של $A$. לפי שיעור 4, $S_0(R) = S_0(A) = \\{0\\}$. אילו הייתה ל-$R$ עמודה חופשית $k$, הפתרון היסודי $v^{(k)}$ היה פתרון ששונה מ-$0$ ($v^{(k)}_k = 1$). לכן כל העמודות מובילות: $J = \\{1, \\dots, n\\}$, כלומר $j_i = i$ לכל $i$. לפי ההגדרה של מטריצה מדורגת קנונית, בעמודה ה-$i$ יש $1$ בשורה ה-$i$ ו-$0$ בשאר השורות, ולכן $R = I_n$. ∎", "**$(4) \\Rightarrow (1)$.** Let $R$ be the reduced row echelon form of $A$. By Lecture 4, $S_0(R) = S_0(A) = \\{0\\}$. If $R$ had a free column $k$, its basic solution $v^{(k)}$ would be different from $0$ since $v^{(k)}_k = 1$. Thus all columns are pivot columns, so $J = \\{1, \\dots, n\\}$ and $j_i = i$ for each $i$. In reduced row echelon form, column $i$ has a $1$ in row $i$ and $0$ in all other rows. Hence $R = I_n$. ∎"],
    ]},
    {id:"augmented", title:{"he": "מדוע מצמידים את מטריצת היחידה?", "en": "Why augment by the identity?"}, blocks:[
      ["p", "לפי המשפט, כדי למצוא את $A^{-1}$ צריך לבצע על $I_n$ את אותן פעולות שמדרגות את $A$. נוח לעשות את שני הדברים בבת אחת, על המטריצה $[A \\mid I_n] \\in M_{n \\times 2n}(\\F)$.", "By the theorem, to find $A^{-1}$ we apply to $I_n$ the operations that reduce $A$. We can do both at once using the augmented matrix $[A \\mid I_n] \\in M_{n \\times 2n}(\\F)$."],
    ]},
    {id:"algorithm", title:{"he": "האלגוריתם למציאת ההופכית", "en": "The inversion algorithm"}, blocks:[
      ["p", "**קלט:** $A \\in \\Mat{n}{n}$.", "**Input.** $A \\in \\Mat{n}{n}$."],
      ["item", "(1) כותבים את המטריצה $[A \\mid I_n]$, מסדר $n \\times 2n$.", "(1) Write the matrix $[A \\mid I_n]$ of size $n \\times 2n$."],
      ["item", "(2) מבצעים עליה פעולות שורה אלמנטריות (למשל לפי אלגוריתם הדירוג של גאוס), עד שהחלק השמאלי מדורג קנוני. מקבלים $[R \\mid P]$.", "(2) Apply elementary row operations, for example by Gaussian elimination, until the left block is in reduced row echelon form. The result is $[R \\mid P]$."],
      ["item", "(3) אם $R = I_n$: $A$ הפיכה, ו-$A^{-1} = P$. ", "(3) If $R = I_n$, then $A$ is invertible and $A^{-1} = P$."],
      ["p", "אם $R \\neq I_n$: $A$ אינה הפיכה.", "If $R \\neq I_n$, then $A$ is singular."],
    ]},
    {id:"algorithm-proof", title:{"he": "נכונות האלגוריתם", "en": "Proof of the algorithm"}, blocks:[
      ["p", "**נכונות.** תהיינה $f_1, \\dots, f_k$ הפעולות שביצענו, $E_t = f_t(I_n)$, ו-$Q = E_k \\cdots E_1$. לפי המסקנה בסעיף 2 (עבור מטריצות עם $n$ שורות ו-$2n$ עמודות), ולפי הטענה על עמודות של מכפלה:", "**Correctness.** Let $f_1, \\dots, f_k$ be the operations performed, $E_t = f_t(I_n)$ and $Q = E_k \\cdots E_1$. Applying the corollary from Section 2 to a matrix with $n$ rows and $2n$ columns, and using the column formula for products, we obtain"],
      ["[R \\mid P] = Q \\, [A \\mid I_n] = [\\, Q A \\mid Q I_n \\,] = [\\, Q A \\mid Q \\,]."],
      ["p", "כלומר, הפעולות פועלות על כל אחד משני החלקים בנפרד, ו-$R = QA$, $P = Q$.", "The operations act on the two blocks separately, giving $R = QA$ and $P = Q$."],
    ]},
    {id:"algorithm-outcomes", title:{"he": "שני המצבים בסוף הדירוג", "en": "The two outcomes of reduction"}, blocks:[
      ["item", "החלק השמאלי $R$ התקבל מ-$A$ בפעולות שורה, והוא מדורג קנוני. לפי היחידות (שיעור 4), $R$ היא **הצורה המדורגת הקנונית של $A$**.", "The left block $R$ was obtained from $A$ by row operations and is in reduced row echelon form. By uniqueness from Lecture 4, $R$ is **the reduced row echelon form of $A$**."],
      ["item", "אם $R = I_n$, אז $f_1, \\dots, f_k$ מעבירות את $A$ ל-$I_n$, ולפי המשפט $A^{-1}$ היא מה שהן עושות ל-$I_n$, כלומר $P$.", "If $R = I_n$, then $f_1, \\dots, f_k$ take $A$ to $I_n$. By the theorem, $A^{-1}$ is the result of applying those operations to $I_n$, namely $P$."],
      ["item", "אם $R \\neq I_n$, אז הצורה המדורגת הקנונית של $A$ אינה $I_n$, ולכן לפי המשפט ($(3) \\Rightarrow (1)$) $A$ אינה הפיכה.", "If $R \\neq I_n$, the reduced row echelon form of $A$ differs from $I_n$. By the theorem ($(3) \\Rightarrow (1)$), $A$ is singular."],
    ]},
    {id:"inverse-two", title:{"he": "תרגיל בדירוג מטריצה מסדר שתיים", "en": "Exercise on a two-by-two matrix"}, ref:"5.16", blocks:[
      ["p", "מצאו את ההופכית של $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ מעל $\\R$.", "Find the inverse of $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ over $\\R$."],
    ]},
    {id:"inverse-two-work", title:{"he": "פתרון באמצעות המטריצה המורחבת", "en": "Solution using the augmented matrix"}, blocks:[
      ["\\aug{rr|rr}{1 & 2 & 1 & 0 \\\\ 3 & 4 & 0 & 1} \\op{R_2 \\to R_2 - 3R_1} \\aug{rr|rr}{1 & 2 & 1 & 0 \\\\ 0 & -2 & -3 & 1} \\op{R_2 \\to -\\frac{1}{2} R_2} \\aug{rr|rr}{1 & 2 & 1 & 0 \\\\ 0 & 1 & \\frac{3}{2} & -\\frac{1}{2}}"],
      ["\\op{R_1 \\to R_1 - 2R_2} \\aug{rr|rr}{1 & 0 & -2 & 1 \\\\ 0 & 1 & \\frac{3}{2} & -\\frac{1}{2}}"],
      ["p", "החלק השמאלי הוא $I_2$, ולכן $A^{-1} = \\begin{bmatrix} -2 & 1 \\\\ \\frac{3}{2} & -\\frac{1}{2} \\end{bmatrix}$, בהתאם לנוסחה למטריצות $2 \\times 2$.", "The left block is $I_2$, so $A^{-1} = \\begin{bmatrix} -2 & 1 \\\\ \\frac{3}{2} & -\\frac{1}{2} \\end{bmatrix}$, agreeing with the formula for matrices of size $2 \\times 2$."],
    ]},
    {id:"inverse-three", title:{"he": "תרגיל בדירוג מטריצה מסדר שלוש", "en": "Exercise on a three-by-three matrix"}, ref:"5.17", blocks:[
      ["p", "מצאו את ההופכית של $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 3 \\\\ 1 & 1 & 2 \\end{bmatrix}$ מעל $\\R$.", "Find the inverse of $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 3 \\\\ 1 & 1 & 2 \\end{bmatrix}$ over $\\R$."],
    ]},
    {id:"inverse-three-work", title:{"he": "דירוג שני האגפים", "en": "Reducing the two blocks together"}, blocks:[
      ["\\aug{rrr|rrr}{1 & 0 & 2 & 1 & 0 & 0 \\\\ 2 & 1 & 3 & 0 & 1 & 0 \\\\ 1 & 1 & 2 & 0 & 0 & 1} \\xrightarrow[\\;R_3 \\to R_3 - R_1\\;]{\\;R_2 \\to R_2 - 2R_1\\;} \\aug{rrr|rrr}{1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & -2 & 1 & 0 \\\\ 0 & 1 & 0 & -1 & 0 & 1} \\op{R_3 \\to R_3 - R_2} \\aug{rrr|rrr}{1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -1 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -1 & 1}"],
      ["\\xrightarrow[\\;R_2 \\to R_2 + R_3\\;]{\\;R_1 \\to R_1 - 2R_3\\;} \\aug{rrr|rrr}{1 & 0 & 0 & -1 & 2 & -2 \\\\ 0 & 1 & 0 & -1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 & -1 & 1}."],
    ]},
    {id:"inverse-three-check", title:{"he": "קריאת ההופכית ובדיקת המכפלה", "en": "Reading the inverse and checking the product"}, blocks:[
      ["p", "לכן", "It follows that"],
      ["A^{-1} = \\begin{bmatrix} -1 & 2 & -2 \\\\ -1 & 0 & 1 \\\\ 1 & -1 & 1 \\end{bmatrix}."],
      ["p", "**בדיקה:**", "**Check by multiplication.**"],
      ["A A^{-1} = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 3 \\\\ 1 & 1 & 2 \\end{bmatrix} \\begin{bmatrix} -1 & 2 & -2 \\\\ -1 & 0 & 1 \\\\ 1 & -1 & 1 \\end{bmatrix} = \\begin{bmatrix} -1 + 0 + 2 & 2 + 0 - 2 & -2 + 0 + 2 \\\\ -2 - 1 + 3 & 4 + 0 - 3 & -4 + 1 + 3 \\\\ -1 - 1 + 2 & 2 + 0 - 2 & -2 + 1 + 2 \\end{bmatrix} = I_3."],
      ["p", "לפי סעיף 5, מספיק לבדוק את $A A^{-1} = I_3$; לא צריך לבדוק גם את $A^{-1} A$.", "By Section 5 it suffices to check $A A^{-1} = I_3$. A separate check of $A^{-1} A$ is unnecessary."],
    ]},
    {id:"singular", title:{"he": "תרגיל בבדיקת הפיכות", "en": "Exercise on testing invertibility"}, ref:"5.18", blocks:[
      ["p", "האם $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{bmatrix}$ הפיכה מעל $\\R$?", "Is $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 1 \\\\ 1 & 3 & 4 \\end{bmatrix}$ invertible over $\\R$?"],
    ]},
    {id:"singular-work", title:{"he": "שורת אפסים בחלק השמאלי", "en": "A zero row in the left block"}, blocks:[
      ["\\aug{rrr|rrr}{1 & 2 & 3 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 1 & 3 & 4 & 0 & 0 & 1} \\op{R_3 \\to R_3 - R_1} \\aug{rrr|rrr}{1 & 2 & 3 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & -1 & 0 & 1} \\xrightarrow[\\;R_3 \\to R_3 - R_2\\;]{\\;R_1 \\to R_1 - 2R_2\\;} \\aug{rrr|rrr}{1 & 0 & 1 & 1 & -2 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 & -1 & 1}"],
      ["p", "החלק השמאלי כבר מדורג קנוני, והוא אינו $I_3$ (יש בו שורת אפסים). לכן $A$ אינה הפיכה. (אכן, השורה השלישית של $A$ היא סכום שתי הראשונות, ו-$A \\cv{1 \\\\ 1 \\\\ -1} = 0$.)", "The left block is already in reduced row echelon form and differs from $I_3$ because it has a zero row. Thus $A$ is singular. Indeed, row three of $A$ is the sum of the first two rows, and $A \\cv{1 \\\\ 1 \\\\ -1} = 0$."],
    ]},
  ]},
  {title:{"he": "למטריצה ריבועית מספיקה הופכית מצד אחד", "en": "A one-sided inverse suffices for a square matrix"}, pages:[
    {id:"one-sided", title:{"he": "משפט ההופכית מצד אחד", "en": "Theorem · The one-sided inverse theorem"}, ref:"5.19", blocks:[
      ["p", "יהיו $A, B \\in \\Mat{n}{n}$ כך ש-$AB = I_n$. אז גם $BA = I_n$. כלומר, $A$ ו-$B$ הפיכות, ו-$B = A^{-1}$.", "Let $A, B \\in \\Mat{n}{n}$ with $AB = I_n$. Then $BA = I_n$ as well. Thus $A$ and $B$ are invertible, with $B = A^{-1}$."],
    ]},
    {id:"one-sided-proof", title:{"he": "הוכחה באמצעות המערכת ההומוגנית", "en": "Proof using the homogeneous system"}, blocks:[
      ["p", "נראה קודם ש-$S_0(B) = \\{0\\}$: אם $Bx = 0$, אז", "First we show $S_0(B) = \\{0\\}$. If $Bx = 0$, then"],
      ["x = I_n x = (AB) x = A (Bx) = A \\, 0 = 0."],
    ]},
    {id:"identify-inverse", title:{"he": "זיהוי ההופכית והשלמת ההוכחה", "en": "Identifying the inverse and completing the proof"}, blocks:[
      ["p", "לפי המשפט בסעיף 4 ($(4) \\Rightarrow (3)$), $B$ הפיכה. לכן", "By the theorem in Section 4 ($(4) \\Rightarrow (3)$), $B$ is invertible. Consequently"],
      ["A = A I_n = A (B B^{-1}) = (AB) B^{-1} = I_n B^{-1} = B^{-1},"],
      ["p", "ומכאן $BA = B B^{-1} = I_n$. ∎", "which gives $BA = B B^{-1} = I_n$. ∎"],
    ]},
    {id:"square-condition", title:{"he": "מדוע דרושה מטריצה ריבועית?", "en": "Why is the square hypothesis needed?"}, blocks:[
      ["item", "מעתה, כדי להראות שמטריצה ריבועית $B$ היא ההופכית של $A$, מספיק לבדוק אחד מהשוויונות $AB = I_n$ או $BA = I_n$.", "To show that a square matrix $B$ is the inverse of $A$, it now suffices to verify either $AB = I_n$ or $BA = I_n$."],
      ["item", "למטריצות שאינן ריבועיות זה לא נכון: בדוגמה של $A = \\begin{bmatrix} 1 & 0 \\end{bmatrix}$ בסעיף 3 יש הופכית מימין ואין הופכית משמאל.", "This fails for rectangular matrices. The example $A = \\begin{bmatrix} 1 & 0 \\end{bmatrix}$ in Section 3 has a right inverse and no left inverse."],
    ]},
  ]},
  {title:{"he": "לסיכום", "en": "Summary"}, pages:[
    {id:"review-products", title:{"he": "כפל מטריצות ופעולות שורה", "en": "Matrix multiplication and row operations"}, blocks:[
      ["item", "$(AB)_{ij} = \\sum_l a_{il} b_{lj}$. הכפל קיבוצי ומפלג, $I_m A = A I_n = A$, אבל הוא אינו חילופי. העמודות של $AB$ הן $A C_j(B)$, והשורות שלה הן צירופים של שורות $B$.", "$(AB)_{ij} = \\sum_l a_{il} b_{lj}$. Matrix multiplication is associative and distributive, and $I_m A = A I_n = A$, but it is noncommutative. The columns of $AB$ are $A C_j(B)$, and its rows are combinations of the rows of $B$."],
      ["item", "**מטריצה אלמנטרית** היא $f(I_m)$ עבור פעולת שורה אלמנטרית $f$, ו-$f(A) = f(I_m) A$. לכן סדרת פעולות שורה היא כפל משמאל ב-$E_k \\cdots E_1$.", "An **elementary matrix** is $f(I_m)$ for an elementary row operation $f$, and $f(A) = f(I_m) A$. Thus a sequence of row operations amounts to left multiplication by $E_k \\cdots E_1$."],
    ]},
    {id:"review-criteria", title:{"he": "הופכיות והתנאים להפיכות", "en": "Inverses and invertibility criteria"}, blocks:[
      ["item", "$A$ **הפיכה** אם יש $B$ עם $AB = BA = I$. ההופכית יחידה, $(AB)^{-1} = B^{-1} A^{-1}$, ומטריצות אלמנטריות הפיכות.", "$A$ is **invertible** if there is $B$ with $AB = BA = I$. The inverse is unique, $(AB)^{-1} = B^{-1} A^{-1}$, and elementary matrices are invertible."],
      ["item", "למטריצה ריבועית $A$, התנאים הבאים שקולים: $A$ הפיכה; $A \\sim I_n$; $A$ מכפלה של מטריצות אלמנטריות; $S_0(A) = \\{0\\}$.", "For a square matrix $A$ the following are equivalent. $A$ is invertible, $A \\sim I_n$, $A$ is a product of elementary matrices, and $S_0(A) = \\{0\\}$."],
    ]},
    {id:"review-algorithm", title:{"he": "מציאת ההופכית ותרגילי סיכום", "en": "Finding an inverse and review exercises"}, blocks:[
      ["item", "**האלגוריתם:** מדרגים את $[A \\mid I_n]$. אם מגיעים ל-$[I_n \\mid P]$, אז $A^{-1} = P$; אחרת $A$ אינה הפיכה.", "**Algorithm.** Reduce $[A \\mid I_n]$. If the result is $[I_n \\mid P]$, then $A^{-1} = P$. Otherwise $A$ is singular."],
      ["item", "למטריצה ריבועית, $AB = I$ גורר $BA = I$.", "For square matrices $AB = I$ implies $BA = I$."],
    ]},
  ]},
];
