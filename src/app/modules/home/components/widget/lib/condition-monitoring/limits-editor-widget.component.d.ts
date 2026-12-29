import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { ZoneLimits } from './zone-limits.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityId } from '@shared/models/id/entity-id';
import { LimitSuggestion, ZonePreset } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export interface LimitsEditorWidgetSettings {
    kind: 'limitsEditor';
    /** Keys to set limits for; empty = the widget's data keys. */
    keys: string;
    /** Default zone preset for the suggestion (empty = statistics only). */
    zonePreset: string;
    /** Days of history the assistant looks at. */
    days: number;
    /** Where the limits are stored; shared attributes also reach the device. */
    scope: 'SHARED_SCOPE' | 'SERVER_SCOPE';
    /** The latest readings against their limits; the limits are edited on request (Sensor page). */
    readings?: boolean;
}
export declare const limitsEditorDefaultSettings: LimitsEditorWidgetSettings;
interface LimitRow {
    key: string;
    label: string;
    operational: number | null;
    warning: number | null;
    critical: number | null;
    suggestion?: LimitSuggestion;
}
/** A reading as the card shows it. */
interface ReadingView {
    text: string;
    unit: string;
    state: 'ok' | 'warning' | 'critical' | 'none';
    /** The limits it is judged by. */
    limits: {
        operational?: number;
        warning?: number;
        critical?: number;
    };
    /** Where they come from when the sensor has none of its own. */
    given: string;
    /** Positions on the bar, %; null without a reading or a limit. */
    bar: {
        at: number;
        warning: number | null;
        critical: number | null;
    } | null;
}
/** Limits editor with the threshold assistant: per key, the stored warning
 *  and critical limits next to limits suggested from the key's own history
 *  and, when a zone preset is picked, capped by that standard. Accept per
 *  key, edit, save. Works for any numeric key. */
export declare class LimitsEditorWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private store;
    private cd;
    ctx: WidgetContext;
    settings: LimitsEditorWidgetSettings;
    entity: EntityId | null;
    rows: LimitRow[];
    /** No reading has a warning or critical limit yet: say what to do. */
    get noLimitsYet(): boolean;
    readonly columns: string[];
    readonly trackKey: (_: number, r: LimitRow) => string;
    zonePresets: ZonePreset[];
    zonePreset: string;
    readonly zoneLimits: import("@angular/core").WritableSignal<ZoneLimits>;
    days: number;
    loadingSuggestions: boolean;
    saving: boolean;
    dirty: boolean;
    /** Also write the limits to the sensor under its own threshold names (devices only). */
    pushToSensor: boolean;
    readonly fields: readonly ["operational", "warning", "critical"];
    readonly editing: import("@angular/core").WritableSignal<boolean>;
    /** Where zones C and D of the machine class begin, mm/s: what a velocity limit should not be above. */
    private readonly classLimits;
    /** Suggestions Accept all did not take. */
    readonly leftOut: import("@angular/core").WritableSignal<number>;
    /** What the monitor judges by where the sensor has no limits of its own, by key. */
    private readonly machineLimits;
    private readonly permissions;
    private readonly host;
    private stopAsking;
    private api;
    private destroy$;
    constructor(widgetComponent: WidgetComponent, store: Store<AppState>, cd: ChangeDetectorRef);
    ngOnInit(): void;
    /** Reads the stored limits into the rows. */
    private loadLimits;
    /** The limits belong to a sensor (a device), so they can be sent to it. */
    get isSensor(): boolean;
    setPushToSensor(on: boolean): void;
    get canWrite(): boolean;
    get anySuggestion(): boolean;
    startEditing(): void;
    /** Leaves the limits as they are stored. */
    stopEditing(): void;
    private dataKey;
    number(v: number | null | undefined, r: LimitRow): string;
    /** "3.98 to 4.18": from the median to the level it stays below 95 % of the time. */
    normal(r: LimitRow): string;
    view(r: LimitRow): ReadingView;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    /** The standard has no limits for the chosen class. */
    get ownLimits(): boolean;
    setZoneLimits(limits: ZoneLimits): void;
    suggest(): void;
    accept(r: LimitRow): void;
    /** The suggestion lies above what the machine class allows: the machine was
     *  not in order in that time, and its limits would hide it. */
    aboveClass(r: LimitRow): boolean;
    /** Takes every suggestion the machine class allows. */
    acceptAll(): void;
    edit(r: LimitRow, field: 'operational' | 'warning' | 'critical', value: string): void;
    invalid(r: LimitRow): boolean;
    get canSave(): boolean;
    save(): void;
    hours(ms: number): number;
    private keys;
    /** At least as fine as the reading is shown: two decimals would turn 0.014 g into 0.01 g, below normal running. */
    private round;
    private parse;
    static ɵfac: i0.ɵɵFactoryDeclaration<LimitsEditorWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LimitsEditorWidgetComponent, "st-limits-editor-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
