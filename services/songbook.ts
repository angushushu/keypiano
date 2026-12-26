import { midiNumberToNote } from '../constants';
import type { Language } from '../i18n';
import type { RecordedEvent } from '../types';

// The built-in course. Lessons are written in jianpu, the numbered notation
// printed on the on-screen keys, so a tune can be read and edited as text:
//
//   1 2 3      do re mi, one beat each (1 = C4)
//   5, 1'      an octave below / above
//   #4 b7      sharp / flat
//   5_ 5__     half a beat, a quarter of a beat
//   5. 5-      one and a half beats, two beats (each dash adds a beat)
//   1+3+5      a chord          0   a rest          |   a bar line
//
// All tunes are traditional or by composers long out of copyright, in simple
// arrangements made for this course.

export type Hand = 'right' | 'left' | 'both';
export type UnitId = 'start' | 'melody' | 'rhythm' | 'hands' | 'black';
type LocalText = Record<Language, string>;

export interface Lesson {
    id: string;
    unit: UnitId;
    title: LocalText;
    /** What this lesson teaches. */
    focus: LocalText;
    bpm: number;
    beatsPerBar: number;
    /** Beats before the first full bar; the last bar is shorter by the same amount. */
    pickupBeats?: number;
    right: string;
    left?: string;
}

export const UNITS: { id: UnitId; title: LocalText }[] = [
    { id: 'start', title: { en: 'First keys', zh: '认识键位' } },
    { id: 'melody', title: { en: 'One-hand tunes', zh: '单手旋律' } },
    { id: 'rhythm', title: { en: 'Rhythm and range', zh: '节奏与音域' } },
    { id: 'hands', title: { en: 'Two hands', zh: '双手配合' } },
    { id: 'black', title: { en: 'Sharps and flats', zh: '升降音' } },
];

const ODE_RIGHT = '3 3 4 5 | 5 4 3 2 | 1 1 2 3 | 3. 2_ 2- | 3 3 4 5 | 5 4 3 2 | 1 1 2 3 | 2. 1_ 1-';

