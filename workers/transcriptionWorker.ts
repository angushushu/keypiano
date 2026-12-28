import { env, setBackend, tensor3d, tidy, type Tensor } from '@tensorflow/tfjs-core';
import { loadGraphModel, type GraphModel } from '@tensorflow/tfjs-converter';
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';
import wasmUrl from '@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm.wasm?url';
import wasmSimdUrl from '@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm-simd.wasm?url';
import { KEPT_FRAMES, PITCH_COUNT, WINDOW_SAMPLES, isSilentWindow, keepReliableFrames, peakOf, sliceWindow, stitchOffset, windowCount } from '../services/audioWindows';
import { decodeNotes, type Activations } from '../services/noteDecoder';
import { measureNotes, toRecordedEvents } from '../services/transcribedNotes';
import type { RecordedEvent } from '../types';

export interface TranscriptionRequest {
    /** Mono, at MODEL_SAMPLE_RATE. */
    samples: Float32Array;
    modelUrl: string;
}
export type TranscriptionResponse =
    | { type: 'progress'; progress: number }
    | { type: 'done'; events: RecordedEvent[] }
    | { type: 'failed'; message: string };

/** The names the model gives to "key is sounding" and "key was struck". */
const OUTPUTS = ['Identity_1', 'Identity_2'];

const respond = (response: TranscriptionResponse) => self.postMessage(response);

const loadModel = async (modelUrl: string): Promise<GraphModel> => {
    const absolute = (url: string) => new URL(url, self.location.href).href;
    // Threads need cross-origin isolation, which a static host cannot switch on.
    env().set('WASM_HAS_MULTITHREAD_SUPPORT', false);
    setWasmPaths({
        'tfjs-backend-wasm.wasm': absolute(wasmUrl),
        'tfjs-backend-wasm-simd.wasm': absolute(wasmSimdUrl),
        // Never loaded with threads off, but the library insists on an address.
        'tfjs-backend-wasm-threaded-simd.wasm': absolute(wasmSimdUrl),
    });
    if (!await setBackend('wasm')) throw new Error('WebAssembly could not start');
    return loadGraphModel(modelUrl);
};

const listen = async (model: GraphModel, samples: Float32Array): Promise<Activations> => {
    const count = windowCount(samples.length);
    const songPeak = peakOf(samples);
    const size = count * KEPT_FRAMES * PITCH_COUNT;
    const activations: Activations = { frames: new Float32Array(size), onsets: new Float32Array(size) };
    for (let index = 0; index < count; index++) {
        const window = sliceWindow(samples, index);
        if (!isSilentWindow(window, songPeak)) {
            const outputs = tidy(() => model.execute(tensor3d(window, [1, WINDOW_SAMPLES, 1]), OUTPUTS) as Tensor[]);
            const [frames, onsets] = await Promise.all(outputs.map(output => output.data<'float32'>()));
            outputs.forEach(output => output.dispose());
            activations.frames.set(keepReliableFrames(frames), stitchOffset(index));
            activations.onsets.set(keepReliableFrames(onsets), stitchOffset(index));
        }
        respond({ type: 'progress', progress: (index + 1) / count });
    }
    return activations;
};

self.onmessage = async ({ data: { samples, modelUrl } }: MessageEvent<TranscriptionRequest>) => {
    try {
        const activations = await listen(await loadModel(modelUrl), samples);
        respond({ type: 'done', events: toRecordedEvents(measureNotes(decodeNotes(activations), samples)) });
    } catch (error) {
        respond({ type: 'failed', message: error instanceof Error ? error.message : String(error) });
    }
};
