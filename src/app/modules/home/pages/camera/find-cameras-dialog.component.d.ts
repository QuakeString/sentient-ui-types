import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { CameraService } from '@core/http/camera.service';
import { DeviceService } from '@core/http/device.service';
import { EntityType } from '@shared/models/entity-type.models';
import { CameraChannel, DiscoverResult, FoundDevice, ProbeResult, streamText } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
export interface FindCamerasDialogData {
    /** Networks to scan instead of the server's own. */
    ranges?: string[];
}
export type FoundStatus = 'new' | 'checking' | 'ready' | 'onvif-off' | 'login-failed' | 'not-found' | 'added' | 'nvr' | 'failed' | 'done';
export interface FoundChannel {
    channel: CameraChannel;
    selected: boolean;
    name: string;
    status?: 'done' | 'failed';
    error?: string;
}
export interface FoundRow {
    found: FoundDevice;
    selected: boolean;
    name: string;
    status: FoundStatus;
    probe?: ProbeResult;
    /** Recorder channels (or the one camera stream set) after a login. */
    channels: FoundChannel[];
    /** Own login for a camera that refused the shared one. */
    username: string;
    password: string;
    error?: string;
}
/**
 * Find cameras: scans the plant network (ONVIF WS-Discovery plus RTSP port
 * 554), reads each ticked camera with one login (ONVIF: stream addresses,
 * maker, model, recorder channels; otherwise the makers' usual RTSP paths),
 * and adds the cameras as devices with the Camera profile.
 */
export declare class FindCamerasDialogComponent extends DialogComponent<FindCamerasDialogComponent, number> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<FindCamerasDialogComponent, number>;
    private fb;
    private cameraService;
    private deviceService;
    private translate;
    data: FindCamerasDialogData;
    readonly EntityType: typeof EntityType;
    readonly streamText: typeof streamText;
    readonly scanning: import("@angular/core").WritableSignal<boolean>;
    readonly working: import("@angular/core").WritableSignal<boolean>;
    readonly result: import("@angular/core").WritableSignal<DiscoverResult>;
    readonly rows: import("@angular/core").WritableSignal<FoundRow[]>;
    readonly showRanges: import("@angular/core").WritableSignal<boolean>;
    readonly scanError: import("@angular/core").WritableSignal<string>;
    /** Cameras added so far in this dialog. */
    readonly added: import("@angular/core").WritableSignal<number>;
    readonly form: import("@angular/forms").FormGroup<{
        ranges: import("@angular/forms").FormControl<string>;
        username: import("@angular/forms").FormControl<string>;
        password: import("@angular/forms").FormControl<string>;
        customerId: import("@angular/forms").FormControl<string>;
    }>;
    readonly summary: import("@angular/core").Signal<{
        cameras: number;
        recorders: number;
    }>;
    /** Cameras the Add button creates. */
    readonly toAdd: import("@angular/core").Signal<number>;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<FindCamerasDialogComponent, number>, fb: FormBuilder, cameraService: CameraService, deviceService: DeviceService, translate: TranslateService, data: FindCamerasDialogData);
    scan(): void;
    private newRow;
    toggleRow(row: FoundRow, selected: boolean): void;
    toggleChannel(row: FoundRow, ch: FoundChannel, selected: boolean): void;
    renameRow(row: FoundRow, name: string): void;
    renameChannel(row: FoundRow, ch: FoundChannel, name: string): void;
    setOwnLogin(row: FoundRow, field: 'username' | 'password', value: string): void;
    /** Whole list ticked (only rows that can be added). */
    get allSelected(): boolean;
    toggleAll(selected: boolean): void;
    selectable(row: FoundRow): boolean;
    makeModel(row: FoundRow): string;
    /** Reads the ticked devices with their login (streams, channels). */
    read(): Promise<void>;
    /** Reads what is not read yet, then creates every ticked camera. */
    add(): Promise<void>;
    byHand(): void;
    cancel(): void;
    private probe;
    private create;
    private resetFailedLogins;
    private parallel;
    private update;
    /** Changes a row (or one of its channels) in place and publishes the list again. */
    private mutate;
    private notify;
    static ɵfac: i0.ɵɵFactoryDeclaration<FindCamerasDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FindCamerasDialogComponent, "st-find-cameras-dialog", never, {}, {}, never, never, false, never>;
}
