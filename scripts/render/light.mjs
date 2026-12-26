// Lights a height field seen from straight above.
//
// The room is one large soft light behind the keys, a little to the left, and
// a dim glow from everywhere else. For every point the horizon is searched in
// all directions, so the parts of the room hidden by the object itself are
// left out: that is what makes the shadows.
export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const normalize = vector => {
  const length = Math.hypot(...vector);
  return vector.map(value => value / length);
};

const GAMMA = 2.2;
const OVERSAMPLE = 2;
const AZIMUTHS = 32;
const ELEVATIONS = 20;

const LIGHT = normalize([-0.34, -0.7, 1]);
/** How tightly the light is gathered: higher gives harder shadows. */
const LIGHT_FOCUS = 9;
const LIGHT_POWER = 5.2;

const roomAt = (x, y, z) => 1 + LIGHT_POWER * Math.exp(LIGHT_FOCUS * (x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2] - 1));

/** The room cut into patches: per direction, the light coming from each height above the horizon. */
const ROOM = Array.from({ length: AZIMUTHS }, (_, a) => {
  const azimuth = ((a + 0.5) / AZIMUTHS) * 2 * Math.PI;
  const [ax, ay] = [Math.cos(azimuth), Math.sin(azimuth)];
  const patches = Array.from({ length: ELEVATIONS }, (__, e) => {
    const elevation = ((e + 0.5) / ELEVATIONS) * (Math.PI / 2);
    const [flat, up] = [Math.cos(elevation), Math.sin(elevation)];
    return { flat, up, power: roomAt(ax * flat, ay * flat, up) * flat };
  });
  return { ax, ay, patches };
});

/** Light arriving at a point facing `normal`, given how high the horizon stands in each direction. */
const lightAt = ([nx, ny, nz], horizons) => {
  let sum = 0;
  for (let a = 0; a < AZIMUTHS; a++) {
    const { ax, ay, patches } = ROOM[a];
    const along = nx * ax + ny * ay;
    const hidden = (horizons[a] / (Math.PI / 2)) * ELEVATIONS;
    for (let e = Math.floor(hidden); e < ELEVATIONS; e++) {
      const { flat, up, power } = patches[e];
      const facing = along * flat + nz * up;
      if (facing > 0) sum += facing * power * Math.min(1, e + 1 - hidden);
    }
  }
  return sum;
};
const OPEN = new Float32Array(AZIMUTHS);
const LIGHT_ON_FLAT = lightAt([0, 0, 1], OPEN);

/** The light mirrored towards the viewer, blurred by the surface's roughness. */
const sheenAt = ([nx, ny, nz], gloss) => {
  const half = normalize([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
  return Math.max(0, nx * half[0] + ny * half[1] + nz * half[2]) ** gloss;
};

const makeGrid = ({ heightAt, bounds, pixels }) => {
  const step = 1 / (pixels * OVERSAMPLE);
  const width = Math.round((bounds.right - bounds.left) / step);
  const height = Math.round((bounds.bottom - bounds.top) / step);
  const z = new Float32Array(width * height);
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) z[j * width + i] = heightAt(bounds.left + (i + 0.5) * step, bounds.top + (j + 0.5) * step);
  }
  // Beyond the picture the surface goes on as it is at the border.
  const at = (i, j) => z[clamp(j, 0, height - 1) * width + clamp(i, 0, width - 1)];
  return { at, width, height, step, highest: z.reduce((a, b) => Math.max(a, b), -Infinity) };
};

/** The angle up to which the view is blocked, in every direction from a grid point. */
const horizonsAt = (grid, i, j, out) => {
  const here = grid.at(i, j);
  const reach = grid.highest - here;
  for (let a = 0; a < AZIMUTHS; a++) {
    const { ax, ay } = ROOM[a];
    let steepest = 0;
    for (let distance = 1.5; distance * grid.step * steepest < reach && distance * grid.step < 1.5; distance *= 1.22) {
      const rise = grid.at(Math.round(i + ax * distance), Math.round(j + ay * distance)) - here;
      steepest = Math.max(steepest, rise / (distance * grid.step));
    }
    out[a] = Math.atan(steepest);
  }
  return out;
};

