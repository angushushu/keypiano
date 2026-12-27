import { midiNumberToNote } from '../constants';
import type { RecordedEvent } from '../types';

// Reads Note Block Studio songs (.nbs), versions 0 to 6.
// Format: https://noteblock.studio/nbs

export interface NbsImport {
    events: RecordedEvent[];
    /** Drum hits left out, because KeyPiano plays one pitched instrument at a time. */
    skippedDrums: number;
}

/** A song that can be read but has nothing to play on a piano. */
export class NbsEmptyError extends Error {}

interface NbsInstrument {
    name: string;
    /** Semitones between the key in the file and the pitch heard. */
    shift: number;
    /** General MIDI program, for exporting the song again. */
    program?: number;
    isDrum?: boolean;
}

const HIGHEST_VERSION = 6;
/** Version 0 does not say how many built-in instruments it has. */
const CLASSIC_INSTRUMENT_COUNT = 10;
/** Key 0 is A0, the lowest key of a piano. */
const LOWEST_MIDI = 21;
const HIGHEST_MIDI = 108;
const HIGHEST_KEY = 87;
/** The key at which a custom sound plays unchanged, unless the file says otherwise. */
const DEFAULT_SOUND_KEY = 45;
/** Blocks have no length. This one shows on the waterfall and can be edited. */
const NOTE_MS = 300;
/** The shortest gap between two hits of the same key, so both can be seen and played. */
const REPEAT_GAP_MS = 20;
const TEMPO_CHANGER = 'Tempo Changer';
/** A tempo changer holds beats per minute; a beat is four ticks. */
const BPM_PER_TICK_RATE = 15;
const DRUM_CHANNEL = 9;

const BUILT_IN: readonly NbsInstrument[] = [
    { name: 'Harp', shift: 0, program: 0 },
    { name: 'Double Bass', shift: -24, program: 32 },
    { name: 'Bass Drum', shift: 0, isDrum: true },
    { name: 'Snare Drum', shift: 0, isDrum: true },
    { name: 'Click', shift: 0, isDrum: true },
    { name: 'Guitar', shift: -12, program: 24 },
    { name: 'Flute', shift: 12, program: 73 },
    { name: 'Bell', shift: 24, program: 9 },
    { name: 'Chime', shift: 24, program: 14 },
    { name: 'Xylophone', shift: 24, program: 13 },
    { name: 'Iron Xylophone', shift: 0, program: 11 },
    { name: 'Cow Bell', shift: 12, program: 12 },
    { name: 'Didgeridoo', shift: -24, program: 58 },
    { name: 'Bit', shift: 0, program: 80 },
    { name: 'Banjo', shift: 0, program: 105 },
    { name: 'Pling', shift: 0, program: 4 },
];

interface NbsNote { tick: number; layer: number; instrument: number; key: number; velocity: number; cents: number }

/** Little-endian fields read one after another; reading past the end throws a RangeError. */
class Reader {
    private at = 0;
    private readonly view: DataView;
    constructor(buffer: ArrayBuffer) { this.view = new DataView(buffer); }
    get isAtEnd() { return this.at >= this.view.byteLength; }
    byte() { return this.view.getUint8(this.advance(1)); }
    short() { return this.view.getInt16(this.advance(2), true); }
    skip(bytes: number) {
        if (bytes < 0 || this.at + bytes > this.view.byteLength) throw new RangeError('NBS: field runs past the end');
        this.at += bytes;
    }
    text() {
        const length = this.view.getInt32(this.advance(4), true);
        const start = this.at;
        this.skip(length);
        return new TextDecoder().decode(new Uint8Array(this.view.buffer, start, length));
    }
    private advance(bytes: number) {
        const start = this.at;
        this.skip(bytes);
        return start;
    }
}

const readHeader = (reader: Reader) => {
    // The old format starts with the song length, which is never 0.
    const isClassic = reader.short() !== 0;
    const version = isClassic ? 0 : reader.byte();
    if (version > HIGHEST_VERSION) throw new Error(`NBS: unsupported version ${version}`);
    const builtInCount = isClassic ? CLASSIC_INSTRUMENT_COUNT : reader.byte();
    if (version >= 3) reader.skip(2); // song length
    const layerCount = reader.short();
    for (let i = 0; i < 4; i++) reader.text(); // name, author, original author, description
    const ticksPerSecond = reader.short() / 100;
    if (ticksPerSecond <= 0) throw new Error('NBS: invalid tempo');
    reader.skip(1 + 1 + 1 + 5 * 4); // auto-save, its interval, time signature, statistics
    reader.text(); // the file it was imported from
    if (version >= 4) reader.skip(1 + 1 + 2); // loop
    return { version, builtInCount, layerCount, ticksPerSecond };
};

/** Ticks and layers are stored as steps from the one before; a step of 0 ends the list. */
const readSteps = (reader: Reader, visit: (position: number) => void) => {
    let position = -1;
    for (let step = reader.short(); step !== 0; step = reader.short()) {
        if (step < 0) throw new Error('NBS: notes are out of order');
        position += step;
        visit(position);
    }
};

const readNotes = (reader: Reader, version: number): NbsNote[] => {
    const notes: NbsNote[] = [];
    readSteps(reader, tick => readSteps(reader, layer => {
        const instrument = reader.byte();
        const key = reader.byte();
        if (key > HIGHEST_KEY) throw new Error(`NBS: invalid key ${key}`);
        const velocity = version >= 4 ? reader.byte() : 100;
        if (version >= 4) reader.skip(1); // panning
        const cents = version >= 4 ? reader.short() : 0;
        notes.push({ tick, layer, instrument, key, velocity, cents });
    }));
    return notes;
};

