import assert from 'node:assert/strict';
import { rippleAngle } from '../lib/ripple-motion.ts';
for (let i=0;i<4;i++) {
  assert.equal(rippleAngle(0,i),0);
  assert.equal(rippleAngle(10,i),360);
  assert.equal(rippleAngle(-2,i),0);
  assert.equal(rippleAngle(12,i),360);
  const forward=[0,1,3,5,7,9,10].map(t=>rippleAngle(t,i));
  assert.ok(forward.every((x,j)=>j===0||x>=forward[j-1]));
  assert.deepEqual([10,9,7,5,3,1,0].map(t=>rippleAngle(t,i)).reverse(),forward);
}
assert.ok(rippleAngle(4,0)>rippleAngle(4,3));
assert.equal(rippleAngle(4.25,0),180);
console.log('ripple: boundaries, stagger, easing midpoint and reverse passed');
