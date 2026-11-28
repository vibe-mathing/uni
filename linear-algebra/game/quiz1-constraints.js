import { choice, ex, grid, step, words } from './workbook-items.js';
import { quiz1System } from './quiz1-system.js';

const [firstEquation, secondEquation] = quiz1System.systems[0].equations;
const system = words(
  `נתונה מערכת מעל ℝ. המשוואה הראשונה היא ${firstEquation} והמשוואה השנייה היא ${secondEquation}.`,
  `Consider the system over ℝ. Its first equation is ${firstEquation} and its second equation is ${secondEquation}.`,
);

export const quiz1Constraints = [
  {
    ...ex('quiz1-1b1', 3, '1ב(1)', [
      step('האם למערכת יש פתרון המקיים x₂ = 3?',
        'Does the system have a solution with x₂ = 3?',
        choice(words('קיים פתרון עם x₂ = 3', 'A solution with x₂ = 3 exists'), true)),
      step('כתבו פתרון כזה כווקטור עמודה. שלושת הרכיבים צריכים לקיים את שתי המשוואות.',
        'Enter such a solution as a column vector. Its three coordinates must satisfy both equations.',
        grid('x', [[2], [3], [1]], undefined, ['x₁', 'x₂', 'x₃'])),
    ], {}, system),
    concept: 'Les3.B₁_system', section: 'solution-set',
  },
  {
    ...ex('quiz1-1b2', 3, '1ב(2)', [
      step('הציבו x₂ = 3 וגם x₃ = 2. איזה ערך של x₁ נדרש בכל אחת משתי המשוואות?',
        'Substitute x₂ = 3 and x₃ = 2. What value of x₁ does each of the two equations require?',
        grid(words('x₁ לפי המשוואה הראשונה', 'x₁ from the first equation'), [[-3]]),
        grid(words('x₁ לפי המשוואה השנייה', 'x₁ from the second equation'), [[0]])),
      step('השוו את שני הערכים שמצאתם. האם קיים וקטור המקיים את שתי המשוואות ואת שני התנאים יחד?',
        'Compare the two values you found. Can a single vector satisfy both equations and both conditions?',
        choice(words('קיים פתרון עם x₂ = 3 וגם x₃ = 2', 'A solution with x₂ = 3 and x₃ = 2 exists'), false)),
    ], {}, system),
    concept: 'solutions_eq_empty_of_reducedEchelon', section: 'solution-set',
  },
];
