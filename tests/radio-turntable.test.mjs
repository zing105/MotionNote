import assert from 'node:assert/strict';
import { normalizedAngle, nearestFront } from '../lib/radio-turntable.ts';
assert.equal(normalizedAngle(-90),270);
assert.equal(normalizedAngle(720),0);
assert.equal(nearestFront(350),360);
assert.equal(nearestFront(-350),-360);
assert.equal(nearestFront(110),0);
for(let a=-1080;a<=1080;a+=15) assert.ok(Math.abs(nearestFront(a)-a)<=180);
console.log('rotation wrap and shortest return passed');
