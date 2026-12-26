import * as i0 from "@angular/core";
/** Whether this device can record (a phone or a laptop with a microphone, over https). */
export declare const canRecordSound: () => boolean;
/** Records how a machine sounds, a few seconds with the device's microphone.
 *  The clip is handed over as a WAV; nothing is uploaded here. */
export declare class SoundRecorderComponent {
    /** Seconds after which it stops by itself. */
    readonly limit: import("@angular/core").InputSignal<number>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    /** The clip; null while a new one is recorded. */
    readonly recorded: import("@angular/core").OutputEmitterRef<Blob>;
    /** The browser asks for the microphone. */
    readonly asking: import("@angular/core").WritableSignal<boolean>;
    readonly recording: import("@angular/core").WritableSignal<boolean>;
    readonly seconds: import("@angular/core").WritableSignal<number>;
    /** Length of the last clip, s. */
    readonly length: import("@angular/core").WritableSignal<number>;
    readonly error: import("@angular/core").WritableSignal<string>;
    private recorder;
    private tick;
    private readonly translate;
    constructor();
    start(): Promise<void>;
    /** Lets go of the microphone; what it heard is not kept. */
    private stopped;
    stop(): Promise<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<SoundRecorderComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SoundRecorderComponent, "st-sound-recorder", never, { "limit": { "alias": "limit"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "recorded": "recorded"; }, never, never, false, never>;
}
