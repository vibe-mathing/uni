// Each topic starts at a declaration in the course mapping. Intervening remarks,
// examples and proofs stay in their original order, including after data regeneration.
const topics = [
  { id: 'systems', title: { he: 'מערכות משוואות ופתרונותיהן', en: 'Linear systems and their solutions' } },
  { id: 'matrix-equation', start: 'Vec',
    title: { he: 'וקטורים, מטריצות והמשוואה Ax = b', en: 'Vectors, matrices and Ax = b' } },
  { id: 'echelon-forms', start: 'IsZeroRow',
    title: { he: 'צורה מדורגת וצורה מדורגת קנונית', en: 'Echelon and reduced echelon forms' } },
  { id: 'solution-set', start: 'Les3.B₁_system',
    title: { he: 'קריאת קבוצת הפתרונות', en: 'Reading the solution set' } },
  { id: 'row-operations', start: 'RowStep',
    title: { he: 'פעולות שורה ושקילות שורה', en: 'Row operations and row equivalence' } },
  { id: 'augmented-matrix', start: 'augmented',
    title: { he: 'המטריצה המורחבת', en: 'The augmented matrix' } },
  { id: 'gaussian-elimination', start: 'GaussShape',
    title: { he: 'אלגוריתם גאוס ופתרון מערכות', en: 'Gaussian elimination and solving systems' } },
];

export function groupLesson3(items) {
  const groups = topics.map((topic) => ({ ...topic, items: [] }));
  let current = groups[0];
  for (const item of items) {
    const start = groups.find((g) => g.start && item.lean.startsWith('`' + g.start + '`'));
    if (start) current = start;
    current.items.push(item);
  }
  return groups;
}
