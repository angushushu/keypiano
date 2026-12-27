// Computed notes for the `redstone_chime` instrument: a struck block with a
// short, dry ring. They cover the keys its samples do not reach, and all keys
// when the samples cannot be downloaded or decoded.

export const CHIME_SAMPLE_RATE = 44_100;

/** Loudness of every note over its first half second; Salamander's level (see INSTRUMENT_LEVEL_DB). */
const TARGET_RMS = 0.09;
const LOUDNESS_WINDOW_SECONDS = 0.5;
/** Peaks stay below this even for the shortest, clickiest notes. */
const MAX_PEAK = 0.6;
const ATTACK_SECONDS = 0.002;
const FADE_SECONDS = 0.02;
/** Partials this close to half the sample rate are left out: they would alias. */
const HIGHEST_PARTIAL_HZ = CHIME_SAMPLE_RATE * 0.45;

/** `life` is relative to the fundamental's: the bright partials die first, as on a real bar. */
const PARTIALS = [
    { ratio: 1, level: 1, life: 1 },
    { ratio: 2, level: 0.34, life: 0.55 },
    { ratio: 3, level: 0.2, life: 0.3 },
    { ratio: 5.4, level: 0.14, life: 0.09 },
] as const;

/** Seconds for a note to fall to 1/e: low notes ring longer. */
const ringSeconds = (midi: number) => Math.max(0.09, Math.min(0.55, 0.3 * Math.pow(2, (60 - midi) / 30)));

/** One note as mono samples. The same pitch always gives the same samples. */
export function renderChime(midi: number): Float32Array<ArrayBuffer> {
    const frequency = 440 * Math.pow(2, (midi - 69) / 12);
    const ring = ringSeconds(midi);
    const samples = new Float32Array(Math.round(CHIME_SAMPLE_RATE * ring * 6));

    for (const { ratio, level, life } of PARTIALS) {
        if (frequency * ratio > HIGHEST_PARTIAL_HZ) continue;
        // A decaying sine as a rotating, shrinking vector: no Math.sin per sample.
        const step = 2 * Math.PI * frequency * ratio / CHIME_SAMPLE_RATE;
        const decay = Math.exp(-1 / (CHIME_SAMPLE_RATE * ring * life));
        const [turnX, turnY] = [Math.cos(step) * decay, Math.sin(step) * decay];
        let [x, y]: [number, number] = [level, 0];
        for (let i = 0; i < samples.length; i++) {
            samples[i] += y;
            [x, y] = [x * turnX - y * turnY, x * turnY + y * turnX];
        }
    }

    const attack = CHIME_SAMPLE_RATE * ATTACK_SECONDS;
    const fade = CHIME_SAMPLE_RATE * FADE_SECONDS;
    const shaped = samples.map((value, i) => value * Math.min(1, i / attack, (samples.length - 1 - i) / fade));

    const windowLength = CHIME_SAMPLE_RATE * LOUDNESS_WINDOW_SECONDS;
    const energy = shaped.subarray(0, windowLength).reduce((sum, value) => sum + value * value, 0);
    const peak = shaped.reduce((highest, value) => Math.max(highest, Math.abs(value)), 0);
    const gain = Math.min(TARGET_RMS / Math.sqrt(energy / windowLength), MAX_PEAK / peak);
    return shaped.map(value => value * gain);
}
