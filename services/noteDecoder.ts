// Turns the model's two pictures of a song -- how surely each key is sounding,
// and how surely it was just struck -- into notes. The method follows the note
// creation step of Spotify's Basic Pitch (Apache-2.0), on flat arrays.
import { PITCH_COUNT } from './audioWindows';

/** One row of 88 keys (A0 to C8) per frame, values from 0 to 1. */
export interface Activations {
    frames: Float32Array;
    onsets: Float32Array;
}

export interface DecodedNote {
    /** Index of the piano key, 0 = A0. */
    pitch: number;
    startFrame: number;
    /** The first frame after the note. */
    endFrame: number;
}

/**
 * Stricter than Basic Pitch's own 0.5: on rendered piano pieces it removed most
 * of the false repeats of held notes and lost few real ones.
 */
const ONSET_THRESHOLD = 0.6;
const FRAME_THRESHOLD = 0.3;
/** Notes must last longer than this, about 60 ms. */
const MIN_FRAMES = 5;
/** A note may dip below the threshold for this long without ending. */
const DIP_FRAMES = 11;

const maxOf = (values: Float32Array): number => {
    let max = 0;
    for (const value of values) max = Math.max(max, value);
    return max;
};

/** A sudden rise in a key's sound counts as a strike the model may have missed. */
const withInferredOnsets = ({ frames, onsets }: Activations): Float32Array => {
    const rises = new Float32Array(frames.length);
    for (let i = 2 * PITCH_COUNT; i < frames.length; i++) {
        rises[i] = Math.max(0, Math.min(frames[i] - frames[i - PITCH_COUNT], frames[i] - frames[i - 2 * PITCH_COUNT]));
    }
    const largestRise = maxOf(rises);
    if (largestRise === 0) return onsets;
    const scale = maxOf(onsets) / largestRise;
    return onsets.map((onset, i) => Math.max(onset, rises[i] * scale));
};

/** Cells above the threshold and higher than the frames before and after, latest first. */
const findStrikes = (onsets: Float32Array): number[] => {
    const strikes: number[] = [];
    for (let i = onsets.length - 1; i >= 0; i--) {
        const value = onsets[i];
        if (value <= ONSET_THRESHOLD) continue;
        const before = i >= PITCH_COUNT ? onsets[i - PITCH_COUNT] : 0;
        const after = i + PITCH_COUNT < onsets.length ? onsets[i + PITCH_COUNT] : 0;
        if (value > before && value > after) strikes.push(i);
    }
    return strikes;
};

/** The first frame at which the key has gone quiet for good. */
const findEnd = (unexplained: Float32Array, startFrame: number, pitch: number): number => {
    const frameCount = unexplained.length / PITCH_COUNT;
    let quiet = 0;
    let frame = startFrame + 1;
    while (frame < frameCount && quiet < DIP_FRAMES) {
        quiet = unexplained[frame * PITCH_COUNT + pitch] < FRAME_THRESHOLD ? quiet + 1 : 0;
        frame++;
    }
    return frame - quiet;
};

export function decodeNotes(activations: Activations): DecodedNote[] {
    // Sound that no note accounts for yet: a working copy, local to this call.
    const unexplained = activations.frames.slice();
    const notes: DecodedNote[] = [];

    // Latest first, so an earlier strike of the same key ends where the later one begins.
    for (const strike of findStrikes(withInferredOnsets(activations))) {
        const pitch = strike % PITCH_COUNT;
        const startFrame = Math.floor(strike / PITCH_COUNT);
        const endFrame = findEnd(unexplained, startFrame, pitch);
        if (endFrame - startFrame <= MIN_FRAMES) continue;
        // Neighbouring keys light up too, so the note accounts for them as well.
        const low = Math.max(0, pitch - 1);
        const high = Math.min(PITCH_COUNT - 1, pitch + 1);
        for (let frame = startFrame; frame < endFrame; frame++) {
            unexplained.fill(0, frame * PITCH_COUNT + low, frame * PITCH_COUNT + high + 1);
        }
        notes.push({ pitch, startFrame, endFrame });
    }
    return notes.sort((a, b) => a.startFrame - b.startFrame || a.pitch - b.pitch);
}
