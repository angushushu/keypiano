// Renders the light and shade of the keycaps and the piano keys, and the shadows
// they throw on the page.
//
//   node scripts/render-materials.mjs
//
// They all stand under the same light (scripts/render/light.mjs). Only the
// difference from a flat surface is stored, as black or white with alpha, so a
// picture works on an object of any colour. src/materials.css lays the pictures
// over elements of any size as nine slices (border-image); the slices written
// there are the bounds and resolutions below.
import { mkdirSync } from 'node:fs';
import { render, renderGrain } from './render/light.mjs';
import { keyHeight, keyOutline, roundedRect } from './render/shapes.mjs';
import { writeTones } from './render/png.mjs';

const OUT_DIR = 'src/assets';

// How strongly a material shows shade, light it catches on a slope, and sheen.
const PAGE = { shade: 0.8, catch: 0, sheen: 0, gloss: 8, isGround: true };
const PLASTIC = { shade: 0.74, catch: 0.35, sheen: 0.1, gloss: 22 };
const IVORY = { shade: 0.7, catch: 0.3, sheen: 0.12, gloss: 40 };
// Black shows no shade, only what it mirrors: the top mirrors the lamp, the front does not.
const LACQUER = { shade: 0.8, catch: 0.1, sheen: 0.4, gloss: 30, isMirror: true };

const CAP = {
  length: 1, height: 0.38, side: 0.105, back: 0.055, front: 0.175,
  baseRadius: 0.1, faceRadius: 0.15, edge: 0.32, dish: 0.03,
};
const WHITE_KEY = {
  length: 5, height: 0.55, side: 0.035, back: 0.05, front: 0.26, isLong: true,
  baseRadius: 0.09, faceRadius: 0.11, edge: 0.14, dish: 0,
};
// A bar with a flat top, steep sides and a short slope at the front.
const BLACK_KEY = {
  length: 5, height: 0.8, side: 0.09, back: 0.06, front: 0.42, isLong: true,
  baseRadius: 0.07, faceRadius: 0.08, edge: 0.12, dish: 0,
};

/** A key on a surface, and the shadow it throws there. */
const keyScene = (key, material, ground, bounds, pixels) => ({
  heightAt: keyHeight(key), bounds, pixels,
  materialAt: (x, y) => (roundedRect(x, y, keyOutline(key)) <= 0 ? material : ground),
});

/** A white key held down between two that are not. */
const pressedWhiteKey = (bounds, pixels) => {
  const atRest = keyHeight(WHITE_KEY);
  const pressed = keyHeight({ ...WHITE_KEY, height: WHITE_KEY.height * 0.5 });
  const pitch = 1.05;
  return {
    bounds, pixels,
    heightAt: (x, y) => (x < 0 ? atRest(x + pitch, y) : x > 1 ? atRest(x - pitch, y) : pressed(x, y)),
    materialAt: () => IVORY,
  };
};

const CAP_BOUNDS = { left: -0.15, top: -0.1, right: 1.35, bottom: 1.5 };
const WHITE_BOUNDS = { left: -0.25, top: -0.25, right: 1.5, bottom: 5.75 };
const BLACK_BOUNDS = { left: -0.25, top: -0.25, right: 2, bottom: 6 };

const PICTURES = {
  cap: () => render(keyScene(CAP, PLASTIC, PAGE, CAP_BOUNDS, 160)),
  'cap-down': () => render(keyScene({ ...CAP, height: 0.24 }, PLASTIC, PAGE, CAP_BOUNDS, 160)),
  ivory: () => render(keyScene(WHITE_KEY, IVORY, PAGE, WHITE_BOUNDS, 64)),
  'ivory-down': () => render(pressedWhiteKey({ left: 0, top: 0, right: 1, bottom: 5 }, 64)),
  ebony: () => render(keyScene(BLACK_KEY, LACQUER, PAGE, BLACK_BOUNDS, 48)),
  'ebony-down': () => render(keyScene({ ...BLACK_KEY, height: 0.45 }, LACQUER, PAGE, BLACK_BOUNDS, 48)),
  'grain-plastic': () => renderGrain({ size: 128, seed: 11, strength: 0.075, layers: [{ radius: 0.7, height: 1 }] }),
};

mkdirSync(OUT_DIR, { recursive: true });
const wanted = process.argv.slice(2);
Object.entries(PICTURES)
  .filter(([name]) => wanted.length === 0 || wanted.includes(name))
  .forEach(([name, draw]) => writeTones(`${OUT_DIR}/${name}.png`, draw()));