export const LESSONS: Lesson[] = [
    {
        id: 'five-notes', unit: 'start', bpm: 80, beatsPerBar: 4,
        title: { en: 'Do Re Mi Fa Sol', zh: '五个音' },
        focus: { en: 'Find 1 to 5 without looking for long', zh: '认出 1 到 5 的位置' },
        right: '1 2 3 4 | 5 4 3 2 | 1 3 5 3 | 1---',
    },
    {
        id: 'one-octave', unit: 'start', bpm: 80, beatsPerBar: 4,
        title: { en: 'Up and down an octave', zh: '一个八度' },
        focus: { en: 'All seven notes, and the high 1', zh: '七个音，加上高音 1' },
        right: "1 2 3 4 | 5 6 7 1' | 1' 7 6 5 | 4 3 2 1",
    },
    {
        id: 'mary', unit: 'melody', bpm: 96, beatsPerBar: 4,
        title: { en: 'Mary Had a Little Lamb', zh: '玛丽有只小羊羔' },
        focus: { en: 'Your first whole tune, on four notes', zh: '第一首完整的歌，只用四个音' },
        right: '3 2 1 2 | 3 3 3- | 2 2 2- | 3 5 5- | 3 2 1 2 | 3 3 3 3 | 2 2 3 2 | 1---',
    },
    {
        id: 'twinkle', unit: 'melody', bpm: 96, beatsPerBar: 4,
        title: { en: 'Twinkle, Twinkle, Little Star', zh: '小星星' },
        focus: { en: 'Jump from 1 to 5 and walk back down', zh: '从 1 跳到 5，再一步步走回来' },
        right: '1 1 5 5 | 6 6 5- | 4 4 3 3 | 2 2 1- | 5 5 4 4 | 3 3 2- | 5 5 4 4 | 3 3 2- | 1 1 5 5 | 6 6 5- | 4 4 3 3 | 2 2 1-',
    },
    {
        id: 'ode', unit: 'melody', bpm: 100, beatsPerBar: 4,
        title: { en: 'Ode to Joy', zh: '欢乐颂' },
        focus: { en: 'Long steady phrases, with one low 5', zh: '平稳的长乐句，出现一次低音 5' },
        right: `${ODE_RIGHT} | 2 2 3 1 | 2 3_ 4_ 3 1 | 2 3_ 4_ 3 2 | 1 2 5,- | 3 3 4 5 | 5 4 3 2 | 1 1 2 3 | 2. 1_ 1-`,
    },
    {
        id: 'two-tigers', unit: 'rhythm', bpm: 100, beatsPerBar: 4,
        title: { en: 'Frère Jacques', zh: '两只老虎' },
        focus: { en: 'Half-beat notes, two to a beat', zh: '半拍：一拍弹两个音' },
        right: '1 2 3 1 | 1 2 3 1 | 3 4 5- | 3 4 5- | 5_ 6_ 5_ 4_ 3 1 | 5_ 6_ 5_ 4_ 3 1 | 1 5, 1- | 1 5, 1-',
    },
    {
        id: 'jingle-bells', unit: 'rhythm', bpm: 112, beatsPerBar: 4,
        title: { en: 'Jingle Bells', zh: '铃儿响叮当' },
        focus: { en: 'Repeated notes at a lively speed', zh: '稍快速度下的同音连弹' },
        right: '3 3 3- | 3 3 3- | 3 5 1. 2_ | 3--- | 4 4 4. 4_ | 4 3 3 3_ 3_ | 3 2 2 3 | 2- 5- | 3 3 3- | 3 3 3- | 3 5 1. 2_ | 3--- | 4 4 4. 4_ | 4 3 3 3_ 3_ | 5 5 4 2 | 1---',
    },
    {
        id: 'auld-lang-syne', unit: 'rhythm', bpm: 88, beatsPerBar: 4, pickupBeats: 1,
        title: { en: 'Auld Lang Syne', zh: '友谊地久天长' },
        focus: { en: 'Dotted notes, from low 5 up to high 1', zh: '附点节奏，从低音 5 到高音 1' },
        right: "5, | 1. 1_ 1 3 | 2. 1_ 2 3 | 1. 1_ 3 5 | 6-- 6 | 5. 3_ 3 1 | 2. 1_ 2 3 | 1. 6,_ 6, 5, | 1-- 6 | 5. 3_ 3 1 | 2. 1_ 2 6 | 5. 3_ 3 5 | 6-- 1' | 5. 3_ 3 1 | 2. 1_ 2 3 | 1. 6,_ 6, 5, | 1--",
    },
    {
        id: 'jasmine', unit: 'rhythm', bpm: 80, beatsPerBar: 4,
        title: { en: 'Jasmine Flower', zh: '茉莉花' },
        focus: { en: 'A flowing line across an octave and a half', zh: '跨一个半八度的流动旋律' },
        right: "3 3_ 5_ 6_ 1'_ 1'_ 6_ | 5 5_ 6_ 5- | 3 3_ 5_ 6_ 1'_ 1'_ 6_ | 5 5_ 6_ 5- | 5 5 5 3_ 5_ | 6 6 5- | 3 2_ 3_ 5 3_ 2_ | 1 1_ 2_ 1- | 3_ 2_ 1_ 3_ 2. 3_ | 5 6_ 1'_ 5- | 2 3_ 5_ 2_ 3_ 1_ 6,_ | 5,- 6, 1 | 2. 3_ 1_ 2_ 1_ 6,_ | 5,---",
    },
    {
        id: 'ode-two-hands', unit: 'hands', bpm: 84, beatsPerBar: 4,
        title: { en: 'Ode to Joy, two hands', zh: '欢乐颂 · 双手' },
        focus: { en: 'Hold a low note while the tune moves', zh: '左手按住低音，右手弹旋律' },
        right: ODE_RIGHT,
        left: '1,--- | 5,,--- | 1,--- | 5,,--- | 1,--- | 5,,--- | 1,--- | 5,,- 1,-',
    },
    {
        id: 'canon', unit: 'hands', bpm: 80, beatsPerBar: 4,
        title: { en: 'Canon (Pachelbel)', zh: '卡农' },
        focus: { en: 'Both hands move together on every half note', zh: '两只手同时移动，每两拍一次' },
        right: "3'- 2'- | 1'- 7- | 6- 5- | 6- 7- | 1'- 7- | 6- 5- | 4- 3- | 4- 2- | 1---",
        left: '1,- 5,,- | 6,,- 3,,- | 4,,- 1,,- | 4,,- 5,,- | 1,- 5,,- | 6,,- 3,,- | 4,,- 1,,- | 4,,- 5,,- | 1,---',
    },
    {
        id: 'minuet', unit: 'hands', bpm: 92, beatsPerBar: 3,
        title: { en: 'Minuet (Petzold)', zh: '小步舞曲' },
        focus: { en: 'Two independent lines in three-four time', zh: '三拍子，两只手各走各的旋律' },
        right: "5 1_ 2_ 3_ 4_ | 5 1 1 | 6 4_ 5_ 6_ 7_ | 1' 1 1 | 4 5_ 4_ 3_ 2_ | 3 4_ 3_ 2_ 1_ | 7, 1_ 2_ 3_ 1_ | 2-- | 5 1_ 2_ 3_ 4_ | 5 1 1 | 6 4_ 5_ 6_ 7_ | 1' 1 1 | 4 5_ 4_ 3_ 2_ | 3 4_ 3_ 2_ 1_ | 2 3_ 2_ 1_ 7,_ | 1--",
        left: '1,- 2, | 3,-- | 4,-- | 3,-- | 2,-- | 1,-- | 5, 3, 1, | 5, 5,,_ 4,_ 3,_ 2,_ | 3,- 2, | 1, 3, 1, | 4,-- | 3, 4,_ 3,_ 2,_ 1,_ | 2,- 7,, | 1,- 3, | 4, 5, 5,, | 1,- 1,,',
    },
    {
        id: 'chromatic', unit: 'black', bpm: 72, beatsPerBar: 4,
        title: { en: 'All twelve notes', zh: '十二个半音' },
        focus: { en: 'Hold Shift (#L) to raise a note', zh: '按住 Shift（#L）升半音' },
        right: "1 #1 2 #2 | 3 4 #4 5 | #5 6 #6 7 | 1'---",
    },
    {
        id: 'fur-elise', unit: 'black', bpm: 100, beatsPerBar: 3, pickupBeats: 1,
        title: { en: 'Für Elise, opening (Beethoven)', zh: '致爱丽丝 · 开头' },
        focus: { en: 'Quick sharps, with the hands taking turns', zh: '快速的升降音，左右手接力' },
        right: "3'_ #2'_ | 3'_ #2'_ 3'_ 7_ 2'_ 1'_ | 6 0_ 1_ 3_ 6_ | 7 0_ 3_ #5_ 7_ | 1' 0_ 3_ 3'_ #2'_ | 3'_ #2'_ 3'_ 7_ 2'_ 1'_ | 6 0_ 1_ 3_ 6_ | 7 0_ 3_ 1'_ 7_ | 6-",
        left: '0 | 0-- | 6,,_ 3,_ 6,_ 0_ 0 | 3,,_ 3,_ #5,_ 0_ 0 | 6,,_ 3,_ 6,_ 0_ 0 | 0-- | 6,,_ 3,_ 6,_ 0_ 0 | 3,,_ 3,_ #5,_ 0_ 0 | 6,,-',
    },
];

