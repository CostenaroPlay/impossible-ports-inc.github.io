import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nextOrder, sortRows, type Order } from '../src/sort.ts';

const rows = [
  { name: 'PSP', total: '100' },
  { name: 'Nintendo 64', total: '20' },
  { name: '3DO', total: '20' },
  { name: 'Nintendo 3DS', total: '9' },
];
const names = (key: 'name' | 'total', order: Order) => sortRows(rows, (row) => row[key], order).map(({ name }) => name);

test('a column goes ascending, descending, and back to the default order', () => {
  const first = nextOrder(undefined);
  assert.equal(first, 'ascending');
  assert.equal(nextOrder(first), 'descending');
  assert.equal(nextOrder(nextOrder(first)), undefined);
});

test('numbers sort by value, and ties keep the default order both ways', () => {
  assert.deepEqual(names('total', 'ascending'), ['Nintendo 3DS', 'Nintendo 64', '3DO', 'PSP']);
  assert.deepEqual(names('total', 'descending'), ['PSP', 'Nintendo 64', '3DO', 'Nintendo 3DS']);
});

test('names sort alphabetically, and no order is the default one', () => {
  assert.deepEqual(names('name', 'ascending'), ['3DO', 'Nintendo 3DS', 'Nintendo 64', 'PSP']);
  assert.deepEqual(names('name', undefined), rows.map(({ name }) => name));
});
