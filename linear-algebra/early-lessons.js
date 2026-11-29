import { lesson1Text } from './lesson-1-text.js';
import { lesson2Text } from './lesson-2-text.js';
import { lesson3Text } from './lesson-3-text.js';

export const earlyKey = item => item.label + '/' + (item.lean.match(/\x60([^\x60]+)\x60/)?.[1] || item.wording);
export const earlyTexts = [lesson1Text, lesson2Text, lesson3Text];
const matrices = {};
function residueTables(n) {
  const residues = Array.from({length:n},(_,i) => i);
  const table = (sign,op) => [[sign,...residues],...residues.map(a => [a,...residues.map(b => op(a,b)%n)])];
  return {'a + b':table('+',(a,b) => a+b),'a·b':table('·',(a,b) => a*b)};
}
matrices['ℤ₂/zmod2_one_add_one'] = residueTables(2);
matrices['tables of ℤ₅/zn5_inverses'] = residueTables(5);
const system = {A:[[2,1,1],[1,0,-1]],b:[[4],[0]]};
for (const key of ['example/Les3.A','def/Les3.A','example/Les3.A_mulVec_example','example/Les3.system_solutions']) matrices[key] = system;
matrices['example/Les3.mat_add_example'] = {A:[[1,0,2],[-1,3,1]],B:[[2,1,0],[1,1,-1]]};
matrices['example/Les3.mulVec_example'] = {A:[[1,2,0],[3,-1,4]],x:[[1],[1],[2]]};
matrices['example/Les3.R'] = {R:[[0,-1],[1,0]]};
matrices['example/Les3.D'] = {D:[[2,0],[0,'1/2']]};
const A1 = [[1,2,0],[0,0,3],[0,0,0]], B1 = [[1,2,0,0,3],[0,0,1,0,-1],[0,0,0,1,2],[0,0,0,0,0]];
matrices['examples/Les3.A₁_isEchelonWith'] = {'A₁':A1,'A₂':[[0,1,4],[2,0,1]],'A₃':[[1,1],[0,0],[0,1]]};
matrices['examples/Les3.B₁_isReducedEchelonWith'] = {'B₁':B1,'B₂':A1,'B₃':[[1,1],[0,1]]};
for (const key of ['example/Les3.B₁_system','example/Les3.B₁_leadingCols','example/Les3.B₁_solutions']) matrices[key] = {'B₁':B1};
matrices['example/Les3.row_ops_example'] = {A:[[0,2,4],[1,1,1]],R:[[1,0,-1],[0,1,2]]};
matrices['example/Les3.SA'] = {'[A | b]':[[0,2,-2,2,10],[1,1,1,0,3],[2,1,3,1,7]],R:[[1,0,2,0,1],[0,1,-1,0,2],[0,0,0,1,3]]};

export const earlyContent = Object.fromEntries(earlyTexts.map((catalog,i) => [i+1,{
  key:earlyKey, wording:item => catalog[earlyKey(item)], matrices,
}]));

// Lecture exercises can recur in the closing list. Each link opens the same student draft.
export const characteristicExercises = ['char2-double','char2-neg','char2-square','char3-cube','char-prime-6','tut1-11','tut1-12'];
const links = {
  'exercise/zmod2_fieldAxioms':['les1-residue-fields'], 'exercise 1/zmod2_fieldAxioms':['les1-residue-fields'],
  'case 2 (exercise)/FieldAxioms.mul_zero':['zero-right-factor','right-zero'], 'exercise 2/FieldAxioms.mul_zero':['zero-right-factor','right-zero'],
  'exercise 3/complex_zero_eq':['les1-complex-identities'], 'proof, case 1/FieldAxioms.zero_mul':['zero-mul'],
  'notation/field_sub_def':['move-term','sub-zero','neg-sum'], 'axiom 9/FieldAxioms.mul_add':['diff-sq'],
  'axiom 0/+':['add-eqs','mul-eqs'], 'axiom 8/FieldAxioms.exists_inv':['move-factor','linear-exists'],
  'theorem/FieldAxioms.mul_eq_zero_iff':['sq-eq','neg-self'],
  'examples/fieldChar_rat':['char2-double','char2-neg'], 'lemma/nsmul_one_add':['char2-square','char3-cube'],
  'tables of ℤ₅/zn5_inverses':['z5-inv-two'], 'corollary/zn_fieldAxioms':['z7-linear'],
};
export const earlyLinks = key => links[key] || [];
