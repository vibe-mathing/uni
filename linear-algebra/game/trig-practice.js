import { words, grid, step } from './workbook-items.js';

export const trigPractice = [
  {
    id: 'trig-unit-circle', lesson: 1, concept: 'complex_plane',
    title: words('ממספר מרוכב לנקודה על מעגל היחידה', 'From a complex number to the unit circle'),
    context: words('תרגיל מקורי בעקבות שיעור 1. בשדה ℂ נתון z = −3 + 4i. הזווית θ נמדדת מהכיוון החיובי של הציר הממשי נגד כיוון השעון.',
      'Original exercise based on Lesson 1. Let z = −3 + 4i in ℂ. Measure θ counterclockwise from the positive real axis.'),
    steps: [
      step('חשבו את המרחק של z מראשית הצירים.', 'Find the distance from z to the origin.', grid('|z|', [[5]])),
      step('חלקו את z בערכו המוחלט. מהן הקואורדינטות של הנקודה שהתקבלה על מעגל היחידה?',
        'Divide z by its modulus. What are the coordinates of the resulting point on the unit circle?',
        grid('z / |z|', [['-3/5', '4/5']], ['cos θ', 'sin θ'])),
    ],
  },
  {
    id: 'trig-quarter-turn', lesson: 3, section: 'matrix-equation', concept: 'Les3.R',
    title: words('סיבוב של רבע מעגל', 'A quarter-turn rotation'),
    context: words('תרגיל מקורי בעקבות דוגמת הסיבוב בשיעור 3. לנקודה P = (3, 4) זווית קוטבית θ. מסובבים אותה סביב הראשית ב־π/2 נגד כיוון השעון.',
      'Original exercise based on the rotation in Lesson 3. Point P = (3, 4) has polar angle θ. Rotate it counterclockwise about the origin by π/2.'),
    steps: [
      step('השלימו את הסינוס והקוסינוס של הזווית החדשה בעזרת נוסחאות החיבור.',
        'Use the addition formulas to find the sine and cosine of the new angle.',
        grid('θ + π/2', [['-4/5', '3/5']], ['cos(θ + π/2)', 'sin(θ + π/2)'])),
      step('הסיבוב שומר על המרחק מהראשית. מצאו את הקואורדינטות החדשות.',
        'The rotation preserves the distance to the origin. Find the new coordinates.', grid('R(P)', [[-4, 3]], ['x', 'y'])),
    ],
  },
];
