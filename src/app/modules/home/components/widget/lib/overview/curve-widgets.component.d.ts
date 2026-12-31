import { AfterViewInit, OnDestroy } from '@angular/core';
import { DrawnWidgetBase } from './plant-widgets.component';
import { OverviewRule } from './overview.models';
import * as i0 from "@angular/core";
export interface StepSequenceSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    /** Number of the step in progress, from 1; 0 while none runs, one more than there are steps when all are done. */
    stepKey: string;
    /** Seconds since the step in progress began. */
    elapsedKey: string;
    /** Each step with its standard time in seconds and the key that carries the time it took. */
    steps: {
        label: string;
        standard: number;
        key: string;
    }[];
    /** Unit of the times on the card; the values stay in seconds. */
    timeUnit: 's' | 'min';
    label: string;
    standardLabel: string;
    note: OverviewRule[];
    batchKey: string;
    targetState: string;
}
/** The steps of a start or stop one below the other: when each one ran, and its standard time. */
export declare class StepSequenceWidgetComponent extends DrawnWidgetBase<StepSequenceSettings> implements AfterViewInit, OnDestroy {
    protected defaults(): StepSequenceSettings;
    readonly chart: import("@angular/core").Signal<{
        w: number;
        h: number;
        bar: number;
        unit: string;
        marks: {
            x: number;
            text: string;
        }[];
        rows: {
            y: number;
            name: string;
            from: number;
            width: number;
            standardFrom: number;
            standardWidth: number;
            late: boolean;
            time: string;
            text: string;
            label: string;
            now: boolean;
            done: boolean;
            length: number;
            took: number;
            standard: number;
            actual: number;
        }[];
        current: number;
    }>;
    static ɵfac: i0.ɵɵFactoryDeclaration<StepSequenceWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<StepSequenceWidgetComponent, "st-step-sequence-widget", never, {}, {}, never, never, false, never>;
}
export interface ValueCurve {
    label: string;
    color: string;
    dashed: boolean;
    /** Fills the area inside the curve: the permitted range of a generator. */
    filled: boolean;
    /** Shows the points alone, without a line between them: measured pairs beside a curve. */
    dots?: boolean;
    points: {
        x: number;
        y: number;
    }[];
    /** Key with a list of points as JSON, [[x, y], …]; used instead of `points` while it has one. */
    key: string;
    of: string;
}
export interface ValueCurvesSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    xLabel: string;
    xMin: number;
    xMax: number;
    xDecimals: number;
    yMin: number;
    yMax: number;
    yDecimals: number;
    curves: ValueCurve[];
    /** Points at the present values of two keys. */
    points: {
        of: string;
        label: string;
        xKey: string;
        yKey: string;
        color: string;
    }[];
    texts: {
        x: number;
        y: number;
        text: string;
    }[];
    note: OverviewRule[];
    batchKey: string;
    targetState: string;
}
/** Characteristic curves (efficiency, water per MWh, capability) and where the machines work on them now. */
export declare class ValueCurvesWidgetComponent extends DrawnWidgetBase<ValueCurvesSettings> implements AfterViewInit, OnDestroy {
    protected defaults(): ValueCurvesSettings;
    readonly legend: import("@angular/core").Signal<{
        label: string;
        color: string;
        dashed: boolean;
        dots: boolean;
    }[]>;
    private color;
    readonly chart: import("@angular/core").Signal<{
        w: number;
        h: number;
        left: number;
        rows: {
            y: number;
            text: string;
        }[];
        columns: {
            x: number;
            text: string;
            anchor: string;
        }[];
        bottom: number;
        middle: number;
        curves: {
            color: string;
            dashed: boolean;
            filled: boolean;
            dots: {
                x: number;
                y: number;
            }[];
            path: string;
        }[];
        texts: {
            x: number;
            y: number;
            text: string;
        }[];
        points: {
            textX: number;
            textY: number;
            anchor: string;
            x: number;
            y: number;
            color: string;
            label: string;
        }[];
    }>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ValueCurvesWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ValueCurvesWidgetComponent, "st-value-curves-widget", never, {}, {}, never, never, false, never>;
}
