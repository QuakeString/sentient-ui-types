import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import { ElectricalHistory, ElectricalStatus } from './condition-monitoring.models';
import { ElectricalTexts } from './electrical.models';
import * as i0 from "@angular/core";
export type ElectricalQuantity = 'current' | 'voltage' | 'power' | 'powerFactor';
/** Current, voltage, power or power factor of a motor over the last days. */
export declare class ElectricalTrendComponent extends CmChartBase {
    readonly history: import("@angular/core").InputSignal<ElectricalHistory>;
    readonly quantity: import("@angular/core").InputSignal<ElectricalQuantity>;
    readonly status: import("@angular/core").InputSignal<ElectricalStatus>;
    private readonly locale;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalTrendComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ElectricalTrendComponent, "st-electrical-trend", never, { "history": { "alias": "history"; "required": true; "isSignal": true; }; "quantity": { "alias": "quantity"; "required": true; "isSignal": true; }; "status": { "alias": "status"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
/** The lines of a quantity that have values, with their names and colours. */
export declare const electricalLines: (h: ElectricalHistory, q: ElectricalQuantity, e: ElectricalStatus, text: ElectricalTexts, dark: boolean) => {
    name: string;
    color: string;
    data: (number | null)[];
}[];
export declare const voltageNames: (e: Pick<ElectricalStatus, "voltageBetween">) => string[];
/** Vibration of the motor over its load: the last 30 days, the usual range and now. */
export declare class LoadVibrationComponent extends CmChartBase {
    readonly history: import("@angular/core").InputSignal<ElectricalHistory>;
    readonly status: import("@angular/core").InputSignal<ElectricalStatus>;
    private readonly locale;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadVibrationComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LoadVibrationComponent, "st-load-vibration", never, { "history": { "alias": "history"; "required": true; "isSignal": true; }; "status": { "alias": "status"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
