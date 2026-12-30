import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { FleetMachine } from './condition-monitoring.models';
import { FleetWidgetBase } from './fleet-widgets.component';
import { MarkMatch, MarkSource } from './repeating-marks';
import * as i0 from "@angular/core";
/** Finds the roll, wire or felt behind a mark that repeats in the web: the
 *  distance between two marks against the way round of every roll. */
export declare class RepeatingMarksWidgetComponent extends FleetWidgetBase {
    readonly distance: import("@angular/core").WritableSignal<number>;
    readonly tolerance: import("@angular/core").WritableSignal<number>;
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    readonly sources: import("@angular/core").WritableSignal<MarkSource[]>;
    readonly night: import("@angular/core").WritableSignal<boolean>;
    readonly matches: import("@angular/core").Signal<MarkMatch[]>;
    readonly fits: import("@angular/core").Signal<MarkMatch[]>;
    /** The strip: the sources that fit, then the nearest others to compare. */
    readonly lines: import("@angular/core").Signal<{
        m: MarkMatch;
        fits: boolean;
        ticks: number[];
    }[]>;
    readonly marks: import("@angular/core").Signal<number[]>;
    readonly rows: import("@angular/core").Signal<(MarkSource & Partial<MarkMatch>)[]>;
    readonly shown: import("@angular/core").Signal<(MarkSource & Partial<MarkMatch>)[]>;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected onFleet(): void;
    protected render(): void;
    setDistance(text: string): void;
    setTolerance(text: string): void;
    inTolerance(m: Partial<MarkMatch>): boolean;
    color(m: FleetMachine): string;
    /** What the monitoring says about the roll: its first finding, else its state. */
    condition(m: FleetMachine): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<RepeatingMarksWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RepeatingMarksWidgetComponent, "st-repeating-marks-widget", never, {}, {}, never, never, false, never>;
}
