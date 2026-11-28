import { words, grid, selection } from './workbook-items.js';
import { checkGeneralElement } from './general-element.js';

export function tutorial(n, part, he, en, context, steps, matrices = {}) {
  return {id:'tut'+n+'-'+part,lesson:n,tutorial:n,section:'tutorial',part,title:words(he,en),context,steps,matrices,
    source:words('תרגול '+n+' · '+part,'Tutorial '+n+' · '+part)};
}
export const pair = (label,a,b) => grid(label,[[a,b]],['Re','Im']);
export const scalar = (label,value) => grid(label,[[value]]);
export const select = (label,correct,options) => selection(label,correct,
  options.map(([value,he,en]) => ({value,label:words(he,en || he)})));
export const reduction = (label,matrix,modulus) => ({label,reduction:{matrix,modulus}});
export const general = (matrix,label='x') => ({label,longText:true,check:([value]) =>
  checkGeneralElement(matrix.map(row => row.map(String)),value) ? {index:0,code:'value',detail:words(
    'בדקו שהביטוי מקיים את המשוואות וכולל את כל הפתרונות.',
    'Check that the expression satisfies the equations and spans the entire solution set.')} : null});
