import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import { PumpHistory } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** Efficiency of a pump over the last days; the line breaks where it stood. */
export declare class PumpTrendComponent extends CmChartBase {
    readonly history: import("@angular/core").InputSignal<PumpHistory>;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected render(): void;
    private alone;
    static ɵfac: i0.ɵɵFactoryDeclaration<PumpTrendComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PumpTrendComponent, "st-pump-trend", never, { "history": { "alias": "history"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
