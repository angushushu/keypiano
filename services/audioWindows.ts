// Cuts a song into the overlapping windows the Basic Pitch model was trained on,
// and puts the model's answers back together on the time line of the song.

/** The model listens to mono audio at this rate only. */
export const MODEL_SAMPLE_RATE = 22050;
export const PITCH_COUNT = 88;
/** Samples in one window, a little under two seconds. */
export const WINDOW_SAMPLES = 43844;
/** The model answers with one row of 88 keys for every 256 samples. */
export const FRAME_SAMPLES = 256;
export const FRAMES_PER_WINDOW = 172;

/** Rows at each end of a window are guesses made without context, so they are thrown away. */
const EDGE_FRAMES = 15;
const EDGE_SAMPLES = EDGE_FRAMES * FRAME_SAMPLES;
const HOP_SAMPLES = WINDOW_SAMPLES - 2 * EDGE_SAMPLES;
export const KEPT_FRAMES = FRAMES_PER_WINDOW - 2 * EDGE_FRAMES;

/**
 * The model stretches every window to full scale, so near-silence would come
 * back as notes. Windows this far below the loudest sample (-54 dB) are skipped.
 */
const SILENCE_RATIO = 0.002;
/** Below this the whole file is silent. */
const SILENCE_PEAK = 1e-4;

export const windowCount = (sampleCount: number): number => Math.ceil(sampleCount / HOP_SAMPLES);

export const peakOf = (samples: Float32Array): number => {
    let peak = 0;
    for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
    return peak;
};

/** The samples of one window, padded with silence outside the song. */
export const sliceWindow = (samples: Float32Array, index: number): Float32Array => {
    const window = new Float32Array(WINDOW_SAMPLES);
    const start = index * HOP_SAMPLES - EDGE_SAMPLES;
    const from = Math.max(0, start);
    window.set(samples.subarray(from, Math.min(samples.length, start + WINDOW_SAMPLES)), from - start);
    return window;
};

export const isSilentWindow = (window: Float32Array, songPeak: number): boolean => (
    peakOf(window) <= Math.max(SILENCE_PEAK, songPeak * SILENCE_RATIO)
);

/** Where a window's kept rows go in the stitched answer; pass to `TypedArray.set`. */
export const stitchOffset = (index: number): number => index * KEPT_FRAMES * PITCH_COUNT;

/** A window's answer without the unreliable rows at its ends. */
export const keepReliableFrames = (output: Float32Array): Float32Array => (
    output.subarray(EDGE_FRAMES * PITCH_COUNT, (EDGE_FRAMES + KEPT_FRAMES) * PITCH_COUNT)
);

/**
 * When a stitched row sounds. Windows do not hold a whole number of rows, so a
 * constant row length would drift by about a third of a second per minute.
 */
export const frameToMs = (frame: number): number => {
    const window = Math.floor(frame / KEPT_FRAMES);
    return (window * HOP_SAMPLES + (frame - window * KEPT_FRAMES) * FRAME_SAMPLES) * 1000 / MODEL_SAMPLE_RATE;
};
