export type Order = 'ascending' | 'descending' | undefined;

/** What a click on a column does: ascending, then descending, then back to the default order. */
export const nextOrder = (order: Order): Order =>
  order === undefined ? 'ascending' : order === 'ascending' ? 'descending' : undefined;

/** Rows in the default order go in, and equal ones stay in it. Numbers sort as numbers. */
export function sortRows<T>(rows: T[], value: (row: T) => string, order: Order): T[] {
  if (!order) return [...rows];
  const sign = order === 'ascending' ? 1 : -1;
  const compare = new Intl.Collator('en', { numeric: true }).compare;
  return [...rows].sort((a, b) => sign * compare(value(a), value(b)));
}
