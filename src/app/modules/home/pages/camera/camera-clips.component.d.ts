import { PageEvent } from '@angular/material/paginator';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CameraClip } from '@shared/models/camera.models';
import { Timewindow } from '@shared/models/time/time.models';
import * as i0 from "@angular/core";
/**
 * Entities › Cameras › Clips: the stretches of video saved for alarms (the
 * Camera clip rule node) or by hand. `?clip=<id>` opens one, `?camera=<id>`
 * and `?alarm=<id>` filter.
 */
export declare class CameraClipsComponent {
    readonly clips: import("@angular/core").WritableSignal<CameraClip[]>;
    readonly total: import("@angular/core").WritableSignal<number>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly page: import("@angular/core").WritableSignal<number>;
    readonly pageSize: import("@angular/core").WritableSignal<number>;
    readonly cameras: import("@angular/core").WritableSignal<{
        id: string;
        name: string;
    }[]>;
    readonly camera: import("@angular/core").WritableSignal<string>;
    readonly alarm: import("@angular/core").WritableSignal<string>;
    readonly canDelete: boolean;
    timewindow: Timewindow;
    private readonly cameraService;
    private readonly dialog;
    private readonly route;
    private readonly router;
    private readonly destroyRef;
    private timers;
    constructor(store: Store<AppState>);
    onCamera(id: string): void;
    clearAlarm(): void;
    onTimewindow(): void;
    onPage(e: PageEvent): void;
    open(clip: CameraClip | string): void;
    reload(): void;
    sizeText(bytes: number): string;
    seconds(c: CameraClip): number;
    private setQuery;
    private load;
    /** A clip is copied out a few seconds after it ends: show it once it is. */
    private watchPending;
    private checkLater;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraClipsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraClipsComponent, "st-camera-clips", never, {}, {}, never, never, false, never>;
}
