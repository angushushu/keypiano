// A minimal PNG writer for grey + alpha pictures (no dependencies).
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = bytes => (bytes.reduce((crc, byte) => CRC_TABLE[(crc ^ byte) & 255] ^ (crc >>> 8), 0xffffffff) ^ 0xffffffff) >>> 0;
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
};

/** A fixed scatter below one step of alpha, so long shadows do not band. */
const scatter = index => {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/**
 * Writes tones between -1 (black) and 1 (white): the sign picks black or
 * white, the size is the alpha. Laid over a colour it darkens or lightens it.
 */
export const writeTones = (file, { width, height, tones }) => {
  const stride = 1 + width * 2;
  const raw = Buffer.alloc(height * stride);
  tones.forEach((tone, index) => {
    const at = Math.floor(index / width) * stride + 1 + (index % width) * 2;
    raw[at] = tone > 0 ? 255 : 0;
    raw[at + 1] = Math.floor(Math.min(1, Math.abs(tone)) * 254 + scatter(index));
  });
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 4, 0, 0, 0], 8);
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
  writeFileSync(file, png);
  console.log(`${file} ${width}×${height}, ${(png.length / 1024).toFixed(1)} KB`);
};
