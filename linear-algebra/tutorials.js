import { words } from './game/workbook-items.js';

export const tutorials = {
  4:{title:words('מערכות משוואות ושקילות שורה','Linear systems and row equivalence'),notes:[
    words('התחילו בקביעת השדה. מעל ℂ פרמטר חופשי מקבל כל ערך מרוכב. מעל ℤₚ יש לכל פרמטר p אפשרויות, וכל פעולת חשבון מתבצעת מודולו p.',
      'Identify the field first. A free parameter over ℂ takes any complex value. Over ℤₚ it has p choices and arithmetic is modulo p.'),
    words('שתי מטריצות מאותו סדר שקולות שורה אם אפשר לעבור מאחת לשנייה בסדרה של פעולות שורה אלמנטריות. צורות קנוניות שוות מוכיחות שקילות. צורות שונות מפריכות אותה.',
      'Two same-sized matrices are row equivalent when elementary row operations connect them. Equal reduced forms prove equivalence. Different reduced forms disprove it.')]},
  5:{title:words('מספרים מרוכבים ומערכות משוואות','Complex numbers and systems of equations'),notes:[
    words('בהצגה z = a + bi אפשר להשוות חלק ממשי וחלק מדומה בנפרד. לחילוק כופלים מונה ומכנה בצמוד המכנה. לחזקה או לשורשים נוח לכתוב z = r·exp(iθ), כאשר r = √(a² + b²). אם r > 0, בוחרים זווית θ המקיימת cos θ = a/r וגם sin θ = b/r, כך שהזווית ברביע המתאים. השורשים מסדר n של z ≠ 0 הם בעלי רדיוס ⁿ√r וזוויות (θ + 2πk)/n עבור k = 0,…,n−1.',
      'For z = a + bi, equate real and imaginary parts separately. For division multiply numerator and denominator by the conjugate of the denominator. In polar form z = r·exp(iθ), where r = √(a² + b²). For r > 0 choose θ with cos θ = a/r and sin θ = b/r to get the correct quadrant. The nth roots of z ≠ 0 have radius ⁿ√r and arguments (θ + 2πk)/n for k = 0,…,n−1.'),
    words('למערכת הומוגנית, קבוצת הפתרונות קובעת את השורות שאינן אפס של הצורה המדורגת הקנונית. במערכת עם פרמטרים יש לבדוק בנפרד כל ערך שעבורו ציר מתאפס.',
      'For a homogeneous system, the solution set determines the nonzero rows of its reduced form. In a system with parameters, check separately each value at which a pivot vanishes.')]},
  6:{title:words('אלגברת המטריצות','Matrix algebra'),notes:[
    words('מטריצות מסדר m×n שוות כאשר כל האיברים המתאימים שווים. מחברים וכופלים בסקלר איבר־איבר. החיבור חילופי וקיבוצי, עם ניטרלי 0 ונגדי −A. מתקיים 1·A = A, ‏0·A = 0, ‏(α+β)A = αA + βA וכן α(A+B) = αA + αB.',
      'Matrices of size m×n are equal when corresponding entries agree. Addition and scalar multiplication are entrywise. Addition is commutative and associative, with zero matrix and negative −A. We have 1·A = A, 0·A = 0, (α+β)A = αA + βA and α(A+B) = αA + αB.'),
    words('אם A מסדר m×n ו־B מסדר n×p אז AB מסדר m×p. מחשבים (AB)ᵢⱼ לפי שורה i של A ועמודה j של B. הכפל קיבוצי, מתפלג משני הצדדים ומקיים (αA)B = A(αB) = α(AB). במטריצת היחידה יש 1 באלכסון ו־0 ביתר המקומות, ולכן IₘA = AIₙ = A.',
      'If A is m×n and B is n×p, AB is m×p. Entry (i,j) is row i of A dotted with column j of B. Multiplication is associative, distributes on both sides and satisfies (αA)B = A(αB) = α(AB). The identity matrix has diagonal ones and all other entries zero, giving IₘA = AIₙ = A.'),
    words('כל עמודה במכפלה מתקבלת מ־ACⱼ(B), וכל שורה מ־Rᵢ(A)B. וקטור היחידה eⱼ הוא העמודה שיש בה 1 במקום j בלבד. לכן Aeⱼ = Cⱼ(A) ו־eᵢᵀA = Rᵢ(A). מערכת משוואות נכתבת Ax = b. פתרון פרטי מזיז את קבוצת הפתרונות ההומוגנית אל קבוצת פתרונות המערכת.',
      'Each column of AB is ACⱼ(B) and each row is Rᵢ(A)B. The unit vector eⱼ has its only nonzero entry, 1, in position j. Thus Aeⱼ = Cⱼ(A) and eᵢᵀA = Rᵢ(A). A system is written Ax = b. Adding a particular solution translates the homogeneous solution set onto the solution set of the system.')]},
};
