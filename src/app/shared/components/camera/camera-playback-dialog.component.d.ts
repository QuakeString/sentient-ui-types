import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { CameraService } from '@core/http/camera.service';
import { CameraRecordings, PrivacyMask } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
export interface CameraPlaybackDialogData {
    deviceId: string;
    name: string;
}
interface Tick {
    left: number;
    label: string;
}
/**
 * Recorded video of one camera: a timeline of what was recorded (SENTIENT's
 * relay, or the camera's recorder), click to play from there, and Save clip
 * keeps the 30 s around the play position (or the last 30 s when nothing
 * plays).
 */
export declare class CameraPlaybackDialogComponent extends DialogComponent<CameraPlaybackDialogComponent, void> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<CameraPlaybackDialogComponent, void>;
    private cameraService;
    private translate;
    data: CameraPlaybackDialogData;
    readonly windows: number[];
    readonly hours: import("@angular/core").WritableSignal<number>;
    readonly end: import("@angular/core").WritableSignal<number>;
    readonly start: import("@angular/core").Signal<number>;
    readonly recordings: import("@angular/core").WritableSignal<CameraRecordings>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    /** What plays: an MP4 address, or a live token (recorder). */
    readonly fileUrl: import("@angular/core").WritableSignal<string>;
    readonly liveToken: import("@angular/core").WritableSignal<string>;
    readonly masks: import("@angular/core").WritableSignal<PrivacyMask[]>;
    /** Epoch ms the playback started at, and where it is now. */
    readonly playFrom: import("@angular/core").WritableSignal<number>;
    readonly position: import("@angular/core").WritableSignal<number>;
    readonly hover: import("@angular/core").WritableSignal<{
        left: number;
        ts: number;
    }>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly lastClip: import("@angular/core").WritableSignal<string>;
    readonly spans: import("@angular/core").Signal<{
        left: number;
        width: number;
    }[]>;
    readonly ticks: import("@angular/core").Signal<Tick[]>;
    readonly cursor: import("@angular/core").Signal<number>;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<CameraPlaybackDialogComponent, void>, cameraService: CameraService, translate: TranslateService, data: CameraPlaybackDialogData);
    setHours(h: number): void;
    refresh(): void;
    onHover(e: MouseEvent): void;
    onClick(e: MouseEvent): void;
    /** Arrows step a minute (Shift: ten) from the play position; Enter plays there. */
    onKey(e: KeyboardEvent): void;
    /** Plays from `ts`, moved to the start of the recording that holds it or follows it. */
    play(ts: number): void;
    onTime(video: HTMLVideoElement): void;
    saveClip(): void;
    openClips(): void;
    live(): void;
    close(): void;
    private load;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraPlaybackDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraPlaybackDialogComponent, "st-camera-playback-dialog", never, {}, {}, never, never, false, never>;
}
export {};