/** The volume of each layer in percent. The section may be missing. */
const readLayerVolumes = (reader: Reader, version: number, count: number): number[] => {
    if (reader.isAtEnd) return [];
    return Array.from({ length: Math.max(0, count) }, () => {
        reader.text();
        if (version >= 4) reader.skip(1); // lock
        const volume = reader.byte();
        if (version >= 2) reader.skip(1); // stereo
        return volume;
    });
};

const readCustomInstruments = (reader: Reader): NbsInstrument[] => {
    if (reader.isAtEnd) return [];
    return Array.from({ length: reader.byte() }, () => {
        const name = reader.text();
        reader.text(); // sound file
        const soundKey = reader.byte();
        reader.skip(1); // press the key on screen
        return { name, shift: soundKey - DEFAULT_SOUND_KEY };
    });
};

/** Turns ticks, given in rising order, into milliseconds, following tempo changes. */
const makeClock = (ticksPerSecond: number, changes: { tick: number; ticksPerSecond: number }[]) => {
    let [tick, ms, rate] = [0, 0, ticksPerSecond];
    let next = 0;
    return (target: number) => {
        for (; next < changes.length && changes[next].tick <= target; next++) {
            ms += (changes[next].tick - tick) * 1000 / rate;
            [tick, rate] = [changes[next].tick, changes[next].ticksPerSecond];
        }
        return ms + (target - tick) * 1000 / rate;
    };
};

/** Moves a pitch by octaves until it is on the piano. */
const foldOntoPiano = (midi: number) => {
    if (midi < LOWEST_MIDI) return midi + Math.ceil((LOWEST_MIDI - midi) / 12) * 12;
    if (midi > HIGHEST_MIDI) return midi - Math.ceil((midi - HIGHEST_MIDI) / 12) * 12;
    return midi;
};

const channelFor = (index: number) => {
    const channel = index % 15;
    return channel >= DRUM_CHANNEL ? channel + 1 : channel;
};

interface Hit { time: number; midi: number; velocity: number; instrument: number }

/** One hit per key and moment: songs stack blocks to make them louder, but a key is pressed once. */
const mergeStacked = (hits: Hit[]): Hit[] => {
    const loudest = new Map<string, Hit>();
    for (const hit of hits) {
        const id = `${hit.time}:${hit.midi}`;
        const other = loudest.get(id);
        if (!other || other.velocity < hit.velocity) loudest.set(id, hit);
    }
    return [...loudest.values()];
};

const toEvents = (hits: Hit[], instrumentOf: (id: number) => NbsInstrument): RecordedEvent[] => {
    const nextOnset = new Map<number, number>();
    const ends = new Map<Hit, number>();
    [...hits].reverse().forEach(hit => {
        const limit = nextOnset.get(hit.midi) ?? Infinity;
        const gap = Math.min(REPEAT_GAP_MS, (limit - hit.time) / 2);
        ends.set(hit, Math.min(hit.time + NOTE_MS, limit - gap));
        nextOnset.set(hit.midi, hit.time);
    });
    const order = [...new Set(hits.map(hit => hit.instrument))].sort((a, b) => a - b);
    return hits
        .flatMap((hit, index): RecordedEvent[] => {
            const { name, program } = instrumentOf(hit.instrument);
            const shared = {
                noteId: `nbs-${index}`, note: midiNumberToNote(hit.midi), transpose: 0, instrumentId: 'salamander' as const,
                channel: channelFor(order.indexOf(hit.instrument)), trackName: name || undefined, program,
            };
            return [
                { ...shared, type: 'on', time: hit.time, velocity: hit.velocity },
                { ...shared, type: 'off', time: ends.get(hit) ?? hit.time + NOTE_MS },
            ];
        })
        .sort((a, b) => a.time - b.time || (a.type === b.type ? 0 : a.type === 'off' ? -1 : 1));
};

/** Throws when the file is damaged, is not an NBS song or has no notes for a piano. */
export function parseNbsFile(buffer: ArrayBuffer): NbsImport {
    const reader = new Reader(buffer);
    const { version, builtInCount, layerCount, ticksPerSecond } = readHeader(reader);
    const notes = readNotes(reader, version);
    const layerVolumes = readLayerVolumes(reader, version, layerCount);
    const custom = readCustomInstruments(reader);

    const instrumentOf = (id: number): NbsInstrument => (
        id >= builtInCount ? custom[id - builtInCount] : BUILT_IN[id]
    ) ?? { name: '', shift: 0 };
    const isTempoChanger = (note: NbsNote) => note.instrument >= builtInCount && instrumentOf(note.instrument).name === TEMPO_CHANGER;

    const timeAt = makeClock(ticksPerSecond, notes
        .filter(note => isTempoChanger(note) && note.cents !== 0)
        .map(note => ({ tick: note.tick, ticksPerSecond: Math.abs(note.cents) / BPM_PER_TICK_RATE })));

    const audible = notes
        .filter(note => !isTempoChanger(note))
        .map(note => ({ ...note, velocity: Math.min(100, Math.round(note.velocity * (layerVolumes[note.layer] ?? 100) / 100)) }))
        .filter(note => note.velocity > 0);
    const pitched = audible.filter(note => !instrumentOf(note.instrument).isDrum);
    if (pitched.length === 0) throw new NbsEmptyError('NBS: no pitched notes');

    const hits = pitched.map(({ tick, instrument, key, velocity, cents }) => ({
        time: timeAt(tick),
        midi: foldOntoPiano(LOWEST_MIDI + key + instrumentOf(instrument).shift + Math.round(cents / 100)),
        velocity,
        instrument,
    }));
    return { events: toEvents(mergeStacked(hits), instrumentOf), skippedDrums: audible.length - pitched.length };
}
