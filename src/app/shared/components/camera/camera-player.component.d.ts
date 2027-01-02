import { CameraStream, PrivacyMask } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
/** What the picture is doing. */
export type CameraPlayState = 'idle' | 'connecting' | 'live' | 'hls' | 'reconnecting' | 'offline' | 'denied' | 'off' | 'paused';
/**
 * Live picture of one camera. WebRTC (WHEP, through SENTIENT) first, LL-HLS
 * when WebRTC gives no picture (blocked UDP/TCP 8189, old browsers).
 * The stream stops while the tile is hidden (other tab, scrolled away) and
 * starts again when it shows. A lost stream reconnects by itself.
 *
 * Either `deviceId` (asks SENTIENT for a stream token, needs "View video")
 * or `token` (a preview token the Test connection answer carried).
 */
export declare class CameraPlayerComponent {
    readonly deviceId: import("@angular/core").InputSignal<string>;
    readonly token: import("@angular/core").InputSignal<string>;
    readonly stream: import("@angular/core").InputSignal<CameraStream>;
    /** Fill the tile (crop) instead of showing the whole picture. */
    readonly cover: import("@angular/core").InputSignal<boolean>;
    /** Areas to hide; with `deviceId` the camera's own masks come with the token. */
    readonly masks: import("@angular/core").InputSignal<PrivacyMask[]>;
    readonly stateChange: import("@angular/core").OutputEmitterRef<CameraPlayState>;
    readonly state: import("@angular/core").WritableSignal<CameraPlayState>;
    /** Short reason under the picture when there is none. */
    readonly message: import("@angular/core").WritableSignal<string>;
    private readonly tokenMasks;
    readonly shownMasks: import("@angular/core").Signal<PrivacyMask[]>;
    private readonly video;
    private readonly host;
    private readonly cameras;
    private readonly zone;
    private pc;
    private hls;
    private currentToken;
    private tokenExpires;
    /** Bumps on every start/stop so late answers of an old attempt are dropped. */
    private run;
    private retry;
    private timers;
    private visible;
    private hiddenTimer;
    private observer;
    constructor();
    private inView;
    /** A PNG of the frame on screen, or null before the first frame. */
    snapshot(): Promise<Blob | null>;
    /** Size of the picture the camera sends. */
    get resolution(): string;
    /** Starts again now (the Retry button). */
    restart(): void;
    private setVisible;
    private start;
    private fetchToken;
    private startWebRtc;
    /** Non-trickle WHEP: the offer carries every candidate. */
    private iceGathered;
    private startHls;
    /** Keeps the HLS token fresh (WebRTC needs it only to connect). */
    private renewLoop;
    /** The stream broke: try again soon, later and later. */
    private lost;
    /** The camera gives no picture: say so and keep trying slowly. */
    private offline;
    private stop;
    private teardown;
    private closePc;
    private errorText;
    private jsonMessage;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraPlayerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraPlayerComponent, "st-camera-player", never, { "deviceId": { "alias": "deviceId"; "required": false; "isSignal": true; }; "token": { "alias": "token"; "required": false; "isSignal": true; }; "stream": { "alias": "stream"; "required": false; "isSignal": true; }; "cover": { "alias": "cover"; "required": false; "isSignal": true; }; "masks": { "alias": "masks"; "required": false; "isSignal": true; }; }, { "stateChange": "stateChange"; }, never, never, false, never>;
}
