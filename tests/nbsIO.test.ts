import assert from 'node:assert/strict';
import { NbsEmptyError, parseNbsFile } from '../services/nbsIO';
import { generateMidiFile, parseMidiFile } from '../services/midiIO';

type Block = { tick: number; layer?: number; instrument?: number; key: number; velocity?: number; cents?: number };
interface Song {
    version: number;
    blocks: Block[];
    tempo?: number;
    builtIn?: number;
    volumes?: number[];
    custom?: { name: string; key: number }[];
}

const makeNbs = ({ version, blocks, tempo = 10, builtIn = 16, volumes = [100, 100, 100], custom = [] }: Song): ArrayBuffer => {
    const bytes: number[] = [];
    const byte = (value: number) => bytes.push(value & 255);
    const short = (value: number) => { byte(value); byte(value >> 8); };
    const int = (value: number) => { short(value); short(value >> 16); };
    const text = (value: string) => { const encoded = new TextEncoder().encode(value); int(encoded.length); bytes.push(...encoded); };

    if (version === 0) short(99);
    else { short(0); byte(version); byte(builtIn); if (version >= 3) short(99); }
    short(volumes.length);
    ['曲名', 'author', '', 'about'].forEach(text);
    short(tempo * 100);
    [0, 10, 4].forEach(byte);
    for (let i = 0; i < 5; i++) int(i);
    text('song.mid');
    if (version >= 4) { byte(1); byte(0); short(0); }

    let lastTick = -1;
    for (const tick of [...new Set(blocks.map(block => block.tick))].sort((a, b) => a - b)) {
        short(tick - lastTick);
        lastTick = tick;
        let lastLayer = -1;
        for (const { layer = 0, instrument = 0, key, velocity = 100, cents = 0 } of blocks.filter(block => block.tick === tick)) {
            short(layer - lastLayer);
            lastLayer = layer;
            byte(instrument); byte(key);
            if (version >= 4) { byte(velocity); byte(100); short(cents); }
        }
        short(0);
    }
    short(0);
    for (const volume of volumes) { text('layer'); if (version >= 4) byte(0); byte(volume); if (version >= 2) byte(100); }
    byte(custom.length);
    for (const { name, key } of custom) { text(name); text('x.ogg'); byte(key); byte(0); }
    return new Uint8Array(bytes).buffer;
};
const onsets = (buffer: ArrayBuffer) => parseNbsFile(buffer).events.filter(event => event.type === 'on');

export const nbsTests: { name: string; run: () => void | Promise<void> }[] = [
    {
        name: 'every NBS version from the classic one to 6 gives the same notes and times',
        run: () => {
            for (let version = 0; version <= 6; version++) {
                const notes = onsets(makeNbs({ version, blocks: [{ tick: 0, key: 39 }, { tick: 0, layer: 2, key: 43 }, { tick: 5, layer: 1, key: 87 }] }));
                assert.deepEqual(notes.map(({ note, time }) => [note, time]), [['C4', 0], ['E4', 0], ['C8', 500]], `version ${version}`);
            }
        },
    },
    {
        name: 'NBS instruments sound in their own octave and stay on the piano',
        run: () => {
            const pitch = (instrument: number, key: number) => onsets(makeNbs({ version: 5, blocks: [{ tick: 0, instrument, key }] }))[0].note;
            assert.equal(pitch(0, 39), 'C4');
            assert.equal(pitch(1, 39), 'C2');
            assert.equal(pitch(5, 39), 'C3');
            assert.equal(pitch(7, 39), 'C6');
            assert.equal(pitch(1, 3), 'C1', 'too low, so it moves up by octaves');
            assert.equal(pitch(7, 87), 'C8', 'too high, so it moves down by octaves');
        },
    },
    {
        name: 'NBS volume, layer volume and fine pitch are applied and silent notes dropped',
        run: () => {
            const notes = onsets(makeNbs({
                version: 4, volumes: [50, 0], blocks: [{ tick: 0, key: 39, velocity: 80, cents: 210 }, { tick: 0, layer: 1, key: 50 }],
            }));
            assert.deepEqual(notes.map(({ note, velocity }) => [note, velocity]), [['D4', 40]]);
        },
    },
    {
        name: 'NBS drums are counted and left out, and a song of nothing else is refused',
        run: () => {
            const drum = { tick: 0, layer: 1, instrument: 2, key: 45 };
            const { events, skippedDrums } = parseNbsFile(makeNbs({ version: 5, blocks: [{ tick: 0, key: 39 }, drum] }));
            assert.equal(events.length, 2);
            assert.equal(skippedDrums, 1);
            assert.throws(() => parseNbsFile(makeNbs({ version: 5, blocks: [drum] })), NbsEmptyError);
        },
    },
    {
        name: 'NBS blocks get a short length, end before the same key repeats and merge when stacked',
        run: () => {
            const { events } = parseNbsFile(makeNbs({
                version: 5, blocks: [{ tick: 0, key: 39, velocity: 30 }, { tick: 0, layer: 1, key: 39, velocity: 90 }, { tick: 1, key: 39 }],
            }));
            assert.deepEqual(events.map(({ type, time }) => [type, time]), [['on', 0], ['off', 80], ['on', 100], ['off', 400]]);
            assert.equal(events[0].velocity, 90);
            assert.equal(events[0].noteId, events[1].noteId);
        },
    },
    {
        name: 'NBS custom sounds follow their own key and tempo changers change the speed silently',
        run: () => {
            const notes = onsets(makeNbs({
                version: 5, tempo: 10, custom: [{ name: 'Tempo Changer', key: 45 }, { name: 'Pad', key: 57 }],
                blocks: [{ tick: 0, key: 39 }, { tick: 10, instrument: 16, key: 45, cents: 300 }, { tick: 20, instrument: 17, key: 39 }],
            }));
            assert.deepEqual(notes.map(({ note, time }) => [note, time]), [['C4', 0], ['C5', 1500]]);
        },
    },
    {
        name: 'an NBS song survives export to MIDI with its instruments on separate channels',
        run: async () => {
            const { events } = parseNbsFile(makeNbs({ version: 5, blocks: [{ tick: 0, key: 39 }, { tick: 2, instrument: 1, key: 51 }] }));
            const notes = parseMidiFile(await generateMidiFile(events).arrayBuffer()).filter(event => event.type === 'on');
            assert.deepEqual(notes.map(({ note, channel, program }) => [note, channel, program]), [['C4', 0, 0], ['C3', 1, 32]]);
        },
    },
    {
        name: 'optional NBS sections may be missing, but damaged and foreign files are refused',
        run: () => {
            const song = { version: 5, blocks: [{ tick: 0, key: 39 }], volumes: [100] };
            const whole = makeNbs(song);
            const tailLength = 4 + 'layer'.length + 3 + 1;
            assert.equal(onsets(whole.slice(0, whole.byteLength - tailLength)).length, 1);
            assert.throws(() => parseNbsFile(whole.slice(0, 40)));
            assert.throws(() => parseNbsFile(new ArrayBuffer(0)));
            assert.throws(() => parseNbsFile(new TextEncoder().encode('MThd this is not a song').buffer as ArrayBuffer));
            assert.throws(() => parseNbsFile(makeNbs({ ...song, version: 7 })));
            assert.throws(() => parseNbsFile(makeNbs({ ...song, tempo: 0 })));
            assert.throws(() => parseNbsFile(makeNbs({ ...song, blocks: [{ tick: 0, key: 99 }] })));
        },
    },
];
