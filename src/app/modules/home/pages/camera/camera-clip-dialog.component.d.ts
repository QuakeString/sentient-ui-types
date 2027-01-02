import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { DialogService } from '@core/services/dialog.service';
import { CameraService } from '@core/http/camera.service';
import { CameraClip } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
export interface CameraClipDialogData {
    clipId: string;
    canDelete?: boolean;
}
/**
 * One saved clip: plays the MP4 SENTIENT keeps, or, for a camera on a
 * recorder, the stretch straight from the recorder. Download and remove.
 */
export declare class CameraClipDialogComponent extends DialogComponent<CameraClipDialogComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<CameraClipDialogComponent, boolean>;
    private cameraService;
    private dialogService;
    private translate;
    data: CameraClipDialogData;
    readonly clip: import("@angular/core").WritableSignal<CameraClip>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    /** Recorder playback: a live token for the player. */
    readonly recorderToken: import("@angular/core").WritableSignal<string>;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<CameraClipDialogComponent, boolean>, cameraService: CameraService, dialogService: DialogService, translate: TranslateService, data: CameraClipDialogData);
    seconds(c: CameraClip): number;
    openCamera(): void;
    remove(): void;
    close(): void;
    private playFromRecorder;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraClipDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraClipDialogComponent, "st-camera-clip-dialog", never, {}, {}, never, never, false, never>;
}
