import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { MachineCheck } from './inspection.models';
import { CmChartBase } from './cm-chart-base';
import { AcceptedLevel, MeasurementPoint, SuddenChange } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export interface MachineTrendWidgetSettings {
    kind: 'machineTrend';
    /** Period shown at first, days. */
    days: number;
    /** Refresh period, seconds (0 = when the machine's health arrives). */
    refreshSeconds: number;
}
export declare const machineTrendDefaultSettings: MachineTrendWidgetSettings;
type Measure = 'vibration' | 'displacement' | 'health' | 'temperature';
/** The period in figures. */
interface TrendFigures {
    min: number;
    max: number;
    avg: number;
    /** From the start to the end of the fitted line, %; null when the start is 0. */
    change: number | null;
}
/** Mean of the readings of the last `span` ms at each of them. It starts where
 *  the readings reach back a whole window (a tenth of it may be missing). */
export declare const movingAverage: (rows: {
    ts: number;
    value: number;
}[], span: number) => [number, number][];
/** Change from the start to the end of the line fitted to the readings, %. */
export declare const fittedChange: (rows: {
    ts: number;
    value: number;
}[]) => number | null;
/** Trend of a machine: its vibration level with the critical limit and the
 *  forecast to it, its health score or its temperature. */
export declare class MachineTrendWidgetComponent extends CmChartBase implements OnInit, OnDestroy {
    settings: MachineTrendWidgetSettings;
    measure: Measure;
    days: number;
    periods: number[];
    rows: {
        ts: number;
        value: number;
    }[];
    latest: number | null;
    loaded: boolean;
    error: string;
    /** Measurement points of the machine; -1 = the machine itself. */
    readonly points: import("@angular/core").WritableSignal<MeasurementPoint[]>;
    /** -2 and below: a reading of the inspection rounds. */
    readonly pointIndex: import("@angular/core").WritableSignal<number>;
    /** Readings people take on inspection rounds. */
    readonly inspected: import("@angular/core").WritableSignal<MachineCheck[]>;
    private inspectionLive;
    private inspectionTexts;
    readonly reading: import("@angular/core").WritableSignal<string>;
    private readonly keys;
    /** The displacement is judged on some point: it has a trend of its own. */
    readonly hasDisplacement: import("@angular/core").WritableSignal<boolean>;
    readonly figures: import("@angular/core").WritableSignal<TrendFigures>;
    readonly windows: number[];
    /** Chosen window of the moving average, hours; -1 = `ownHours`. */
    readonly window: import("@angular/core").WritableSignal<number>;
    readonly ownHours: import("@angular/core").WritableSignal<number>;
    /** Hours averaged over; 0 = no moving average. */
    readonly hours: import("@angular/core").Signal<number>;
    /** Nothing is drawn: the readings do not reach back a whole window. */
    readonly tooShort: import("@angular/core").WritableSignal<boolean>;
    private average;
    private readonly diagnosis;
    private readonly chosen;
    readonly canAccept: import("@angular/core").WritableSignal<boolean>;
    readonly accepting: import("@angular/core").WritableSignal<boolean>;
    readonly acceptFailed: import("@angular/core").WritableSignal<string>;
    private readonly permissions;
    /** The sudden change of what is on screen: the machine's largest, or the point's. */
    readonly change: import("@angular/core").Signal<SuddenChange>;
    /** The level that was accepted last, while its change is in the period. */
    readonly accepted: import("@angular/core").Signal<AcceptedLevel>;
    /** The readings the point's sensor has sent. */
    readonly readings: import("@angular/core").Signal<{
        id: string;
        suffix: string;
        label: string;
        unit: string;
        decimals: number;
    }[]>;
    private rul;
    /** Latest level of each point, while its remaining life has no reading yet. */
    private levels;
    private api;
    private entity;
    private live;
    private readonly reload$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnDestroy(): void;
    /** A machine without sensors has no level of its own: its first inspection reading. */
    private withoutSensors;
    private keyOf;
    /** What is on screen. */
    private get source();
    /** The inspection reading on screen. */
    private get check();
    /** A velocity: it has a critical limit. */
    private get limited();
    selectPoint(i: number): void;
    acceptLevel(reason: string): void;
    setReading(id: string): void;
    /** The chart has too many steps for so short a window. */
    tooFine(hours: number): boolean;
    setWindow(hours: number): void;
    setOwnHours(text: string): void;
    figure(v: number): string;
    setMeasure(m: Measure): void;
    private restart;
    setDays(d: number): void;
    get latestText(): string;
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineTrendWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineTrendWidgetComponent, "st-machine-trend-widget", never, {}, {}, never, never, false, never>;
}
export {};
