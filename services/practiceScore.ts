import type { RecordedEvent } from '../types';
import { FOLLOW_WINDOW_MS, eventPitch, groupNoteChords, withHit, type WaitGate } from './waitGate';

// Scoring for practice mode. The same rules cover wait mode and playing along:
// every pitch of every chord is expected once, and a wrong press costs as much
// as a missed note.

export type PressOutcome = 'hit' | 'miss';
export type PracticeEvent =
    | { type: 'start'; fromMs: number }
    | { type: 'press'; outcome: PressOutcome; timeMs: number; pitch: number }
    | { type: 'finish' };

export interface PracticeTally {
    expected: number;
    hits: number;
    mistakes: number;
    combo: number;
    bestCombo: number;
    /** Notes already counted, so replaying part of a piece after a pause adds nothing. */
    counted: string[];
}

export const startTally = (expected: number): PracticeTally => (
    { expected, hits: 0, mistakes: 0, combo: 0, bestCombo: 0, counted: [] }
);

export function recordPress(tally: PracticeTally, outcome: PressOutcome, timeMs: number, pitch: number): PracticeTally {
    if (outcome === 'hit') {
        const note = `${timeMs}|${pitch}`;
        if (tally.counted.includes(note)) return tally;
        const combo = tally.combo + 1;
        return { ...tally, hits: tally.hits + 1, combo, bestCombo: Math.max(tally.bestCombo, combo), counted: [...tally.counted, note] };
    }
    return { ...tally, mistakes: tally.mistakes + 1, combo: 0 };
}

export const accuracyOf = ({ expected, hits, mistakes }: PracticeTally) => (
    expected === 0 ? 0 : Math.min(1, hits / (expected + mistakes))
);

/** Every chord still to come, in order, with nothing pressed yet. */
export const practiceGates = (events: RecordedEvent[], fromMs: number): WaitGate[] => (
    groupNoteChords(events.filter(evt => evt.time >= fromMs)).map(chord => ({
        timeMs: chord[0].time,
        endTimeMs: Math.max(...chord.map(evt => evt.time)),
        required: [...new Set(chord.map(eventPitch))],
        hit: [],
    }))
);

export const countExpected = (events: RecordedEvent[], fromMs: number) => (
    practiceGates(events, fromMs).reduce((sum, gate) => sum + gate.required.length, 0)
);

/** Without wait mode: the nearest chord still missing `pitch`, or null for a wrong press. */
export function matchFollowPress(gates: WaitGate[], pitch: number, nowMs: number, speed: number) {
    const windowMs = FOLLOW_WINDOW_MS * speed;
    let best = -1;
    gates.forEach((gate, index) => {
        const distance = Math.abs(gate.timeMs - nowMs);
        if (distance > windowMs || !gate.required.includes(pitch) || gate.hit.includes(pitch)) return;
        if (best < 0 || distance < Math.abs(gates[best].timeMs - nowMs)) best = index;
    });
    if (best < 0) return null;
    return {
        timeMs: gates[best].timeMs,
        gates: gates.map((gate, index) => (index === best ? withHit(gate, pitch) : gate)),
    };
}

const PASS_ACCURACY = 0.5;
const CLEAN_ACCURACY = 0.9;

/**
 * Stars follow how a piece is learned: 1 = got through it, 2 = clean notes,
 * 3 = in time, at full speed, with nothing waiting for the player.
 */
export function starsFor({ accuracy, usedWait, minSpeed }: { accuracy: number; usedWait: boolean; minSpeed: number }): number {
    if (accuracy < PASS_ACCURACY) return 0;
    if (accuracy < CLEAN_ACCURACY) return 1;
    return !usedWait && minSpeed >= 1 ? 3 : 2;
}
