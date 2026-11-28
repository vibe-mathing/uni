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
