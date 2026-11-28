// Citations are displayed and saved as one-based row numbers. Keep the student's
// separators and unfinished input when a deletion or an undo changes the numbering.
export const blankRow = () => ({ claim: '', reason: '', cited: '' });
export const citationTokens = (text) => text.split(/[\s,;]+/).filter(Boolean);

// Early drafts stored the rows directly. Current drafts also store undo history.
export function savedRows(draft) {
  const rows = Array.isArray(draft) ? draft : draft?.rows;
  return Array.isArray(rows) ? rows : [];
}

export function hasDraftWork(draft) {
  return savedRows(draft).some((row) => [row?.claim, row?.reason, row?.cited]
    .some((field) => typeof field === 'string' && field.trim() !== ''));
}

function rewriteCitations(rows, change) {
  for (const row of rows) {
    row.cited = row.cited.replace(/[^\s,;]+/g, change);
  }
}

// Insert checked intermediate steps immediately before the student's target.
// Deleted rows carry citations from the table as it stood when they were deleted.
export function insertIntermediateRows(rows, deletions, index, intermediate) {
  const shift = (entries, before) => rewriteCitations(entries, token => {
    const n = Number(token);
    return Number.isInteger(n) && n > before ? String(n + intermediate.length) : token;
  });
  shift(rows, index);
  let before = index;
  for (const deleted of [...deletions].reverse()) {
    if (deleted.index < before) before++;
    else deleted.index += intermediate.length;
    shift([deleted.row], before);
  }
  rows.splice(index, 0, ...intermediate);
}

export function deleteRow(rows, deletions, index) {
  const number = index + 1;
  const oldLength = rows.length;
  // Two deletions at the same position must be independently reversible.
  const base = `×${number}`;
  const marker = deletions.some((entry) => entry.marker === base) ? `${base}.${deletions.length + 1}` : base;
  const [row] = rows.splice(index, 1);
  deletions.push({ index, row, marker, wasOnlyRow: oldLength === 1 });
  rewriteCitations(rows, (token) => {
    const n = Number(token);
    if (n === number) return marker;
    return Number.isInteger(n) && n > number && n <= oldLength ? String(n - 1) : token;
  });
  if (!rows.length) rows.push(blankRow());
}

export function undoDeletion(rows, deletions) {
  const { index, row, marker, wasOnlyRow } = deletions.pop();
  if (wasOnlyRow && rows.length === 1 && !rows[0].claim && !rows[0].reason && !rows[0].cited) {
    rows.pop();
  }
  rewriteCitations(rows, (token) => {
    if (token === marker) return String(index + 1);
    const n = Number(token);
    return Number.isInteger(n) && n > index && n <= rows.length ? String(n + 1) : token;
  });
  rows.splice(index, 0, row);
  return index;
}
