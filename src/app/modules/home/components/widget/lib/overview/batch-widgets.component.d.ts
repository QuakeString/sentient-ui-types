import { AfterViewInit, OnDestroy } from '@angular/core';
import { DrawnWidgetBase, PlantWidgetBase } from './plant-widgets.component';
import { OverviewRule } from './overview.models';
import * as i0 from "@angular/core";
export interface PhaseBarSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    phaseKey: string;
    /** Minutes since the batch started. */
    minuteKey: string;
    phases: {
        value: string;
        label: string;
        minutes: number;
    }[];
    note: OverviewRule[];
    batchKey: string;
    targetState: string;
}
/** The phases of the running batch side by side, each as long as it normally takes. */
export declare class PhaseBarWidgetComponent extends PlantWidgetBase<PhaseBarSettings> {
    protected defaults(): PhaseBarSettings;
    readonly phases: import("@angular/core").Signal<{
        now: boolean;
        done: number;
        small: boolean;
        value: string;
        label: string;
        minutes: number;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PhaseBarWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PhaseBarWidgetComponent, "st-phase-bar-widget", never, {}, {}, never, never, false, never>;
}
export interface BatchCurveSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    key: string;
    units: string;
    decimals: number;
    /** Minutes since the batch started. */
    minuteKey: string;
    minutes: number;
    /** Unit of the horizontal axis. */
    axisUnits: string;
    max: number;
    /** A latest value with a list of numbers: drawn instead of the history, evenly over the axis (a load duration curve). */
    curveKey: string;
    /** The standard curve: value at a minute. With a key, the present value of that key while it has one. */
    standard: {
        minute: number;
        value: number;
        key?: string;
    }[];
    label: string;
    standardLabel: string;
    color: string;
    note: OverviewRule[];
    batchKey: string;
    targetState: string;
}
/** One value over the minutes of the running batch, with the curve it should follow. */
export declare class BatchCurveWidgetComponent extends DrawnWidgetBase<BatchCurveSettings> implements AfterViewInit, OnDestroy {
    protected defaults(): BatchCurveSettings;
    readonly chart: import("@angular/core").Signal<{
        w: number;
        h: number;
        left: number;
        rows: {
            y: number;
            text: string;
        }[];
        ticks: {
            x: number;
            text: string;
            anchor: string;
        }[];
        line: string;
        area: string;
        standard: string;
    }>;
    static ɵfac: i0.ɵɵFactoryDeclaration<BatchCurveWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BatchCurveWidgetComponent, "st-batch-curve-widget", never, {}, {}, never, never, false, never>;
}
export interface BatchScheduleSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    /** Areas from the first to the last, each with the key that carries the number of the batch it works on. */
    rows: {
        of: string;
        label: string;
        key: string;
        after: number;
        minutes: number;
    }[];
    /** Minutes from one batch to the next. */
    cadence: number;
    hoursBack: number;
    hoursAhead: number;
    note: OverviewRule[];
    batchKey: string;
    targetState: string;
}
/** Which batch was where: what happened from the data, what comes from the plan times. */
export declare class BatchScheduleWidgetComponent extends DrawnWidgetBase<BatchScheduleSettings> implements AfterViewInit, OnDestroy {
    protected defaults(): BatchScheduleSettings;
    /** Runs of the same number; 0 or nothing is idle. */
    private actual;
    readonly chart: import("@angular/core").Signal<{
        w: number;
        h: number;
        rows: {
            label: string;
            y: number;
            bars: {
                left: number;
                width: number;
                planned: boolean;
                color: string;
                text: string;
                title: string;
            }[];
        }[];
        hours: {
            x: number;
            text: string;
        }[];
        bar: number;
        now: number;
        clock: string;
    }>;
    private sourceWith;
    static ɵfac: i0.ɵɵFactoryDeclaration<BatchScheduleWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BatchScheduleWidgetComponent, "st-batch-schedule-widget", never, {}, {}, never, never, false, never>;
}
