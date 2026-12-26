import { DestroyRef, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { SensorHealth } from './condition-monitoring.models';
import { FullscreenDialog } from './fullscreen-dialog';
import * as i0 from "@angular/core";
/** Shared attribute the sensor reads its capture settings from (and reports back as a client attribute). */
export declare const SENSOR_CONFIG_ATTRIBUTE = "sensorConfig";
export interface SensorSettingsDialogData {
    deviceId: string;
    name: string;
    /** What is known of the sensor when the dialog opens. */
    health: SensorHealth | null;
}
/** The capture settings of one sensor. They are read once, when the dialog
 *  opens: what the sensor reports meanwhile does not change what is typed. */
export declare class SensorSettingsDialogComponent extends FullscreenDialog<SensorSettingsDialogComponent, boolean> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: SensorSettingsDialogData;
    dialogRef: MatDialogRef<SensorSettingsDialogComponent, boolean>;
    private translate;
    private destroyRef;
    readonly fmaxOptions: number[];
    readonly linesOptions: number[];
    /** Spectrum capture interval, min: 5 and 15 for commissioning, then every 30 min up to 24 h. */
    readonly intervalOptions: number[];
    readonly baudOptions: number[];
    /** Null while the settings are read. */
    readonly configForm: import("@angular/core").WritableSignal<FormGroup<any>>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    /** What was last sent, so fields this form does not show survive. */
    private stored;
    /** The sensor reports its settings under its own names (Fmax, LOR…): send them that way too. */
    private standardNames;
    private readonly api;
    private readonly attributes;
    private readonly fb;
    constructor(store: Store<AppState>, router: Router, data: SensorSettingsDialogData, dialogRef: MatDialogRef<SensorSettingsDialogComponent, boolean>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    private get device();
    ngOnInit(): void;
    hasUnsavedChanges(): boolean;
    /** "1 h 30 min" for 90. */
    intervalLabel(m: number): string;
    /** Capture length (s) and spectrum resolution (Hz) of the settings on screen. */
    get captureInfo(): {
        seconds: number;
        resolution: number;
        sampleRate: number;
        samples: number;
    } | null;
    /** Sends the settings to the sensor (shared attribute); the settings check then follows what it reports. */
    save(): void;
    private nearest;
    static ɵfac: i0.ɵɵFactoryDeclaration<SensorSettingsDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SensorSettingsDialogComponent, "st-sensor-settings-dialog", never, {}, {}, never, never, false, never>;
}
