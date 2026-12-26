
import React, { useRef, useState } from 'react';
import { PIANO_KEYS, type PianoKey } from '../services/pianoLayout';
import { guideFillOpacity } from '../services/practiceGuide';

const EMPTY_GUIDE = new Map<string, number>();
const WHITE_KEYS = PIANO_KEYS.filter(key => !key.isBlack);
const BLACK_KEYS = PIANO_KEYS.filter(key => key.isBlack);

/** What a key looks like: resting, held down by the player, or asked for by practice. */
const keyState = (isUserActive: boolean, guideLevel: number) => {
    if (isUserActive) return 'is-down is-lit-played';
    if (guideLevel >= 1) return 'is-lit-guide';
    return guideLevel > 0 ? 'is-near' : '';
};

interface PianoKeyboardProps {
    activeNotes: Set<string>;
    /** Practice guide brightness per note: rising as it approaches, 1 = press now. */
    guideNotes?: Map<string, number>;
    onPlayNote: (note: string) => void;
    onStopNote: (note: string) => void;
    ariaLabel?: string;
}

const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
    activeNotes,
    guideNotes = EMPTY_GUIDE,
    onPlayNote,
    onStopNote,
    ariaLabel = '88-key piano keyboard',
}) => {
    const lastTouchNoteId = useRef<string | null>(null);
    const keyRefs = useRef(new Map<string, HTMLDivElement>());
    const keyboardPressedRef = useRef(new Set<string>());
    const [focusedNote, setFocusedNote] = useState('C4');

    const moveKeyboardFocus = (noteId: string, direction: 'previous' | 'next' | 'first' | 'last') => {
        const currentIndex = PIANO_KEYS.findIndex(key => key.noteId === noteId);
        let nextIndex = currentIndex;
        if (direction === 'previous') nextIndex = Math.max(0, currentIndex - 1);
        if (direction === 'next') nextIndex = Math.min(PIANO_KEYS.length - 1, currentIndex + 1);
        if (direction === 'first') nextIndex = 0;
        if (direction === 'last') nextIndex = PIANO_KEYS.length - 1;
        const nextNote = PIANO_KEYS[nextIndex]?.noteId;
        if (!nextNote) return;
        setFocusedNote(nextNote);
        requestAnimationFrame(() => keyRefs.current.get(nextNote)?.focus());
    };

    const handleKeyboardDown = (e: React.KeyboardEvent, noteId: string) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!keyboardPressedRef.current.has(noteId)) {
                keyboardPressedRef.current.add(noteId);
                onPlayNote(noteId);
            }
            return;
        }
        const directions: Record<string, 'previous' | 'next' | 'first' | 'last'> = {
            ArrowLeft: 'previous',
            ArrowDown: 'previous',
            ArrowRight: 'next',
            ArrowUp: 'next',
            Home: 'first',
            End: 'last',
        };
        const direction = directions[e.key];
        if (direction) {
            e.preventDefault();
            moveKeyboardFocus(noteId, direction);
        }
    };

    const handleKeyboardUp = (e: React.KeyboardEvent, noteId: string) => {
        if ((e.key === 'Enter' || e.key === ' ') && keyboardPressedRef.current.delete(noteId)) {
            e.preventDefault();
            onStopNote(noteId);
        }
    };

    const handleNoteAction = (noteId: string, action: 'down' | 'up' | 'enter' | 'leave', e: React.MouseEvent) => {
        e.preventDefault();

        if (action === 'down') {
            onPlayNote(noteId);
        } else if (action === 'up') {
            onStopNote(noteId);
        } else if (action === 'enter') {
            if (e.buttons === 1) onPlayNote(noteId);
        } else if (action === 'leave') {
            if (e.buttons === 1) onStopNote(noteId);
        }
    };

    const handleTouchStart = (e: React.TouchEvent, noteId: string) => {
        e.preventDefault();
        onPlayNote(noteId);
        lastTouchNoteId.current = noteId;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        const touch = e.touches[0];
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        const keyEl = target?.closest('[data-note-id]');

        if (keyEl) {
            const noteId = keyEl.getAttribute('data-note-id');
            if (noteId && noteId !== lastTouchNoteId.current) {
                if (lastTouchNoteId.current) {
                    onStopNote(lastTouchNoteId.current);
                }
                onPlayNote(noteId);
                lastTouchNoteId.current = noteId;
            }
        } else {
            if (lastTouchNoteId.current) {
                onStopNote(lastTouchNoteId.current);
                lastTouchNoteId.current = null;
            }
        }
    };

    const handleTouchEnd = () => {
        if (lastTouchNoteId.current) {
            onStopNote(lastTouchNoteId.current);
            lastTouchNoteId.current = null;
        }
    };

    const renderKey = (key: PianoKey) => {
        const { noteId } = key;
        const isUserActive = activeNotes.has(noteId);
        const guideLevel = guideNotes.get(noteId) ?? 0;
        return (
            <div
                key={noteId}
                ref={(element) => {
                    if (element) keyRefs.current.set(noteId, element);
                    else keyRefs.current.delete(noteId);
                }}
                data-note-id={noteId}
                role="button"
                aria-label={noteId}
                aria-pressed={isUserActive || guideLevel >= 1}
                tabIndex={focusedNote === noteId ? 0 : -1}
                className={`${key.isBlack ? 'kp-ebony' : 'kp-ivory'} focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--kp-guide)] ${keyState(isUserActive, guideLevel)}`}
                style={{
                    ...(key.isBlack ? { left: `${key.leftPct}%`, width: `${key.widthPct}%` } : {}),
                    '--near': `${guideFillOpacity(guideLevel) * 100}%`,
                } as React.CSSProperties}
                onFocus={() => setFocusedNote(noteId)}
                onKeyDown={(e) => handleKeyboardDown(e, noteId)}
                onKeyUp={(e) => handleKeyboardUp(e, noteId)}
                onBlur={() => {
                    if (keyboardPressedRef.current.delete(noteId)) onStopNote(noteId);
                }}
                onMouseDown={(e) => handleNoteAction(noteId, 'down', e)}
                onMouseUp={(e) => handleNoteAction(noteId, 'up', e)}
                onMouseEnter={(e) => handleNoteAction(noteId, 'enter', e)}
                onMouseLeave={(e) => handleNoteAction(noteId, 'leave', e)}
                onTouchStart={(e) => handleTouchStart(e, noteId)}
            >
                {key.note === 'C' && <span className="absolute inset-x-0 bottom-[calc(var(--w)*0.42)] text-center text-[10px] text-black/40 font-medium hidden sm:block">{noteId}</span>}
            </div>
        );
    };

    return (
        <div
            className="kp-piano h-full w-full select-none cursor-pointer touch-none"
            style={{ touchAction: 'none' }}
            role="group"
            aria-label={ariaLabel}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
        >
            <div className="kp-piano-keys">
                {WHITE_KEYS.map(renderKey)}
                {BLACK_KEYS.map(renderKey)}
            </div>
        </div>
    );
};

export default React.memo(PianoKeyboard);
