import { useCallback, useEffect, useRef, useState } from 'react';
import { readAudioFile } from '../services/audioFile';
import type { RecordedEvent } from '../types';
import type { TranscriptionRequest, TranscriptionResponse } from '../workers/transcriptionWorker';

export interface TranscriptionJob {
    name: string;
    /** From 0 to 1; null while the file and the model are loading. */
    progress: number | null;
}

/** Relative to the page, so it also works when the site lives in a subfolder. */
const MODEL_PATH = 'models/basic-pitch-1.0.1/model.json';

const transcribe = (samples: Float32Array, signal: AbortSignal, onProgress: (progress: number) => void) => (
    new Promise<RecordedEvent[]>((resolve, reject) => {
        const worker = new Worker(new URL('../workers/transcriptionWorker.ts', import.meta.url), { type: 'module' });
        const finish = (settle: () => void) => { worker.terminate(); settle(); };
        signal.addEventListener('abort', () => finish(() => reject(signal.reason)), { once: true });
        worker.onerror = event => { event.preventDefault(); finish(() => reject(new Error(event.message || 'The worker could not start'))); };
        worker.onmessage = ({ data }: MessageEvent<TranscriptionResponse>) => {
            if (data.type === 'progress') onProgress(data.progress);
            else if (data.type === 'done') finish(() => resolve(data.events));
            else finish(() => reject(new Error(data.message)));
        };
        const request: TranscriptionRequest = { samples, modelUrl: new URL(MODEL_PATH, document.baseURI).href };
        worker.postMessage(request, [samples.buffer]);
    })
);

interface TranscriptionCallbacks {
    onDone: (events: RecordedEvent[], name: string) => void;
    onError: (error: unknown) => void;
}

/** Listens to one audio file at a time, in the background; a new file replaces the one before. */
export function useAudioTranscription(callbacks: TranscriptionCallbacks) {
    const [job, setJob] = useState<TranscriptionJob | null>(null);
    const abortRef = useRef<AbortController | null>(null);
    // The player may do a lot while waiting, so call back into the latest render.
    const callbacksRef = useRef(callbacks);
    useEffect(() => { callbacksRef.current = callbacks; });

    const cancel = useCallback(() => {
        abortRef.current?.abort();
        abortRef.current = null;
        setJob(null);
    }, []);
    useEffect(() => () => abortRef.current?.abort(), []);

    const start = useCallback(async (file: File) => {
        abortRef.current?.abort();
        const controller = new AbortController();
        const { signal } = controller;
        abortRef.current = controller;
        setJob({ name: file.name, progress: null });
        try {
            const samples = await readAudioFile(file);
            if (signal.aborted) return;
            const events = await transcribe(samples, signal, progress => setJob({ name: file.name, progress }));
            setJob(null);
            callbacksRef.current.onDone(events, file.name);
        } catch (error) {
            if (signal.aborted) return;
            console.warn('Could not turn the audio into notes:', error);
            setJob(null);
            callbacksRef.current.onError(error);
        }
    }, []);

    return { job, start, cancel };
}
