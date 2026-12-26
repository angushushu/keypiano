import { InstrumentID } from './services/audioEngine';

export interface KeyDef {
  code: string;
  label: string;
  description?: string;
  customLabel?: string;
  width?: number;
  height?: number;
  isDummy?: boolean;
  isModifier?: boolean;
}

export interface RecordedEvent {
  /** Stable note instance identity for piano-roll edits and crossing unisons. */
  noteId?: string;
  time: number;
  type: 'on' | 'off';
  note: string;
  code?: string; // Physical key code for visual playback
  transpose: number;
  instrumentId: InstrumentID;
  velocity?: number;
  /** The hand a built-in lesson is written for; unset when nobody said. */
  hand?: 'left' | 'right';
  /** #L (1) or bL (-1) held when the key in `code` was pressed. */
  modifier?: 1 | -1;
  /**
   * MIDI metadata, carried so a file survives an import/export round trip
   * without collapsing into a single track. KeyPiano's own recordings leave
   * these undefined and are exported on channel 1.
   */
  channel?: number;   // 0-15
  trackName?: string;
  program?: number;   // General MIDI program number, 0-127
}

export type MainView = 'learn' | 'keyboard' | 'waterfall' | 'stave' | 'arrange';
export type AutoCaptureMode = 'continuous' | 'pressed';

export type NoteType = 'user' | 'practice';

export interface TriggerNote {
  note: string;
  time: number;
  type: NoteType;
}
