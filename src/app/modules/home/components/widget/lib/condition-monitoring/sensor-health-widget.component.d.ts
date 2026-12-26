import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { SensorHealth, SensorHealthState } from './condition-monitoring.models';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import * as i0 from "@angular/core";
export interface SensorHealthWidgetSettings {
    kind: 'sensorHealth';
    refreshSeconds: number;
    /** One quiet summary line; the sensor rows open on "Details" (machine page). */
    compact?: boolean;
    /** Dashboard state with a sensor's readings and limits (opened per sensor). */
    sensorState?: string;
    /** 'page': one sensor's page, with its name as the heading (Sensor page). */
    layout?: 'page';
    /** The page of the machine a sensor sits on (page layout). */
    targetState?: string;
    /** Compact: the details are open at first. */
    showDetails?: boolean;
}
export declare const sensorHealthDefaultSettings: SensorHealthWidgetSettings;
interface SensorRow {
    deviceId: string;
    name: string;
    /** Measurement points this sensor serves. */
    points: string[];
    health: SensorHealth | null;
}
/** Sensor health strip: online and last seen, signal, battery, reboots,
 *  firmware, last capture and the settings check, for one sensor (a device)
 *  or every sensor of a machine (an asset with a machine setup). */
export declare class SensorHealthWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    private store;
    ctx: WidgetContext;
    settings: SensorHealthWidgetSettings;
    rows: SensorRow[];
    loading: boolean;
    error: string;
    /** Sensor a command is being sent to. */
    commandBusy: string | null;
    private readonly dialog;
    private api;
    private destroy$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef, store: Store<AppState>);
    /** Opens the capture settings of one sensor. */
    editSettings(r: SensorRow): void;
    /** The sensor's identity (hardware, network) as label/value rows. */
    deviceInfo(h: SensorHealth): {
        key: string;
        value: string;
    }[];
    /** Sends a command to the sensor (one-way RPC, queued while it is offline). */
    sendCommand(r: SensorRow, command: 'reboot' | 'syncTime'): void;
    ngOnInit(): void;
    /** The machine this sensor sits on, with its area. */
    readonly machine: import("@angular/core").WritableSignal<{
        entityType: string;
        id: string;
        name: string;
        area: string;
    }>;
    /** The machine's first finding, for the page of its sensor. */
    readonly finding: import("@angular/core").WritableSignal<{
        text: string;
        order: string;
        color: string;
    }>;
    private live;
    private readonly permissions;
    get canWrite(): boolean;
    get canCommand(): boolean;
    get hasMachinePage(): boolean;
    openMachine(): void;
    private loadMachine;
    /** The signals a sensor reports: Wi-Fi and Bluetooth, or the one it has. */
    signals(h: SensorHealth): {
        label: string;
        v: SensorHealth['rssi'];
    }[];
    ngOnDestroy(): void;
    onDataUpdated(): void;
    stateColor(s?: SensorHealthState): string;
    /** "5 min ago", "3 h ago", "2 d ago". */
    /** Opens a sensor's own page (its readings and limits). */
    openSensor(r: SensorRow): void;
    /** Compact mode: the sensor rows shown. */
    /** Details shown at once, by the widget's settings or the button. */
    detailsOpen: boolean;
    /** "Sensors OK", or how many need a look, for the summary line. */
    get summaryState(): SensorHealthState;
    /** The summary line's facts: sensors sending, last data, weakest signal, notes. */
    get summaryFacts(): string[];
    /** Issues (problems with the data) and notes (housekeeping) of every sensor. */
    get summaryIssues(): string[];
    get summaryNotes(): string[];
    /** The sensor's name, else where it measures ("Motor DE"). */
    rowLabel(r: SensorRow): string;
    ago(ts?: number | null): string;
    firmware(h: SensorHealth): string;
    /** A device shows itself; a machine shows the sensors of its measurement points. */
    private sensors;
    /** A reading the sensor names in its own words (x_rms_vel, temp_c, SPL_dB) as people say it. */
    verdictKey(key: string): string;
    /** The readings the sensor itself rates above normal, as one line. */
    verdictAlerts(h: SensorHealth): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SensorHealthWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SensorHealthWidgetComponent, "st-sensor-health-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
