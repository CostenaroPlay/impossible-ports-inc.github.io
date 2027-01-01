import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rank, rankApart, score } from '../src/leaderboard.ts';
import { byLoader } from '../src/loaders.ts';

const item = (collection: string, target: string, stage = 'released', alsoOn: string[] = []) => ({
  id: '',
  collection,
  data: { target, alsoOn, stage },
});

test('counts released ports, upcoming ports and emulators apart', () => {
  assert.deepEqual(
    score([item('ports', 'saturn'), item('ports', 'saturn', 'upcoming'), item('emulators', 'saturn', 'upcoming'), item('ports', 'n64')]),
    [
      { target: 'saturn', released: 1, upcoming: 1, emulators: 1, emulated: 0 },
      { target: 'n64', released: 1, upcoming: 0, emulators: 0, emulated: 0 },
    ],
  );
});

test('gives every console it runs on a point', () => {
  assert.deepEqual(
    score([item('ports', 'dreamcast', 'released', ['naomi', 'naomi2', 'dreamcast'])]).map(({ target, released }) => [target, released]),
    [['dreamcast', 1], ['naomi', 1], ['naomi2', 1]],
  );
});

test('counts an emulated port once, and not where it runs natively', () => {
  const port = { ...item('ports', 'dreamcast', 'released', ['naomi']), id: 'p' };
  const [a, b, c] = ['mister', 'mister', 'naomi'].map((target) => item('emulators', target));
  const scores = score([port, a, b, c], [a, b, c].map((emulator) => ({ port, emulator })));
  assert.deepEqual(scores.map(({ target, emulated }) => [target, emulated]), [['dreamcast', 0], ['naomi', 0], ['mister', 1]]);
});

test('takes the hosts from the caller, for consoles that load the releases of another', () => {
  const scores = score([item('ports', 'dreamcast'), item('emulators', 'dreamcast')], [], ({ data }) => [data.target, 'naomi']);
  assert.deepEqual(scores.map(({ target, released, emulators }) => [target, released, emulators]), [['dreamcast', 1, 1], ['naomi', 1, 1]]);
});

test('groups consoles by the program they use', () => {
  const of = (name: string, via: string) => ({ name, via, console: 'dreamcast', url: 'https://example.com/' });
  assert.deepEqual(byLoader([of('A', 'x'), of('B', 'y'), of('C', 'x')]).map(({ name, via }) => [name, via]), [['A, C', 'x'], ['B', 'y']]);
});

test('ranks by total, then by ports, and shares the rank on a full tie', () => {
  const of = (target: string, released: number, emulators: number) => ({ target, released, upcoming: 0, emulators, emulated: 0 });
  const ranked = rank([of('a', 1, 2), of('b', 2, 1), of('d', 1, 0), of('c', 1, 0), of('e', 0, 1), of('f', 9, 0)]);
  assert.deepEqual(
    ranked.map((r) => [r.rank, r.target]),
    [[1, 'f'], [2, 'b'], [3, 'a'], [4, 'c'], [4, 'd'], [6, 'e']],
  );
});

test('ranks FPGA consoles among themselves, after the others', () => {
  const of = (target: string, released: number) => ({ target, released, upcoming: 0, emulators: 0, emulated: 0 });
  const ranked = rankApart([of('mister', 9), of('saturn', 2), of('m64', 1), of('dreamcast', 3)], new Set(['mister', 'm64']));
  assert.deepEqual(
    ranked.map((r) => [r.rank, r.target, r.fpga]),
    [[1, 'dreamcast', false], [2, 'saturn', false], [1, 'mister', true], [2, 'm64', true]],
  );
});
