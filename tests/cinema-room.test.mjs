import assert from 'node:assert/strict';
import { ROOM, roomPath, roomPoint, wallSegment } from '../lib/cinema-room.ts';

for (let distance=-600;distance<7000;distance+=80) {
  const path=roomPath(distance);
  assert.equal(path.z,-distance);
  for(const side of [-1,1]) {
    const point=roomPoint(distance,side);
    assert.ok(Math.abs(Math.hypot(point.x-path.x,point.z-path.z)-ROOM.halfWidth)<1e-9);
    const segment=wallSegment(distance,side);
    const end=roomPoint(side<0?distance+80:distance,side);
    const angle=segment.angle*Math.PI/180;
    const projected={x:segment.x+Math.cos(angle)*(segment.width-.8),z:segment.z-Math.sin(angle)*(segment.width-.8)};
    assert.ok(Math.hypot(projected.x-end.x,projected.z-end.z)<1e-9,'wall segments must meet the curve exactly');
    assert.ok(Number.isFinite(segment.angle)&&segment.width>0);
  }
  const next=roomPath(distance+.001);
  assert.ok(Math.abs(Math.atan2(next.x-path.x,-(next.z-path.z))-path.heading)<1e-5,'camera heading follows the curve tangent');
}
console.log('PASS: continuous wall endpoints, corridor width and camera tangent across the complete route');
