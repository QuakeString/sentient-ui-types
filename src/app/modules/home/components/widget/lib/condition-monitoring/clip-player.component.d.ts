import * as i0 from "@angular/core";
/** What a finding's sensor was asked to capture when the finding appeared. */
export interface FindingCapture {
    deviceId: string;
    requestId: string;
    ts: number;
    keys: string[];
}
export declare const findingCaptures: (details: any) => FindingCapture[];
/** The sound clip recorded for a finding: the Listen button grows into a player
 *  (stop, level, seek slider, time). One clip plays at a time. */
export declare class ClipPlayerComponent {
    private static playing;
    readonly capture: import("@angular/core").InputSignal<FindingCapture>;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    /** Seconds played, and the clip's length (0 while it downloads). */
    readonly elapsed: import("@angular/core").WritableSignal<number>;
    readonly duration: import("@angular/core").WritableSignal<number>;
    readonly position: import("@angular/core").Signal<string>;
    private readonly translate;
    private readonly store;
    private readonly api;
    private audio;
    private source;
    private buffer;
    private loading;
    private clock;
    private startedAt;
    private scrubbing;
    constructor();
    /** Plays the first clip after the capture request; a second click stops it.
     *  Audio is unlocked inside the click itself: the clip arrives over the
     *  network later, when browsers no longer count it as the user's action. */
    toggle(): void;
    /** Dragging the slider: the time follows the thumb; the clip jumps on release. */
    scrub(value: number, commit: boolean): void;
    private startAt;
    private tick;
    private dropSource;
    private stop;
    static ɵfac: i0.ɵɵFactoryDeclaration<ClipPlayerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ClipPlayerComponent, "st-cm-clip", never, { "capture": { "alias": "capture"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
