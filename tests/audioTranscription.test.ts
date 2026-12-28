import assert from 'node:assert/strict';
import { AudioTooLongError, isAudioFile, mixToMono, readAudioFile } from '../services/audioFile';
import {
    FRAMES_PER_WINDOW, KEPT_FRAMES, MODEL_SAMPLE_RATE, PITCH_COUNT, WINDOW_SAMPLES,
    frameToMs, isSilentWindow, keepReliableFrames, sliceWindow, stitchOffset, windowCount,
} from '../services/audioWindows';
import { decodeNotes, type Activations } from '../services/noteDecoder';
import { measureNotes, toRecordedEvents } from '../services/transcribedNotes';
import { generateMidiFile, parseMidiFile } from '../services/midiIO';

const C4 = 39;

/** Activations with keys sounding over [start, end) and struck at `start`. */
const paint = (frameCount: number, notes: { pitch: number; start: number; end: number; level?: number; onset?: number }[]): Activations => {
    const frames = new Float32Array(frameCount * PITCH_COUNT);
    const onsets = new Float32Array(frameCount * PITCH_COUNT);
    notes.forEach(({ pitch, start, end, level = 0.8, onset = 0.9 }) => {
        for (let frame = start; frame < end; frame++) frames[frame * PITCH_COUNT + pitch] = level;
        onsets[start * PITCH_COUNT + pitch] = onset;
    });
    return { frames, onsets };
};

const tone = (frequency: number, level: number, length: number) => (
    Float32Array.from({ length }, (_, i) => level * Math.sin(2 * Math.PI * frequency * i / MODEL_SAMPLE_RATE))
);

export const audioTranscriptionTests = [
    {
        name: 'audio windows overlap, cover the whole song and are padded with silence',
        run: () => {
            const song = Float32Array.from({ length: 100_000 }, (_, i) => i + 1);
            assert.equal(windowCount(song.length), 3);
            const first = sliceWindow(song, 0);
            assert.equal(first.length, WINDOW_SAMPLES);
            assert.equal(first[3839], 0);
            assert.equal(first[3840], 1);
            assert.ok(sliceWindow(song, 1)[0] < first[WINDOW_SAMPLES - 1], 'the second window starts before the first one ends');
            assert.ok(sliceWindow(song, 2).includes(100_000));
            assert.equal(windowCount(0), 0);
        },
    },
    {
        name: 'stitched frames keep the time of the song, however long it is',
        run: () => {
            const windows = windowCount(10 * 60 * MODEL_SAMPLE_RATE);
            assert.ok(Math.abs(frameToMs(windows * KEPT_FRAMES) - 600_000) < 1700, 'no drift after ten minutes');
            for (let frame = 1; frame < 3 * KEPT_FRAMES; frame++) assert.ok(frameToMs(frame) > frameToMs(frame - 1));
            const answer = new Float32Array(FRAMES_PER_WINDOW * PITCH_COUNT).fill(1);
            assert.equal(keepReliableFrames(answer).length, stitchOffset(1));
        },
    },
    {
        name: 'near-silent windows are not listened to',
        run: () => {
            assert.ok(isSilentWindow(new Float32Array(10), 0));
            assert.ok(isSilentWindow(new Float32Array(10).fill(0.001), 0.9));
            assert.ok(!isSilentWindow(new Float32Array(10).fill(0.01), 0.9));
        },
    },
    {
        name: 'struck keys become notes that end when the sound does',
        run: () => {
            assert.deepEqual(decodeNotes(paint(100, [{ pitch: C4, start: 10, end: 40 }, { pitch: C4 + 7, start: 10, end: 60 }])), [
                { pitch: C4, startFrame: 10, endFrame: 40 },
                { pitch: C4 + 7, startFrame: 10, endFrame: 60 },
            ]);
            assert.deepEqual(decodeNotes(paint(50, [])), []);
            assert.deepEqual(decodeNotes({ frames: new Float32Array(0), onsets: new Float32Array(0) }), []);
        },
    },
    {
        name: 'a repeated key gives two notes, and short blips and leaks to the next key give none',
        run: () => {
            const notes = decodeNotes(paint(100, [
                { pitch: C4, start: 10, end: 30 }, { pitch: C4, start: 30, end: 50 },
                { pitch: C4 + 1, start: 10, end: 50, level: 0.4, onset: 0.2 },
                { pitch: C4 + 20, start: 70, end: 74 },
            ]));
            assert.deepEqual(notes, [{ pitch: C4, startFrame: 10, endFrame: 30 }, { pitch: C4, startFrame: 30, endFrame: 50 }]);
        },
    },
    {
        name: 'louder strikes get a higher velocity, within the range of a piano',
        run: () => {
            const samples = new Float32Array(3 * MODEL_SAMPLE_RATE);
            samples.set(tone(261.63, 0.8, MODEL_SAMPLE_RATE), 0);
            samples.set(tone(261.63, 0.2, MODEL_SAMPLE_RATE), MODEL_SAMPLE_RATE);
            const [loud, soft, silent] = measureNotes([0, 90, 180].map(startFrame => ({ pitch: C4, startFrame, endFrame: startFrame + 40 })), samples);
            assert.equal(loud.midi, 60);
            assert.ok(loud.velocity > soft.velocity && soft.velocity > silent.velocity, `${loud.velocity} ${soft.velocity} ${silent.velocity}`);
            assert.ok(silent.velocity >= 1 && loud.velocity <= 127);
        },
    },
    {
        name: 'transcribed notes survive export to a MIDI file, and repeated keys are let go first',
        run: async () => {
            const events = toRecordedEvents([
                { midi: 60, startMs: 0, endMs: 500, velocity: 100 }, { midi: 60, startMs: 500, endMs: 1000, velocity: 50 },
            ]);
            assert.deepEqual(events.map(({ type, noteId }) => [type, noteId]), [['on', 'audio-0'], ['off', 'audio-0'], ['on', 'audio-1'], ['off', 'audio-1']]);
            const notes = parseMidiFile(await generateMidiFile(events).arrayBuffer()).filter(event => event.type === 'on');
            assert.deepEqual(notes.map(({ note, velocity }) => [note, velocity]), [['C4', 100], ['C4', 50]]);
        },
    },
    {
        name: 'audio files are told apart from MIDI and NBS files, and huge ones are refused unread',
        run: async () => {
            for (const file of [{ name: 'a.MP3', type: '' }, { name: 'a.m4a', type: 'audio/mp4' }, { name: 'voice', type: 'audio/webm' }]) assert.ok(isAudioFile(file), file.name);
            for (const file of [{ name: 'a.mid', type: 'audio/midi' }, { name: 'a.nbs', type: '' }, { name: 'a', type: 'audio/x-midi' }, { name: 'a.txt', type: 'text/plain' }]) assert.ok(!isAudioFile(file), file.name);
            await assert.rejects(readAudioFile({ size: 1e9 } as File), AudioTooLongError);
            assert.deepEqual([...mixToMono([Float32Array.of(1, 0), Float32Array.of(0, 0.5)])], [0.5, 0.25]);
        },
    },
];
