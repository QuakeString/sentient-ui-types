/** Levels of a clip per time and frequency band. */
export interface SoundBands {
    /** Length of the clip, s. */
    duration: number;
    frames: number;
    rows: number;
    /** Upper edge of the highest band, Hz; the lowest starts at 0. */
    maxHz: number;
    /** dB of each band, frame after frame, the lowest band first. */
    levels: Float32Array;
    /** dB of each band over the whole clip. */
    mean: Float32Array;
    peak: number;
}
/** Bands that clips of these sample rates have in common: up to half of the
 *  lowest rate (or `limitHz`), none narrower than a line of the spectra. */
export declare const soundGrid: (rates: number[], limitHz?: number, maxRows?: number) => {
    rows: number;
    maxHz: number;
};
/** Short-time band levels of a clip in dB re `reference`. A band holds the
 *  power between its edges, so clips of different sample rates compare. Works
 *  in slices of a few milliseconds: the page stays free. */
export declare const soundBands: (samples: ArrayLike<number>, rateHz: number, grid: {
    rows: number;
    maxHz: number;
}, reference?: number, maxFrames?: number, stopped?: () => boolean) => Promise<SoundBands | null>;
/** Samples (−1..1) of the 16-bit mono WAV the server sends. */
export declare const decodeWav16: (data: ArrayBuffer) => {
    samples: Float32Array;
    rateHz: number;
} | null;
/** The colours of a level, quiet to loud: card surface, platform blue, amber, red. */
export declare const soundRamp: (dark: boolean) => string[];
/** Mono 16-bit PCM WAV of samples in −1..1. */
export declare const encodeWav16: (samples: Float32Array, rateHz: number) => Blob;
/** Records the microphone as raw samples (no compression, so the clip is
 *  the real signal). Call `stop()` for the samples and the rate. */
export declare class MicRecorder {
    private ctx;
    private stream;
    private node;
    private chunks;
    private length;
    /** Seconds recorded so far. */
    get seconds(): number;
    start(): Promise<void>;
    stop(): Promise<{
        samples: Float32Array;
        rateHz: number;
    }>;
}
/** The server's limit of samples per clip (`MAX_WAVEFORM_SAMPLES`). */
export declare const MAX_WAVEFORM_SAMPLES_UI = 262144;
/** Phone microphones run at 44.1 or 48 kHz; keep the clip under the upload
 *  limit by averaging down to at most 24 kHz (enough for machine sound). */
export declare const downsample: (x: Float32Array, rateHz: number) => {
    samples: Float32Array;
    rateHz: number;
};
