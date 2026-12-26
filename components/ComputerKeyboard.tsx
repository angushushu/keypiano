import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ALL_ROWS, IMMUNE_TO_MODIFIERS, getTransposedNote } from '../constants';
import { useSettings } from '../contexts/SettingsContext';
import type { FingerHint } from '../services/practiceGuide';
import VirtualKey from './VirtualKey';

interface ComputerKeyboardProps {
  keyMap: Record<string, string>;
  /** Semitones applied to every key: transposition plus octave shift. */
  offset: number;
  activeKeys: Set<string>;
  playbackKeys: Set<string>;
  /** #L (+1) or bL (-1) held by the player. */
  tempTranspose: number;
  /** The same, held by the piece being played back. */
  playbackTempTranspose: number;
  isPracticeMode: boolean;
  guideKeys: Map<string, number>;
  fingers: Map<string, FingerHint>;
  /** A key just pressed that was not the note practice asked for. */
  wrongCode: string | null;
  onKeyDown: (code: string) => void;
  onKeyUp: (code: string) => void;
}

const FOCUSABLE_CODES = [...new Set(ALL_ROWS.flat().filter(key => !key.isDummy).map(key => key.code))];

/** The on-screen computer keyboard, each key showing the note it plays now. */
const ComputerKeyboard: React.FC<ComputerKeyboardProps> = ({
  keyMap, offset, activeKeys, playbackKeys, tempTranspose, playbackTempTranspose,
  isPracticeMode, guideKeys, fingers, wrongCode, onKeyDown, onKeyUp,
}) => {
  const { t } = useSettings();
  const [focusedCode, setFocusedCode] = useState(FOCUSABLE_CODES[0] ?? '');
  const keyRefs = useRef(new Map<string, HTMLDivElement>());
  const registerKeyRef = useCallback((code: string, element: HTMLDivElement | null) => {
    if (element) keyRefs.current.set(code, element);
    else keyRefs.current.delete(code);
  }, []);
  const moveFocus = useCallback((code: string, direction: 'previous' | 'next' | 'first' | 'last') => {
    const last = FOCUSABLE_CODES.length - 1;
    const current = FOCUSABLE_CODES.indexOf(code);
    const index = { previous: Math.max(0, current - 1), next: Math.min(last, current + 1), first: 0, last }[direction];
    const nextCode = FOCUSABLE_CODES[index];
    if (!nextCode) return;
    setFocusedCode(nextCode);
    requestAnimationFrame(() => keyRefs.current.get(nextCode)?.focus());
  }, []);

  const shownTranspose = tempTranspose !== 0 ? tempTranspose : playbackTempTranspose;
  // In practice mode the piece asks for a modifier through the guide instead of pressing it.
  const heldModifier = tempTranspose !== 0 ? tempTranspose : isPracticeMode ? 0 : playbackTempTranspose;
  const isHeld = useMemo(() => (code: string) => (
    activeKeys.has(code)
    || (!isPracticeMode && playbackKeys.has(code))
    || (code === 'ShiftLeft' && heldModifier === 1)
    || (code === 'ControlLeft' && heldModifier === -1)
  ), [activeKeys, isPracticeMode, playbackKeys, heldModifier]);

  return (
    <div className="kp-desk flex-1 px-[var(--kp-margin)] py-2 md:py-4 flex items-center justify-center relative w-full min-h-0">
      <div className="kp-keys grid shrink-0" style={{ gridTemplateColumns: 'repeat(92, minmax(0, 1fr))', gridTemplateRows: 'repeat(6, minmax(0, 1fr))' }}>
        {ALL_ROWS.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {row.map((key, index) => {
              const { code } = key;
              const hint = isPracticeMode ? fingers.get(code) : undefined;
              const baseNote = keyMap[code];
              const note = hint?.note
                ?? (baseNote && getTransposedNote(baseNote, offset + (IMMUNE_TO_MODIFIERS.has(code) ? 0 : shownTranspose)));
              const hand = hint?.hand === 'left';
              return (
                <VirtualKey key={code + index} {...key} note={note}
                  customLabel={code === 'Coffee' ? t.buyCoffee : key.customLabel}
                  description={t.keyDescriptions[code] ?? key.description}
                  playNoteTemplate={t.playNote}
                  isActive={isHeld(code)}
                  isWrong={wrongCode === code}
                  guideLevel={isPracticeMode ? guideKeys.get(code) ?? 0 : 0}
                  fingerLabel={hint ? `${hand ? t.fingering.leftShort : t.fingering.rightShort}${hint.finger}${hint.holding ? '•' : ''}` : undefined}
                  fingerDescription={hint ? `${t.fingering.finger.replace('{hand}', hand ? t.fingering.left : t.fingering.right).replace('{finger}', String(hint.finger))}${hint.holding ? ` · ${t.fingering.hold}` : ''}` : undefined}
                  onMouseDown={onKeyDown} onMouseUp={onKeyUp}
                  isTabStop={focusedCode === code}
                  onMoveFocus={moveFocus}
                  registerKeyRef={registerKeyRef}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ComputerKeyboard;
