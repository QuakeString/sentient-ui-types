import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { CameraService } from '@core/http/camera.service';
import { DeviceService } from '@core/http/device.service';
import { EntityRelationService } from '@core/http/entity-relation.service';
import { EntityType } from '@shared/models/entity-type.models';
import { EntityId } from '@shared/models/id/entity-id';
import { CameraConfig, CameraInfo, CameraStream, CameraTestResult, PrivacyMask, RecorderKind } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
export interface CameraSettingsDialogData {
    /** A camera to edit; absent to add one. */
    deviceId?: string;
    /** Filled in for a new camera (from Find cameras). */
    prefill?: Partial<CameraConfig> & {
        name?: string;
    };
    readonly?: boolean;
}
/**
 * Camera settings: the stream addresses, login and transport of one camera,
 * and the machine or area it watches. Test connection asks the camera
 * directly (clear reason when it fails) and then shows a live picture
 * through the video relay. Adding creates a device with the Camera profile.
 */
export declare class CameraSettingsDialogComponent extends DialogComponent<CameraSettingsDialogComponent, CameraInfo> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<CameraSettingsDialogComponent, CameraInfo>;
    private fb;
    private cameraService;
    private deviceService;
    private relationService;
    private translate;
    data: CameraSettingsDialogData;
    readonly EntityType: typeof EntityType;
    readonly monitorTypes: EntityType[];
    readonly isEdit: boolean;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly testing: import("@angular/core").WritableSignal<boolean>;
    readonly test: import("@angular/core").WritableSignal<CameraTestResult>;
    readonly testedStream: import("@angular/core").WritableSignal<CameraStream>;
    readonly camera: import("@angular/core").WritableSignal<CameraInfo>;
    readonly relayOff: import("@angular/core").WritableSignal<boolean>;
    readonly title: import("@angular/core").Signal<string>;
    readonly form: import("@angular/forms").FormGroup<{
        name: import("@angular/forms").FormControl<string>;
        label: import("@angular/forms").FormControl<string>;
        mainStreamUrl: import("@angular/forms").FormControl<string>;
        subStreamUrl: import("@angular/forms").FormControl<string>;
        username: import("@angular/forms").FormControl<string>;
        password: import("@angular/forms").FormControl<string>;
        transport: import("@angular/forms").FormControl<"auto" | "tcp" | "udp">;
        recording: import("@angular/forms").FormControl<"alarm" | "off" | "continuous">;
        recordKeepHours: import("@angular/forms").FormControl<number>;
        recorderKind: import("@angular/forms").FormControl<"" | "hikvision" | "dahua" | "onvif">;
        snapshotUrl: import("@angular/forms").FormControl<string>;
        monitors: import("@angular/forms").FormControl<EntityId>;
    }>;
    readonly masks: import("@angular/core").WritableSignal<PrivacyMask[]>;
    readonly bufferMinutes: import("@angular/core").WritableSignal<number>;
    readonly recorderKinds: RecorderKind[];
    /** Fields of the stored settings this dialog has no input for. */
    private stored;
    private monitorsBefore;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<CameraSettingsDialogComponent, CameraInfo>, fb: FormBuilder, cameraService: CameraService, deviceService: DeviceService, relationService: EntityRelationService, translate: TranslateService, data: CameraSettingsDialogData);
    /** The recorder keeps the video and SENTIENT can play it back from there. */
    get onRecorder(): boolean;
    masksChanged(masks: PrivacyMask[]): void;
    get passwordKept(): boolean;
    streamLine(stream: CameraStream): string;
    runTest(stream?: CameraStream): void;
    testText(r: CameraTestResult): string;
    /** "Connected in 40 ms" / "Connected in 1.2 s". */
    connectText(r: CameraTestResult): string;
    cancel(): void;
    save(): void;
    private saveMonitors;
    private config;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraSettingsDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraSettingsDialogComponent, "st-camera-settings-dialog", never, {}, {}, never, never, false, never>;
}
