import { useEffect, useRef } from 'react';
import { useMetronome } from '../contexts/MetronomeContext';
import { useSynth } from '../contexts/SynthContext';
import type { ActiveLesson } from './useLessonPlayer';

/** A lesson brings its tempo and is written for untransposed keys. The player's own settings return after it. */
export function useLessonSettings(loadedLesson: ActiveLesson | null) {
    const { transposeBase, setTransposeBase, octaveShift, setOctaveShift } = useSynth();
    const { setPieceBpm } = useMetronome();
    const ownPitchRef = useRef<{ transposeBase: number; octaveShift: number } | null>(null);

    useEffect(() => {
        setPieceBpm(loadedLesson?.lesson.bpm ?? null);
        if (loadedLesson) {
            ownPitchRef.current ??= { transposeBase, octaveShift };
            setTransposeBase(0);
            setOctaveShift(0);
            return;
        }
        if (!ownPitchRef.current) return;
        setTransposeBase(ownPitchRef.current.transposeBase);
        setOctaveShift(ownPitchRef.current.octaveShift);
        ownPitchRef.current = null;
    // Only loading or leaving a lesson changes these; later changes are the player's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loadedLesson]);
}
