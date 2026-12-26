import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityId } from '@shared/models/id/entity-id';
import { CmChartBase } from './cm-chart-base';
import { PumpHistory, PumpPerformance } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export interface PumpPerformanceWidgetSettings {
    kind: 'pump';
    /** Refresh period, seconds (0 = only on load). */
    refreshSeconds: number;
    /** Show the datasheet curve chart (off = figures only). */
    showCurve: boolean;
}
export declare const pumpPerformanceDefaultSettings: PumpPerformanceWidgetSettings;
/** One of the figures at the top. */
interface PumpFigure {
    label: string;
    value: string;
    /** Second line, and whether a finding stands behind it. */
    note?: string;
    css?: string;
}
/** A line of the readings table. */
interface PumpRow {
    label: string;
    now: string;
    datasheet: string;
    difference: string;
    css?: string;
}
/** Pump energy and efficiency: where the pump runs on its datasheet curve
 *  (operating point against the head and efficiency curves and the best
 *  efficiency point), wire-to-water efficiency against what the datasheet
 *  expects, energy per cubic metre and what the lost efficiency costs. The
 *  limits and the risk of a figure come from the server's findings. */
export declare class PumpPerformanceWidgetComponent extends CmChartBase implements OnInit, OnDestroy {
    readonly periods: number[];
    /** Datasheet head and efficiency. */
    get colors(): string[];
    settings: PumpPerformanceWidgetSettings;
    readonly pump: import("@angular/core").WritableSignal<PumpPerformance>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly message: import("@angular/core").WritableSignal<string>;
    readonly days: import("@angular/core").WritableSignal<number>;
    readonly history: import("@angular/core").WritableSignal<PumpHistory>;
    readonly historyFailed: import("@angular/core").WritableSignal<boolean>;
    /** Running, with everything the energy figures need. */
    readonly running: import("@angular/core").Signal<boolean>;
    readonly noHead: import("@angular/core").Signal<boolean>;
    readonly hasCurve: import("@angular/core").Signal<boolean>;
    readonly findings: import("@angular/core").Signal<import("./condition-monitoring.models").Finding[]>;
    readonly hasTrend: import("@angular/core").Signal<boolean>;
    readonly figures: import("@angular/core").Signal<PumpFigure[]>;
    readonly rows: import("@angular/core").Signal<PumpRow[]>;
    entity: EntityId | null;
    private live;
    private readonly history$;
    private readonly numbers;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnDestroy(): void;
    setDays(days: number): void;
    stateColor(): string;
    /** The finding behind a figure, as its text colour. */
    private css;
    private makeFigures;
    private makeRows;
    private n;
    private t;
    /** The chart is in the page also while it is hidden: it is made once. */
    get chartHidden(): boolean;
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PumpPerformanceWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PumpPerformanceWidgetComponent, "st-pump-performance-widget", never, {}, {}, never, never, false, never>;
}
export {};
