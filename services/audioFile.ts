import { MODEL_SAMPLE_RATE } from './audioWindows';

const AUDIO_EXTENSIONS = ['.mp3', '.wav', '.m4a', '.aac', '.ogg', '.opus', '.flac'];
/** For the file picker. */
export const AUDIO_ACCEPT = ['audio/*', ...AUDIO_EXTENSIONS].join(',');
/** Longer files would need more memory than phones and small laptops have to spare. */
export const MAX_AUDIO_MINUTES = 15;
const MAX_AUDIO_BYTES = 200 * 1024 * 1024;

export class AudioTooLongError extends Error {}
/** The browser does not know the format, or the file is damaged. */
export class AudioUnreadableError extends Error {}

/** `audio/midi` is what some systems call a MIDI file, so its name decides first. */
export const isAudioFile = ({ name, type }: { name: string; type: string }): boolean => {
    if (/\.(midi?|nbs)$/i.test(name)) return false;
    return AUDIO_EXTENSIONS.some(extension => name.toLowerCase().endsWith(extension))
        || (type.startsWith('audio/') && !/midi/i.test(type));
};

export const mixToMono = (channels: Float32Array[]): Float32Array => (
    channels[0].map((_, i) => channels.reduce((sum, channel) => sum + channel[i], 0) / channels.length)
);

/** The length the file claims, in seconds, without decoding it; NaN when it does not say. */
const readDuration = (file: File): Promise<number> => new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const audio = new Audio();
    const finish = (duration: number) => { URL.revokeObjectURL(url); resolve(duration); };
    audio.onloadedmetadata = () => finish(Number.isFinite(audio.duration) ? audio.duration : NaN);
    // Decoding decides whether the file is readable, so this is not an error yet.
    audio.onerror = () => finish(NaN);
    audio.preload = 'metadata';
    audio.src = url;
});

const refuseLongAudio = (seconds: number) => {
    if (seconds > MAX_AUDIO_MINUTES * 60) throw new AudioTooLongError(`${seconds} seconds`);
};

/** Lets the browser decode the file and bring it to the model's sample rate. */
export async function readAudioFile(file: File): Promise<Float32Array> {
    if (file.size > MAX_AUDIO_BYTES) throw new AudioTooLongError(`${file.size} bytes`);
    // Hours of audio fit in a small MP3 but not in memory, so ask before decoding.
    refuseLongAudio(await readDuration(file));
    const context = new OfflineAudioContext(1, 1, MODEL_SAMPLE_RATE);
    const audio = await context.decodeAudioData(await file.arrayBuffer()).catch((cause: unknown) => {
        throw new AudioUnreadableError('The browser cannot decode this file', { cause });
    });
    refuseLongAudio(audio.duration);
    return mixToMono(Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i)));
}
