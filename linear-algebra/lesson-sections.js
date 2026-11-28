// Course declarations mark topic boundaries even when the catalog is regenerated.
export function groupLessonItems(items, topics) {
  const groups = topics.map((topic) => ({ ...topic, items: [] }));
  let current = groups[0];
  for (const item of items) {
    const start = groups.find((g) => g.start && item.lean.startsWith('`' + g.start + '`'));
    if (start) current = start;
    current.items.push(item);
  }
  return groups;
}

const labels = {
  intro: { he: 'מבוא', en: 'Introduction' }, notation: { he: 'סימונים', en: 'Notation' },
  types: { he: 'שלושת הסוגים', en: 'Three types' }, explicit: { he: 'פעולות הפוכות', en: 'Inverse operations' },
  moreover: { he: 'פעולות על מטריצת היחידה', en: 'Operations on the identity' },
  algorithm: { he: 'האלגוריתם', en: 'Algorithm' }, correctness: { he: 'נכונות האלגוריתם', en: 'Correctness' },
  summary: { he: 'סיכום', en: 'Summary' },
};
export function lessonItemLabel(item) {
  return labels[item.label] || item.label.match(/\(\d\).*|\d+$/)?.[0] || '';
}