/** How much lighter or darker than a flat open surface: see writeTones. */
const toneAt = (light, sheen, material) => {
  const matte = (light / LIGHT_ON_FLAT) ** (1 / GAMMA);
  const shade = matte < 1 ? (matte - 1) * material.shade : (matte - 1) * material.catch;
  return clamp(shade + sheen * material.sheen, -1, 1);
};

/** Shadows on the ground die out before the picture ends, so its border never shows. */
const FADE = 0.2;
const fadeAt = (x, y, { left, top, right, bottom }) => {
  const inside = clamp(Math.min(x - left, right - x, y - top, bottom - y) / FADE);
  return inside * inside * (3 - 2 * inside);
};

/**
 * Renders a height field. `scene.heightAt` gives the height at a point,
 * `scene.materialAt` what it is made of there, `bounds` the part to show and
 * `pixels` the resolution of one unit.
 */
export const render = scene => {
  const grid = makeGrid(scene);
  const width = grid.width / OVERSAMPLE;
  const height = grid.height / OVERSAMPLE;
  const tones = new Array(width * height).fill(0);
  const horizons = new Float32Array(AZIMUTHS);
  for (let j = 0; j < grid.height; j++) {
    for (let i = 0; i < grid.width; i++) {
      const normal = normalize([
        (grid.at(i - 1, j) - grid.at(i + 1, j)) / (2 * grid.step),
        (grid.at(i, j - 1) - grid.at(i, j + 1)) / (2 * grid.step), 1,
      ]);
      const light = lightAt(normal, horizonsAt(grid, i, j, horizons));
      const [x, y] = [scene.bounds.left + (i + 0.5) * grid.step, scene.bounds.top + (j + 0.5) * grid.step];
      const material = scene.materialAt(x, y);
      const sheen = sheenAt(normal, material.gloss) - (material.isMirror ? 0 : sheenAt([0, 0, 1], material.gloss));
      const index = Math.floor(j / OVERSAMPLE) * width + Math.floor(i / OVERSAMPLE);
      tones[index] += (toneAt(light, sheen, material) * (material.isGround ? fadeAt(x, y, scene.bounds) : 1)) / OVERSAMPLE ** 2;
    }
  }
  return { width, height, tones };
};

const seededRandom = seed => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
};

/** Blurs a square that repeats at its edges. */
const blurTile = (values, size, radius) => {
  const reach = Math.ceil(radius * 2.5);
  const weights = Array.from({ length: 2 * reach + 1 }, (_, k) => Math.exp(-(((k - reach) / radius) ** 2) / 2));
  const total = weights.reduce((a, b) => a + b);
  const pass = (source, stepX, stepY) => source.map((_, index) => {
    const [x, y] = [index % size, Math.floor(index / size)];
    return weights.reduce((sum, weight, k) => {
      const offset = k - reach + size;
      return sum + weight * source[((y + stepY * offset) % size) * size + ((x + stepX * offset) % size)];
    }, 0) / total;
  });
  return pass(pass(values, 1, 0), 0, 1);
};

/** A seamless tile of a finely textured surface, lit like everything else. */
export const renderGrain = ({ size, seed, layers, strength }) => {
  const random = seededRandom(seed);
  const bumps = layers.map(({ radius, height }) => {
    const layer = blurTile(Array.from({ length: size * size }, () => random() - 0.5), size, radius);
    return layer.map(value => value * height * radius);
  });
  const heights = bumps[0].map((_, index) => bumps.reduce((sum, layer) => sum + layer[index], 0));
  const at = (x, y) => heights[((y + size) % size) * size + ((x + size) % size)];
  const tones = heights.map((_, index) => {
    const [x, y] = [index % size, Math.floor(index / size)];
    const slope = (at(x + 1, y) - at(x - 1, y)) * -LIGHT[0] + (at(x, y + 1) - at(x, y - 1)) * -LIGHT[1];
    return clamp(slope * strength, -1, 1);
  });
  return { width: size, height: size, tones };
};
