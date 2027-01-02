import { PrivacyMask } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
interface Frame {
    left: number;
    top: number;
    width: number;
    height: number;
}
/**
 * Covers the privacy masks of a camera on top of a <video> or <img>: the
 * masks are fractions of the picture, so they follow it when the element
 * letterboxes (contain) or crops (cover) it.
 */
export declare class CameraMasksComponent {
    readonly masks: import("@angular/core").InputSignal<PrivacyMask[]>;
    /** The element showing the picture. */
    readonly media: import("@angular/core").InputSignal<HTMLImageElement | HTMLVideoElement>;
    readonly cover: import("@angular/core").InputSignal<boolean>;
    readonly frame: import("@angular/core").WritableSignal<Frame>;
    private observer;
    private el;
    private readonly update;
    constructor();
    private attach;
    private measure;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraMasksComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraMasksComponent, "st-camera-masks", never, { "masks": { "alias": "masks"; "required": false; "isSignal": true; }; "media": { "alias": "media"; "required": false; "isSignal": true; }; "cover": { "alias": "cover"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
