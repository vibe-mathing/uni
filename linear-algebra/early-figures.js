import { L, esc, mathText } from '../assets/js/shell.js';

const figures = {
  'figure/one_lt_sqrt_two': {
    he:'ישר המספרים. שורש שתיים נמצא כ־41% מהדרך בין 1 ל־2.',
    en:'Number line. The square root of two is about 41% of the way from 1 to 2.',
    html:'<div class="number-line">'+[[0,'1'],[100*(Math.SQRT2-1),'√2'],[100,'2']].map(([x,s]) =>
      '<span style="left:'+x+'%"><b>'+mathText(s)+'</b></span>').join('')+'</div>',
  },
  'figure/natSet_subset_intSet': {
    he:'כל מסגרת מכילה את הקבוצה הקודמת. הדוגמאות בכל שכבה הן 1, מינוס 3, חצי, שורש שתיים ו־i.',
    en:'Each box contains the preceding set. Successive layers contain 1, minus 3, a half, the square root of two and i.',
    html:[['ℕ','1'],['ℤ','−3'],['ℚ','½'],['ℝ','√2'],['ℂ','i']].reduce((nested,[set,value]) =>
      '<span class="number-set"><b>'+set+'</b> <span>'+mathText(value)+'</span>'+nested+'</span>',''),
  },
  'picture/complex_plane': {
    he:'המישור המרוכב. הנקודה 1 + 2i נמצאת יחידה ימינה ושתי יחידות מעל הראשית.',
    en:'Complex plane. The point 1 + 2i lies one unit to the right and two units above the origin.',
    html:'<div class="complex-axes"><b class="re">Re</b><b class="im">Im</b><span class="imag-value">2</span><span class="real-value">1</span><span class="complex-point">1 + 2i</span><span class="complex-origin">0</span></div>',
  },
  'figure/primes_le_twelve': {
    he:'המספרים 1 עד 12. הראשוניים 2, 3, 5, 7 ו־11 מוקפים בעיגול.',
    en:'Numbers 1 to 12. The primes 2, 3, 5, 7 and 11 are circled.',
    html:'<div class="prime-strip">'+Array.from({length:12},(_,i) => '<span class="'+([2,3,5,7,11].includes(i+1)?'prime':'')+'">'+(i+1)+'</span>').join('')+'</div>',
  },
};

export function earlyFigure(key) {
  const f = figures[key];
  return f ? '<div class="course-figure" dir="ltr" role="img" aria-label="'+esc(L(f))+'">'+f.html+'</div>' : '';
}
