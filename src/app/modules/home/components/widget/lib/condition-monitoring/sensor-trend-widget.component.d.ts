import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import * as i0 from "@angular/core";
export interface SensorTrendWidgetSettings {
    kind: 'sensorTrend';
    /** Period shown at first, days. */
    days: number;
}
export declare const sensorTrendDefaultSettings: SensorTrendWidgetSettings;
interface TrendMeasure {
    id: string;
    label: string;
    unit: string;
    decimals: number;
    /** Direction and key of each line. */
    lines: {
        name: string;
        key: string;
    }[];
}
/** Trend of one sensor's readings: velocity, acceleration, temperature or
 *  sound, a line per direction with its latest value, and the critical limit. */
export declare class SensorTrendWidgetComponent extends CmChartBase implements OnInit, OnDestroy {
    settings: SensorTrendWidgetSettings;
    readonly measure: import("@angular/core").WritableSignal<string>;
    readonly days: import("@angular/core").WritableSignal<number>;
    periods: number[];
    /** Readings the sensor has sent; empty until known. */
    private readonly keys;
    readonly measures: import("@angular/core").Signal<TrendMeasure[]>;
    rows: {
        ts: number;
        value: number;
    }[][];
    loaded: boolean;
    error: string;
    private entity;
    private api;
    private live;
    private limits;
    private machineLimits;
    private readonly reload$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    get hasData(): boolean;
    private get current();
    ngOnInit(): void;
    ngOnDestroy(): void;
    setMeasure(id: string): void;
    setDays(d: number): void;
    /** The sensor's own limits, else what its machine is judged by. */
    private loadLimits;
    /** One line for the limit: the lowest of the directions. */
    private get critical();
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SensorTrendWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SensorTrendWidgetComponent, "st-sensor-trend-widget", never, {}, {}, never, never, false, never>;
}
export {};
