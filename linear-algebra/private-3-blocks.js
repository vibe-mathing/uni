import { esc, L } from '../assets/js/shell.js';
import { mathML } from './data/private-3-math.js';
import { pivotDiagram } from './private-4-diagram.js';

const label = (he,en) => L({he,en});

function inline(text,formulas) {
  return text.split('**').map((part,i) => {
    const html = part.split('$').map((token,j) => j % 2
      ? '<bdi class="lecture-inline-math" dir="ltr">'+formulas[token]+'</bdi>' : esc(token)).join('');
    return i % 2 ? '<strong>'+html+'</strong>' : html;
  }).join('');
}

function column(symbol,last) {
  return '<math dir="ltr"><mi>'+symbol+'</mi><mo>=</mo><mrow><mo>[</mo><mtable>'+
    ['1','⋮',last].map(index => '<mtr><mtd>'+(index === '⋮' ? '<mo>⋮</mo>' : '<msub><mi>'+symbol+'</mi><mi>'+index+'</mi></msub>')+'</mtd></mtr>').join('')+
    '</mtable><mo>]</mo></mrow></math>';
}

function comparison() {
  const rows = [
    [label('מהו?','What is it?'),column('b','m'),column('s','n')],
    [label('מספר הרכיבים','Number of entries'),label('m, כמספר המשוואות','m, the number of equations'),label('n, כמספר הנעלמים','n, the number of unknowns')],
    [label('נתון או מבוקש?','Given or sought?'),label('נתון כחלק מהמערכת','Given with the system'),label('מבוקש','Sought')],
    [label('כמה יש?','How many?'),label('אחד בדיוק','Exactly one'),label('אפס, אחד או יותר','Zero, one or more')],
    [label('משמעות הרכיב','Meaning of an entry'),label('bᵢ הוא אגף ימין של המשוואה ה-i','bᵢ is the right-hand side of equation i'),label('sⱼ הוא הערך שמציבים במקום xⱼ','sⱼ is the value substituted for xⱼ')],
  ];
  return '<div class="lecture-comparison"><table><thead><tr><td></td><th scope="col">'+label('תוצאה','Right-hand side')+'</th><th scope="col">'+label('פתרון','Solution')+'</th></tr></thead><tbody>'+
    rows.map(([h,b,s]) => '<tr><th scope="row">'+h+'</th><td>'+b+'</td><td>'+s+'</td></tr>').join('')+'</tbody></table></div>';
}

function staircase() {
  const entries = [[1,0,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,0,0]];
  function diagram(reduced, offset) {
    const cells = entries.map((row,i) => row.map((pivot,j) => {
      const first = row.indexOf(1);
      const value = pivot ? (reduced ? '1' : '■') : j < first || first < 0 || (reduced && [0,2,3].includes(j)) ? '0' : '∗';
      return '<text x="'+(24+23*j)+'" y="'+(25+26*i)+'" text-anchor="middle" fill="'+(pivot?'#bb4639':'currentColor')+'">'+value+'</text>';
    }).join('')).join('');
    return '<g transform="translate('+offset+' 0)"><path class="lecture-axis" d="M14 7H7V111H14 M155 7H162V111H155"/>'+cells+
      '<path d="M15 7V32H60V58H83V84H155" fill="none" stroke="#bb4639" stroke-width="1.7"/></g>';
  }
  return '<svg viewBox="0 0 350 118">'+diagram(false,0)+diagram(true,178)+'</svg>';
}

