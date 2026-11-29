import { esc } from '../assets/js/shell.js';

// The source diagrams mark rectangles by their first and last cells (one-based).
export function pivotDiagram(diagram,title) {
  const {rows,zero,search,columns,rowLabels,marks} = diagram;
  const inside = ([top,left,bottom,right],i,j) => i>=top && i<=bottom && j>=left && j<=right;
  const header = Object.keys(columns).length ? '<thead><tr>'+Array.from(rows[0],(_,j)=>
    '<th scope="col">'+esc(columns[j+1] || '')+'</th>').join('')+'</tr></thead>' : '';
  const body = rows.map((line,rowIndex)=>{
    const i=rowIndex+1;
    const cells = Array.from(line,(symbol,columnIndex)=>{
      const j=columnIndex+1;
      const styles=[];
      if (zero.some(rect=>inside(rect,i,j))) styles.push('zero-block');
      const changed=marks.find(([r,c])=>r===i && c===j);
      if (changed || symbol==='■') styles.push(changed?.[2]==='blue' ? 'changed-zero' : 'changed-pivot');
      const rect=search.find(rect=>inside(rect,i,j));
      if (rect) {
        styles.push('search-block');
        if (i===rect[0]) styles.push('search-top');
        if (j===rect[1]) styles.push('search-left');
        if (i===rect[2]) styles.push('search-bottom');
        if (j===rect[3]) styles.push('search-right');
      }
      if (j===1) styles.push('matrix-left');
      if (j===line.length) styles.push('matrix-right');
      return '<td class="'+styles.join(' ')+'">'+esc(symbol)+'</td>';
    }).join('');
    return '<tr>'+cells+(Object.keys(rowLabels).length ? '<th scope="row">'+esc(rowLabels[i] || '')+'</th>' : '')+'</tr>';
  }).join('');
  return '<figure class="pivot-diagram"><div class="pivot-scroll" dir="ltr"><table aria-label="'+esc(title)+'">'+header+'<tbody>'+body+'</tbody></table></div></figure>';
}
