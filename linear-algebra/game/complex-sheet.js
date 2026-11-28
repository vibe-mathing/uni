import { words, grid, step, ex } from './workbook-items.js';
import { number } from './gaussian.js';

// Write the argument as a multiple of π. Every full turn represents the same point.
export function turns(value) {
  const [n, d = 1n] = number(value).split('/').map(BigInt);
  const period = 2n * d;
  return number(`${(n % period + period) % period}/${d}`);
}

// Roots form a set: accept any order, with each solution present exactly once.
export function rootTable(label, entries, columns, normalize = number) {
  const answer = grid(label, entries, columns);
  answer.check = values => {
    const width = columns.length;
    const remaining = new Set(entries.map(row => row.map(normalize).join(',')));
    for (let i = 0; i < entries.length; i++) {
      const row = [];
      for (let j = 0; j < width; j++) {
        const index = i * width + j;
        try { row.push(normalize(values[index])); }
        catch { return {index, code:'number'}; }
      }
      if (!remaining.delete(row.join(','))) return {index:i*width, code:'roots'};
    }
    return null;
  };
  return answer;
}

function polar(label, squareRadius, angle) {
  const answer = grid(label, [[squareRadius,angle]], ['r = √□','θ / π']);
  answer.check = values => {
    for (const [index, normalize] of [number, turns].entries()) {
      try {
        if (normalize(values[index]) !== normalize(answer.entries[0][index])) return {index,code:'value'};
      } catch { return {index,code:'number'}; }
    }
    return null;
  };
  return answer;
}

const polarGiven = words('יהיו z = 1 − i ו־w = −√3 + i בשדה ℂ.', 'Let z = 1 − i and w = −√3 + i in ℂ.');
const polarHe = 'השלימו את המספר שמתחת לשורש ברדיוס ואת המקדם של π בזווית. אפשר לבחור כל זווית שקולה.';
const polarEn = 'Enter the radicand of the radius and the coefficient of π in the angle. Any equivalent angle is accepted.';
const axes = ['Re','Im'];
const plane = {
  label:words('המישור המרוכב · מעגל ברדיוס 2','Complex plane · circle of radius 2'),
  plane:['(2, 0)','(1, √3)','(−1, √3)','(−2, 0)','(−1, −√3)','(1, −√3)']
    .map(coordinates => ({coordinates})),
  check(values) {
    const correct = [false,true,false,true,false,true];
    const index = correct.findIndex((selected,i) => values[i] !== String(selected));
    return index === -1 ? null : {index,code:'plane'};
  },
};

export const complexSheet = [
  ex('ex2-2a',1,'2א',[
    step('כתבו z = x + yi. השוו חלקים ממשיים ומדומים והשלימו את אגפי ימין.',
      'Write z = x + yi. Equate real and imaginary parts and fill in the right-hand sides.',
      grid('x² − y²', [[-3]]), grid('2xy', [[4]])),
    step('מצאו את כל השורשים. כתבו בכל שורה פתרון אחד, בכל סדר.',
      'Find all roots. Enter one solution per row in any order.',
      rootTable('z', [[1,2],[-1,-2]], axes)),
  ],{},words('מצאו את כל הפתרונות של z² = −3 + 4i בשדה ℂ.', 'Find all solutions of z² = −3 + 4i in ℂ.')),
  ex('ex2-2b',1,'2ב',[
    step('השלימו לריבוע. מצאו c ו־d כך שהמשוואה תיכתב בצורה (z + c)² = d.',
      'Complete the square. Find c and d so the equation becomes (z + c)² = d.', grid('(z + c)² = d',[[1,-4]],['c','d'])),
    step('מצאו את שני הפתרונות בשדה ℂ, בכל סדר.', 'Find both complex solutions in any order.',
      rootTable('z',[[-1,2],[-1,-2]], axes)),
  ],{},words('פתרו בשדה ℂ את המשוואה z² + 2z + 5 = 0.', 'Solve z² + 2z + 5 = 0 in ℂ.')),
  ex('ex2-2c',1,'2ג',[
    step('כתבו z = x + yi והשוו חלקים מדומים. כאשר y ≠ 0, מהו x? הציבו אותו בשוויון החלקים הממשיים ומצאו את y².',
      'Write z = x + yi and compare imaginary parts. When y ≠ 0, find x. Substitute in the real-part equation to find y².',
      grid('y ≠ 0',[['-1/2','3/4']],['x','y²'])),
    step('כללו גם את המקרה y = 0. כתבו כל פתרון בצורה z = x + c√3·i והזינו x ו־c, בכל סדר של השורות.',
      'Include the case y = 0. Write each solution as z = x + c√3·i and enter x and c, in any row order.',
      rootTable('z = x + c√3·i',[[0,0],[1,0],['-1/2','1/2'],['-1/2','-1/2']],['x','c'])),
  ],{},words('מצאו את כל z ∈ ℂ שעבורם הצמוד של z שווה ל־z².', 'Find every z ∈ ℂ whose conjugate equals z².')),
  ex('ex2-3a',1,'3א',[
    step(polarHe,polarEn,polar('z',2,'-1/4'),polar('w',4,'5/6')),
  ],{},polarGiven),
  ex('ex2-3b',1,'3ב',[
    step('חשבו את החזקות באמצעות נוסחת דה־מואבר. הזינו את החלק הממשי והמדומה של כל תוצאה.',
      'Use De Moivre’s formula to calculate the powers. Enter real and imaginary parts for each result.',
      grid('z⁸',[[16,0]],axes),grid('w⁶',[[-64,0]],axes)),
  ],{},polarGiven),
  ex('ex2-3c',1,'3ג',[
    step('כתבו את zw בהצגה קוטבית. '+polarHe, 'Write zw in polar form. '+polarEn, polar('zw',8,'7/12')),
  ],{},polarGiven),
  ex('ex2-3d',1,'3ד',[
    step('מצאו את הרדיוס המשותף ואת שלוש הזוויות של השורשים. הזינו כל זווית כמקדם של π, בכל סדר.',
      'Find the common radius and the three arguments of the roots. Enter each angle as a multiple of π, in any order.',
      grid('r',[[2]]),rootTable('θ / π',[['1/3'],['1'],['5/3']],['θ / π'],turns)),
    step('סמנו במישור המרוכב את שלושת הפתרונות שמצאתם.', 'Mark your three solutions on the complex plane.',plane),
  ],{},words('מצאו את כל השורשים של z³ = −8 בשדה ℂ וסמנו אותם במישור המרוכב.',
    'Find all the roots of z³ = −8 in ℂ and mark them on the complex plane.')),
];
