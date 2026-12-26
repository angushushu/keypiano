import { useCallback, useEffect, useState } from 'react';
import type { RecordedEvent } from '../types';
import { findLesson, lessonToEvents, type Hand, type Lesson } from '../services/songbook';

export type LessonMode = 'practice' | 'listen';
export interface ActiveLesson { lesson: Lesson; hand: Hand; events: RecordedEvent[] }

interface PendingStart { mode: LessonMode; events: RecordedEvent[] }

interface UseLessonPlayerProps {
    recordedEvents: RecordedEvent[];
    /** The piece as it is now, also while recording adds to it. */
    readPiece: () => RecordedEvent[];
    /** Prepares the page (view, tempo, transposition) and loads the piece; false when the player declined. */
    loadLesson: (active: ActiveLesson) => boolean;
    isPracticeMode: boolean;
    setIsPracticeMode: (value: boolean) => void;
    /** Fingering is still being planned, so practice would light the wrong keys. */
    isPreparing: boolean;
    isLoadingSounds: boolean;
    /** The view shows the piece. Leaving it drops a start that is still waiting. */
    isPieceView: boolean;
    startPlayback: (fromMs: number) => void;
}

// Stopping playback copies the event list, so compare its contents. Any edit,
// import or recording brings new events and makes it a different piece.
export const isSamePiece = (a: RecordedEvent[], b: RecordedEvent[]) => a.length === b.length && a[0] === b[0];

/** Loads built-in lessons and starts them once fingering or sounds are ready. */
export function useLessonPlayer({
    recordedEvents, readPiece, loadLesson, isPracticeMode, setIsPracticeMode, isPreparing, isLoadingSounds, isPieceView, startPlayback,
}: UseLessonPlayerProps) {
    const [active, setActive] = useState<ActiveLesson | null>(null);
    const [pending, setPending] = useState<PendingStart | null>(null);

    const activeLesson = active && isSamePiece(recordedEvents, active.events) ? active : null;

    // Edits keep the notes' ids, so an edited lesson still needs its tempo and pitch.
    const loadedLesson = active && readPiece().some(evt => evt.hand && evt.noteId?.startsWith(`${active.lesson.id}-${evt.hand}-`)) ? active : null;

    const cancelStart = useCallback(() => setPending(null), []);
    useEffect(() => { if (!isPieceView) cancelStart(); }, [isPieceView, cancelStart]);

    const startLesson = useCallback((lessonId: string, hand: Hand, mode: LessonMode) => {
        const lesson = findLesson(lessonId);
        if (!lesson) return;
        const next = { lesson, hand, events: lessonToEvents(lesson, hand) };
        if (!loadLesson(next)) return;
        setActive(next);
        setIsPracticeMode(mode === 'practice');
        setPending({ mode, events: next.events });
    }, [loadLesson, setIsPracticeMode]);

    /** Plays the loaded piece, lesson or not, from the top with the settings chosen in the same click. */
    const restart = useCallback((mode: LessonMode) => {
        setIsPracticeMode(mode === 'practice');
        setPending({ mode, events: recordedEvents });
    }, [recordedEvents, setIsPracticeMode]);

    const isReady = pending !== null && isSamePiece(recordedEvents, pending.events)
        && (pending.mode === 'practice' ? isPracticeMode && !isPreparing : !isPracticeMode && !isLoadingSounds);
    useEffect(() => {
        if (!isReady) return;
        setPending(null);
        startPlayback(0);
    // startPlayback is new on every render; the flags decide when to start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady]);

    return { activeLesson, loadedLesson, startLesson, restart, cancelStart };
}
