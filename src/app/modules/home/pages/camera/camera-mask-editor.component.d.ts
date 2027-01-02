import { CameraPlayState } from '@shared/components/camera/camera-player.component';
import { PrivacyMask } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
/**
 * Draws privacy masks on a still of the camera: drag on the picture to hide
 * an area, the cross removes one. The still is the first frame the live
 * picture shows, so it works for every camera, with or without a snapshot
 * address.
 */
export declare class CameraMaskEditorComponent {
    readonly deviceId: import("@angular/core").InputSignal<string>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    readonly masks: import("@angular/core").ModelSignal<PrivacyMask[]>;
    readonly still: import("@angular/core").WritableSignal<string>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly drawing: import("@angular/core").WritableSignal<PrivacyMask>;
    readonly noMasks: PrivacyMask[];
    private readonly player;
    private origin;
    private grabTimer;
    constructor();
    onState(state: CameraPlayState): void;
    retake(): void;
    down(e: PointerEvent): void;
    move(e: PointerEvent): void;
    up(): void;
    remove(index: number, e: Event): void;
    clear(): void;
    private grab;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraMaskEditorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraMaskEditorComponent, "st-camera-mask-editor", never, { "deviceId": { "alias": "deviceId"; "required": true; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "masks": { "alias": "masks"; "required": false; "isSignal": true; }; }, { "masks": "masksChange"; }, never, never, false, never>;
}