export const findLesson = (id: string) => LESSONS.find(lesson => lesson.id === id);

export const handsOf = (lesson: Lesson): Hand[] => (lesson.left ? ['right', 'left', 'both'] : ['both']);

/** Progress is kept per part, so practising one hand never marks the whole piece as done. */
export const resultKey = (lessonId: string, hand: Hand) => (hand === 'both' ? lessonId : `${lessonId}:${hand}`);

// ─── Notation ───────────────────────────────────────────────────

const DEGREE_SEMITONES = [0, 0, 2, 4, 5, 7, 9, 11];
const PITCH = "[#b]?[0-7][',]*";
const TOKEN = new RegExp(`^(${PITCH}(?:\\+${PITCH})*)(_*)(\\.?)(-*)$`);

export interface ScoreNote { startBeat: number; beats: number; semitone: number }

/** Semitones above middle C, or null for a rest. */
const parsePitch = (text: string): number | null => {
    const digit = Number(text.match(/\d/)?.[0]);
    if (digit === 0) return null;
    const accidental = text.startsWith('#') ? 1 : text.startsWith('b') ? -1 : 0;
    const octave = text.split("'").length - text.split(',').length;
    return DEGREE_SEMITONES[digit] + accidental + octave * 12;
};

export function parseVoice(source: string): { notes: ScoreNote[]; bars: number[] } {
    const notes: ScoreNote[] = [];
    const bars: number[] = [];
    let beat = 0;
    for (const bar of source.split('|')) {
        const barStart = beat;
        for (const token of bar.trim().split(/\s+/)) {
            const match = TOKEN.exec(token);
            if (!match) throw new Error(`Unreadable jianpu token: ${token}`);
            const [, pitches, halvings, dot, dashes] = match;
            const beats = (dot ? 1.5 : 1) / 2 ** halvings.length + dashes.length;
            for (const pitch of pitches.split('+')) {
                const semitone = parsePitch(pitch);
                if (semitone !== null) notes.push({ startBeat: beat, beats, semitone });
            }
            beat += beats;
        }
        bars.push(beat - barStart);
    }
    return { notes, bars };
}

// ─── Lessons as recordings ──────────────────────────────────────

const MIDDLE_C = 60;
/** Notes end slightly early so repeated ones sound, and can be pressed, separately. */
const ARTICULATION = 0.92;
const VOICES = {
    right: { channel: 0, trackName: 'Right hand', velocity: 96 },
    left: { channel: 1, trackName: 'Left hand', velocity: 72 },
} as const;

/** The lesson as playable events, one bar in, exactly like an imported MIDI file. */
export function lessonToEvents(lesson: Lesson, hand: Hand): RecordedEvent[] {
    const msPerBeat = 60_000 / lesson.bpm;
    const leadInBeats = lesson.beatsPerBar - (lesson.pickupBeats ?? 0);
    const voice = (side: 'right' | 'left', source: string) => parseVoice(source).notes.flatMap((note, index): RecordedEvent[] => {
        const { channel, trackName, velocity } = VOICES[side];
        const start = Math.round((leadInBeats + note.startBeat) * msPerBeat);
        const end = Math.round((leadInBeats + note.startBeat + note.beats * ARTICULATION) * msPerBeat);
        const shared = {
            noteId: `${lesson.id}-${side}-${index}`, note: midiNumberToNote(MIDDLE_C + note.semitone),
            transpose: 0, instrumentId: 'salamander' as const, channel, trackName, hand: side,
        };
        return [{ ...shared, type: 'on', time: start, velocity }, { ...shared, type: 'off', time: end }];
    });
    return [
        ...(hand === 'left' ? [] : voice('right', lesson.right)),
        ...(hand === 'right' || !lesson.left ? [] : voice('left', lesson.left)),
    ].sort((a, b) => a.time - b.time);
}
