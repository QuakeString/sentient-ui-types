import { CameraClip } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
/**
 * The camera clips saved for an alarm (Camera clip rule node), shown in the
 * alarm details. Nothing shows when the alarm has none or cameras are off.
 */
export declare class AlarmCameraClipsComponent {
    readonly alarmId: import("@angular/core").InputSignal<string>;
    readonly clipOpened: import("@angular/core").OutputEmitterRef<CameraClip>;
    readonly clips: import("@angular/core").WritableSignal<CameraClip[]>;
    private readonly cameraService;
    private timer;
    constructor();
    private load;
    static ɵfac: i0.ɵɵFactoryDeclaration<AlarmCameraClipsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AlarmCameraClipsComponent, "st-alarm-camera-clips", never, { "alarmId": { "alias": "alarmId"; "required": false; "isSignal": true; }; }, { "clipOpened": "clipOpened"; }, never, never, false, never>;
}
