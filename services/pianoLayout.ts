import { NOTE_NAMES } from '../constants';

/** One of the 88 keys and where it lies, in percent of the keyboard's width. */
export interface PianoKey {
  midi: number;
  note: string;
  octave: number;
  /** Note and octave, e.g. "C#4". */
  noteId: string;
  isBlack: boolean;
  leftPct: number;
  widthPct: number;
}

const LOWEST_MIDI = 21;
const KEY_COUNT = 88;
const WHITE_KEY_COUNT = 52;
export const WHITE_KEY_PCT = 100 / WHITE_KEY_COUNT;
const BLACK_KEY_PCT = WHITE_KEY_PCT * 0.58;

/**
 * How far a black key sits from the middle between its white neighbours, in
 * white keys. On a real piano the groups of two and three are spread apart.
 */
const BLACK_KEY_OFFSET: Record<string, number> = { 'C#': -0.1, 'D#': 0.1, 'F#': -0.13, 'G#': 0, 'A#': 0.13 };

const isBlackNote = (midi: number) => NOTE_NAMES[midi % 12]?.includes('#') ?? false;

/** How many white keys lie to the left of a key. */
const whiteKeysBefore = (midi: number) => (
  Array.from({ length: midi - LOWEST_MIDI }, (_, i) => LOWEST_MIDI + i).filter(other => !isBlackNote(other)).length
);

const layOut = (midi: number): PianoKey => {
  const note = NOTE_NAMES[midi % 12] ?? '';
  const octave = Math.floor(midi / 12) - 1;
  const isBlack = isBlackNote(midi);
  const edge = whiteKeysBefore(midi) * WHITE_KEY_PCT;
  const leftPct = isBlack ? edge + (BLACK_KEY_OFFSET[note] ?? 0) * WHITE_KEY_PCT - BLACK_KEY_PCT / 2 : edge;
  return { midi, note, octave, noteId: `${note}${octave}`, isBlack, leftPct, widthPct: isBlack ? BLACK_KEY_PCT : WHITE_KEY_PCT };
};

/** The piano on screen, lowest key first. The waterfall drops its notes on the same places. */
export const PIANO_KEYS: readonly PianoKey[] = Array.from({ length: KEY_COUNT }, (_, i) => layOut(LOWEST_MIDI + i));
