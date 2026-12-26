import { useCallback, useEffect, useRef, useState } from 'react';
import {
    EMPTY_PROGRESS, PROGRESS_STORAGE_KEY, addActivity, countedGap, parseProgress, withResult,
    type LessonResult, type PracticeDay, type Progress,
} from '../services/progress';

const SAVE_INTERVAL_MS = 3000;
const NOTHING: PracticeDay = { ms: 0, notes: 0 };

export function useProgress() {
    const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
    const latestRef = useRef<Progress>(EMPTY_PROGRESS);
    const pendingRef = useRef<PracticeDay>(NOTHING);
    const lastNoteAtRef = useRef(0);

    // Every change starts from what is stored, so two open tabs add up instead
    // of overwriting each other. Without storage the session's value is used.
    const update = useCallback((change: (current: Progress) => Progress) => {
        let stored: string | null = null;
        try { stored = localStorage.getItem(PROGRESS_STORAGE_KEY); } catch { /* Kept in memory only. */ }
        const next = change(stored === null ? latestRef.current : parseProgress(stored));
        try { localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next)); } catch { /* Kept in memory only. */ }
        latestRef.current = next;
        setProgress(next);
    }, []);

    const flush = useCallback(() => {
        const pending = pendingRef.current;
        if (pending.notes === 0) return;
        pendingRef.current = NOTHING;
        update(current => addActivity(current, Date.now(), pending));
    }, [update]);

    useEffect(() => {
        try { latestRef.current = parseProgress(localStorage.getItem(PROGRESS_STORAGE_KEY)); } catch { /* Start empty. */ }
        setProgress(latestRef.current);
        const interval = window.setInterval(flush, SAVE_INTERVAL_MS);
        window.addEventListener('pagehide', flush);
        return () => {
            window.clearInterval(interval);
            window.removeEventListener('pagehide', flush);
            flush();
        };
    }, [flush]);

    /** Counts a played note, and the time since the previous one while playing continues. */
    const trackNote = useCallback(() => {
        const now = Date.now();
        const gap = countedGap(lastNoteAtRef.current, now);
        lastNoteAtRef.current = now;
        const { ms, notes } = pendingRef.current;
        pendingRef.current = { ms: ms + gap, notes: notes + 1 };
    }, []);

    const saveResult = useCallback((key: string, result: LessonResult) => {
        update(current => withResult(current, key, result, Date.now()));
    }, [update]);

    const setGoalMinutes = useCallback((goalMinutes: number) => {
        update(current => ({ ...current, goalMinutes }));
    }, [update]);

    return { progress, trackNote, saveResult, setGoalMinutes };
}
