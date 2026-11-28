export const words = (he, en) => ({he, en});
export const grid = (label, entries, columns, rows) => ({label, entries, columns, rows});
export const step = (he, en, ...answers) => ({prompt: words(he, en), answers});
export const choice = (label, expected) => ({label, choice: expected});
export const selection = (label, correct, options) => ({label, correct, options});
export const ex = (id, lesson, part, steps, matrices = {}, context) =>
  ({id, lesson, part, sheet: id.split('-')[0], steps, matrices, context});
