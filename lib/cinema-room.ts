// CSS world units: the visitor's eyes are y=0; the floor is 350 units below.
export const ROOM = { halfWidth: 540, top: -400, height: 750, step: 650, perspective: 740 };
export function roomPath(distance: number) {
  const x = 640 * Math.sin(distance / 1550);
  const heading = Math.atan(640 / 1550 * Math.cos(distance / 1550));
  return { x, z: -distance, heading };
}
export function roomPoint(distance: number, side: number, inset = 0) {
  const point = roomPath(distance);
  const offset = side * (ROOM.halfWidth - inset);
  return { x: point.x + Math.cos(point.heading) * offset, z: point.z + Math.sin(point.heading) * offset, heading: point.heading };
}
export function wallSegment(distance: number, side: number) {
  const a = roomPoint(distance, side), b = roomPoint(distance + 80, side);
  const start = side < 0 ? a : b, end = side < 0 ? b : a;
  return { x: start.x, z: start.z, width: Math.hypot(end.x - start.x, end.z - start.z) + .8, angle: Math.atan2(-(end.z - start.z), end.x - start.x) * 180 / Math.PI };
}