function geometricFigure(stretch) {
  const axes = stretch ? 'M16 66H235m-5 -3 5 3 -5 3 M125 124V8m-3 5 3 -5 3 5' : 'M16 119H236m-5 -3 5 3 -5 3 M115 135V5m-3 5 3 -5 3 5';
  const shapes = stretch
    ? '<circle cx="125" cy="66" r="42" class="lecture-before"/><ellipse cx="125" cy="66" rx="84" ry="21" class="lecture-after"/>'+
      [1,-1].flatMap(x => [1,-1].map(y => '<path class="lecture-trace" marker-end="url(#stretch-arrow)" d="M'+(125+x*29.7)+' '+(66+y*29.7)+'l'+(x*29.7)+' '+(-y*14.85)+'"/>')).join('')+
      '<path d="M125 66H209 M125 66V45" class="lecture-red-vector"/><path d="M125 66H167 M125 66V24" class="lecture-blue-vector"/><text x="163" y="81">1</text><text x="206" y="82">2</text><text x="111" y="28">1</text>'
    : '<path d="M115 119H195V79Z" class="lecture-before"/><path d="M115 119V39H75Z" class="lecture-after"/>'+
      '<path d="M115 119L195 79" class="lecture-blue-vector"/><path d="M115 119L75 39" class="lecture-red-vector"/><path d="M141 106A29 29 0 0 0 102 93" class="lecture-trace" marker-end="url(#rotation-arrow)"/>'+
      '<text x="124" y="90">90°</text><text x="198" y="76">v</text><text x="51" y="35">Rv</text><text x="191" y="134">2</text><text x="67" y="134">−1</text>';
  const id = stretch ? 'stretch-arrow' : 'rotation-arrow';
  return '<svg viewBox="0 0 250 143"><defs><marker id="'+id+'" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 6 3 0 6Z" fill="currentColor"/></marker></defs><path class="lecture-axis" d="'+axes+'"/>'+shapes+
    '<text x="238" y="'+(stretch?70:122)+'">x</text><text x="'+(stretch?131:121)+'" y="15">y</text></svg>';
}

function figure(id) {
  const title = id === 'stairs' ? label('צורת מדרגות וצורה מדורגת קנונית','Echelon and reduced echelon staircases')
    : id === 'rotation' ? label('סיבוב המשולש ברבע סיבוב נגד כיוון השעון','A triangle rotated a quarter-turn counterclockwise')
    : label('מעגל היחידה ותמונתו תחת מתיחה אופקית וכיווץ אנכי','The unit circle and its horizontally stretched and vertically compressed image');
  return '<figure class="lecture-figure" role="img" aria-label="'+esc(title)+'" dir="ltr">'+(id==='stairs'?staircase():geometricFigure(id==='stretch'))+'</figure>';
}

export function lectureBlocks(blocks,formulas = mathML,title = '') {
  const html = [];
  let list = false;
  for (const block of blocks) {
    const item = block[0] === 'item';
    if (!item && list) html.push('</ul>');
    if (item && !list) html.push('<ul>');
    list = item;
    if (block.diagram) html.push(pivotDiagram(block.diagram,title));
    else if (block.figure) html.push(figure(block.figure));
    else if (block.columns) {
      const header = block.columns.map(c => '<th scope="col">'+inline(L(c),formulas)+'</th>').join('');
      const rows = block.rows.map(row => '<tr>'+row.map(c => '<td>'+inline(L(c),formulas)+'</td>').join('')+'</tr>').join('');
      html.push('<div class="lecture-comparison"><table><thead><tr>'+header+'</tr></thead><tbody>'+rows+'</tbody></table></div>');
    }
    else if (block.inverseOperations) {
      const cells = block.inverseOperations.map(pair => '<tr>'+pair.map(tex =>
        '<td><bdi dir="ltr">'+formulas[tex]+'</bdi></td>').join('')+'</tr>').join('');
      html.push('<div class="lecture-comparison"><table><thead><tr><th scope="col">'+label('פעולת השורה של E','Row operation for E')+
        '</th><th scope="col">'+label('פעולת השורה של E⁻¹','Row operation for E⁻¹')+'</th></tr></thead><tbody>'+cells+'</tbody></table></div>');
    }
    else if (block.table) html.push(comparison());
    else if (block.length === 1) html.push('<div class="lecture-display" dir="ltr">'+formulas[block[0]]+'</div>');
    else {
      const tag = item ? 'li' : 'p';
      html.push('<'+tag+'>'+inline(label(block[1],block[2]),formulas)+'</'+tag+'>');
    }
  }
  if (list) html.push('</ul>');
  return '<div class="lecture-passage">'+html.join('')+'</div>';
}
