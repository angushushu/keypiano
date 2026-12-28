// Gives decoded notes their times and loudness, and turns them into a piece.
import { midiNumberToNote } from '../constants';
import type { RecordedEvent } from '../types';
import { MODEL_SAMPLE_RATE, frameToMs } from './audioWindows';
import type { DecodedNote } from './noteDecoder';

export interface TranscribedNote {
    midi: number;
    startMs: number;
    endMs: number;
    velocity: number;
}

const LOWEST_MIDI = 21;
/** The stretch after a strike in which its loudness is measured: past the hammer noise, before the decay. */
const LISTEN_DELAY = Math.round(0.018 * MODEL_SAMPLE_RATE);
const LISTEN_SAMPLES = Math.round(0.1 * MODEL_SAMPLE_RATE);
const HARMONICS = [1, 2, 3];

const MIN_VELOCITY = 30;
const MAX_VELOCITY = 120;
/** The velocity of the song's loud notes: those at this place in the order from soft to loud. */
const LOUD_VELOCITY = 105;
const LOUD_RANK = 0.9;

/** How strongly one frequency sounds in a stretch of audio. */
const strengthAt = (samples: Float32Array, start: number, frequency: number): number => {
    const step = 2 * Math.PI * frequency / MODEL_SAMPLE_RATE;
    let real = 0;
    let imaginary = 0;
    for (let i = 0; i < LISTEN_SAMPLES && start + i < samples.length; i++) {
        const value = samples[start + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / LISTEN_SAMPLES));
        real += value * Math.cos(step * i);
        imaginary += value * Math.sin(step * i);
    }
    return Math.hypot(real, imaginary);
};

const loudnessOf = (samples: Float32Array, midi: number, startMs: number): number => {
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    const start = Math.round(startMs * MODEL_SAMPLE_RATE / 1000) + LISTEN_DELAY;
    return HARMONICS
        .map(harmonic => harmonic * frequency)
        .filter(partial => partial < MODEL_SAMPLE_RATE / 2)
        .reduce((sum, partial) => sum + strengthAt(samples, start, partial), 0);
};

export function measureNotes(notes: DecodedNote[], samples: Float32Array): TranscribedNote[] {
    const measured = notes.map(({ pitch, startFrame, endFrame }) => {
        const midi = LOWEST_MIDI + pitch;
        const startMs = frameToMs(startFrame);
        return { midi, startMs, endMs: frameToMs(endFrame), loudness: loudnessOf(samples, midi, startMs) };
    });
    const order = measured.map(note => note.loudness).sort((a, b) => a - b);
    const loud = order[Math.floor((order.length - 1) * LOUD_RANK)] || 1;
    return measured.map(({ loudness, ...note }) => ({
        ...note,
        // The square root evens out how differently low and high strings carry.
        velocity: Math.round(Math.max(MIN_VELOCITY, Math.min(MAX_VELOCITY, LOUD_VELOCITY * Math.sqrt(loudness / loud)))),
    }));
}

export const toRecordedEvents = (notes: TranscribedNote[]): RecordedEvent[] => (
    notes
        .flatMap(({ midi, startMs, endMs, velocity }, index): RecordedEvent[] => {
            const shared = { noteId: `audio-${index}`, note: midiNumberToNote(midi), transpose: 0, instrumentId: 'salamander' as const };
            return [
                { ...shared, type: 'on', time: startMs, velocity },
                { ...shared, type: 'off', time: endMs },
            ];
        })
        // A key that is struck again must be let go first.
        .sort((a, b) => a.time - b.time || (a.type === b.type ? 0 : a.type === 'off' ? -1 : 1))
);
