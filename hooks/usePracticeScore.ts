import { useCallback, useEffect, useRef, useState } from 'react';
import type { RecordedEvent } from '../types';
import {
    accuracyOf, countExpected, recordPress, starsFor, startTally, type PracticeEvent, type PracticeTally,
} from '../services/practiceScore';

export interface PracticeSummary {
    tally: PracticeTally;
    accuracy: number;
    stars: number;
    usedWait: boolean;
}

interface PracticeRun { tally: PracticeTally; isFullRun: boolean; usedWait: boolean; minSpeed: number }

interface UsePracticeScoreProps {
    events: RecordedEvent[];
    isWaitMode: boolean;
    playbackSpeed: number;
    /** A run from the first note to the last in which something was played. */
    onFinish: (summary: PracticeSummary) => void;
}

/** Keeps the tally of the current practice run. */
export function usePracticeScore({ events, isWaitMode, playbackSpeed, onFinish }: UsePracticeScoreProps) {
    const [tally, setTally] = useState<PracticeTally | null>(null);
    const runRef = useRef<PracticeRun | null>(null);

    useEffect(() => {
        runRef.current = null;
        setTally(null);
    }, [events]);

    // Help used at any point counts for the whole run.
    useEffect(() => {
        const run = runRef.current;
        if (run) runRef.current = { ...run, usedWait: run.usedWait || isWaitMode, minSpeed: Math.min(run.minSpeed, playbackSpeed) };
    }, [isWaitMode, playbackSpeed]);

    const handlePracticeEvent = useCallback((event: PracticeEvent) => {
        if (event.type === 'start') {
            const firstNote = events.find(evt => evt.type === 'on')?.time ?? 0;
            const isFullRun = event.fromMs <= firstNote;
            // Resuming after a pause continues the same run.
            if (runRef.current && !isFullRun) return;
            const next = startTally(countExpected(events, event.fromMs));
            runRef.current = { tally: next, isFullRun, usedWait: isWaitMode, minSpeed: playbackSpeed };
            setTally(next);
            return;
        }
        const run = runRef.current;
        if (!run) return;
        if (event.type === 'press') {
            const next = recordPress(run.tally, event.outcome, event.timeMs, event.pitch);
            runRef.current = { ...run, tally: next };
            setTally(next);
            return;
        }
        runRef.current = null;
        // Someone who only listened gets no result; someone who missed every beat needs its advice.
        if (!run.isFullRun || run.tally.hits + run.tally.mistakes === 0) return;
        const accuracy = accuracyOf(run.tally);
        onFinish({ tally: run.tally, accuracy, usedWait: run.usedWait, stars: starsFor({ accuracy, usedWait: run.usedWait, minSpeed: run.minSpeed }) });
    }, [events, isWaitMode, playbackSpeed, onFinish]);

    return { tally, handlePracticeEvent };
}
