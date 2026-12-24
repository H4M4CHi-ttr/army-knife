function cell(text: string) {
  const match = /^\$?([A-Za-z]{1,3})\$?([1-9][0-9]{0,6})$/u.exec(text);
  if (!match) return null;
  let column = 0;
  for (const letter of match[1].toUpperCase()) {
    column = column * 26 + letter.charCodeAt(0) - 64;
  }
  const row = Number(match[2]);
  return column <= 16384 && row <= 1048576 ? { column, row } : null;
}

export function a1Range(input: string) {
  if (input.length > 25) return null;
  const parts = input.split(":");
  if (parts.length > 2) return null;
  const first = cell(parts[0]);
  const last = parts.length === 1 ? first : cell(parts[1]);
  if (!first || !last || first.row > last.row || first.column > last.column) return null;

  // A1 includes both ends. For zero-based half-open intervals only the start shifts.
  const bounds = {
    startRowIndex: first.row - 1,
    endRowIndex: last.row,
    startColumnIndex: first.column - 1,
    endColumnIndex: last.column,
  };
  const rows = bounds.endRowIndex - bounds.startRowIndex;
  const columns = bounds.endColumnIndex - bounds.startColumnIndex;
  return { bounds, rows, columns, cells: rows * columns, json: JSON.stringify(bounds, null, 2) };
}
