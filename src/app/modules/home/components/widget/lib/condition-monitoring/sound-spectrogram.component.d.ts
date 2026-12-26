import { SoundBands } from './sound-utils';
import * as i0 from "@angular/core";
/** A clip as a picture: time to the right, frequency upwards, level as colour. */
export declare class SoundSpectrogramComponent {
    readonly bands: import("@angular/core").InputSignal<SoundBands>;
    readonly label: import("@angular/core").InputSignal<string>;
    /** Level range of the colours, dB, the same for every picture that is compared. */
    readonly min: import("@angular/core").InputSignal<number>;
    readonly max: import("@angular/core").InputSignal<number>;
    /** Length of the time axis, s. */
    readonly seconds: import("@angular/core").InputSignal<number>;
    readonly tip: import("@angular/core").WritableSignal<{
        x: number;
        text: string;
    }>;
    readonly share: import("@angular/core").Signal<number>;
    private readonly canvas;
    private readonly line;
    private readonly dark;
    constructor();
    /** The playing position, s; null when this clip does not play. Straight in the page: it moves with every frame. */
    setPosition(s: number | null): void;
    hz(f: number): string;
    point(e: PointerEvent): void;
    private paint;
    static ɵfac: i0.ɵɵFactoryDeclaration<SoundSpectrogramComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SoundSpectrogramComponent, "st-sound-spectrogram", never, { "bands": { "alias": "bands"; "required": true; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "min": { "alias": "min"; "required": false; "isSignal": true; }; "max": { "alias": "max"; "required": false; "isSignal": true; }; "seconds": { "alias": "seconds"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
