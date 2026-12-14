export const normalizedAngle = (angle: number) => ((angle % 360) + 360) % 360;
export const nearestFront = (angle: number) => Math.round(angle / 360) * 360;
