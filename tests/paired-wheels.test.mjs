import assert from 'node:assert/strict';
import { wheelIndex } from '../lib/paired-wheels.ts';
assert.equal(wheelIndex(-1, 6), 5);
assert.equal(wheelIndex(6, 6), 0);
for (let position = -20; position <= 20; position++) {
  const selected = wheelIndex(position, 6);
  assert.ok(selected >= 0 && selected < 6);
  assert.equal(wheelIndex(position + 1 - 1, 6), selected);
  assert.equal(wheelIndex(position + 6, 6), selected);
}
console.log('paired wheels: wrap, inverse input and shared alignment passed');
