export function rippleAngle(time: number, index: number) {
  const progress = Math.max(0, Math.min(1, (time - index * .5) / 8.5));
  const eased = progress < .5 ? 8 * progress ** 4 : 1 - (-2 * progress + 2) ** 4 / 2;
  return eased * 360;
}
