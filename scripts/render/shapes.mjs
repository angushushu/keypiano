// The keys as height fields. One unit is the width of the key.
import { clamp } from './light.mjs';

/** The lower of two heights, with the corner between them rounded over `k`. */
const softMin = (a, b, k) => {
  const h = clamp(0.5 + (0.5 * (b - a)) / k);
  return b + (a - b) * h - k * h * (1 - h);
};

/** Signed distance to a rounded rectangle, negative inside. */
export const roundedRect = (x, y, { left, top, right, bottom, radius }) => {
  const qx = Math.abs(x - (left + right) / 2) - (right - left) / 2 + radius;
  const qy = Math.abs(y - (top + bottom) / 2) - (bottom - top) / 2 + radius;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
};

/** A key's outline at a level between its base (0) and its face (1). */
const outlineAt = (key, level) => ({
  left: key.side * level, right: 1 - key.side * level,
  top: key.back * level, bottom: key.length - key.front * level,
  radius: key.baseRadius + (key.faceRadius - key.baseRadius) * level,
});

/** How far up the sloping side a point lies: the level whose outline runs through it. */
const levelAt = (key, x, y) => {
  if (roundedRect(x, y, outlineAt(key, 0)) > 0) return -1;
  if (roundedRect(x, y, outlineAt(key, 1)) <= 0) return 1;
  let low = 0;
  let high = 1;
  for (let step = 0; step < 14; step++) {
    const middle = (low + high) / 2;
    if (roundedRect(x, y, outlineAt(key, middle)) <= 0) low = middle;
    else high = middle;
  }
  return low;
};

const hollow = (value, from, to) => {
  const offset = (2 * value - from - to) / (to - from);
  return Math.max(0, 1 - offset * offset) ** 1.6;
};

/** A key standing on a surface: sloping sides, a soft edge and a shallow dish (negative: a crown). */
export const keyHeight = key => {
  const face = outlineAt(key, 1);
  return (x, y) => {
    const level = levelAt(key, x, y);
    if (level < 0) return 0;
    const side = key.height * level * (1 + key.edge);
    const dish = key.dish * hollow(x, face.left, face.right) * hollow(y, face.top, face.bottom) ** (key.isLong ? 0.2 : 1);
    return softMin(side, key.height, key.height * key.edge) - dish;
  };
};
export const keyOutline = key => outlineAt(key, 0);
