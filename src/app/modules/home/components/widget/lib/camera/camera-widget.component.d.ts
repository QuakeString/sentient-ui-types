import { OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { CameraForEntity, CameraStream } from '@shared/models/camera.models';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { CameraPlayState } from '@shared/components/camera/camera-player.component';
import * as i0 from "@angular/core";
export interface CameraWidgetSettings {
    /** main, sub, or auto (main for one picture, sub in a grid). */
    stream: 'auto' | CameraStream;
    /** 0 = by the number of cameras. */
    columns: number;
    showValues: boolean;
    showAlarm: boolean;
    /** Crop to fill each tile instead of showing the whole picture. */
    fill: boolean;
}
export declare const cameraWidgetDefaultSettings: CameraWidgetSettings;
interface ValueLine {
    label: string;
    value: string;
}
interface ActiveAlarm {
    type: string;
    severity: AlarmSeverity;
    time: number;
}
interface Tile {
    camera: CameraForEntity;
    /** Index of the datasource (machine) the tile belongs to. */
    source: number;
}
/**
 * Camera widget: the live picture of the cameras of the datasource entities.
 * An entity that is a camera shows itself; any other entity (a conveyor, a
 * furnace) shows the cameras related to it with "Monitors". The keys of the
 * datasource show over the picture, and an active alarm of the entity puts a
 * banner on top. One camera fills the card; several make a grid.
 */
export declare class CameraWidgetComponent implements OnInit {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly settings: import("@angular/core").WritableSignal<CameraWidgetSettings>;
    readonly tiles: import("@angular/core").WritableSignal<Tile[]>;
    readonly loaded: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    /** Values per datasource index. */
    readonly values: import("@angular/core").WritableSignal<ValueLine[][]>;
    /** Active alarm per datasource index. */
    readonly alarms: import("@angular/core").WritableSignal<ActiveAlarm[]>;
    /** Play state per camera id. */
    readonly states: import("@angular/core").WritableSignal<Record<string, CameraPlayState>>;
    readonly columns: import("@angular/core").Signal<number>;
    readonly rows: import("@angular/core").Signal<number>;
    private readonly players;
    private readonly tileElements;
    private readonly cameras;
    private readonly dialog;
    private readonly destroyRef;
    private alarmSubscribers;
    private subscriptions;
    private formats;
    ngOnInit(): void;
    /** The controller script calls this on every value update. */
    onDataUpdated(): void;
    /** Datasources that name an entity. */
    private sources;
    private load;
    /** Active alarms of each entity arrive over the websocket. */
    private watchAlarms;
    streamOf(tile: Tile): CameraStream;
    alarmColor(alarm: ActiveAlarm): string;
    severityText(alarm: ActiveAlarm): string;
    timeText(ts: number): string;
    setState(tile: Tile, state: CameraPlayState): void;
    snapshot(index: number): Promise<void>;
    /** Recorded video of the camera, with Save clip. */
    playback(tile: Tile): void;
    fullscreen(index: number): void;
    private format;
    private cleanup;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraWidgetComponent, "st-camera-widget", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
