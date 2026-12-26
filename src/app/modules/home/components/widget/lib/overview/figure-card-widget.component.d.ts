import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewRule } from './overview.models';
import * as i0 from "@angular/core";
export interface FigureCardSettings {
    /** The figure, e.g. "${flow_m3h:0}". Empty: the first key. */
    value: string;
    valueUnits: string;
    /** Small line under the figure. */
    text: string;
    /** Replaces the small line when a rule matches. */
    textRules: OverviewRule[];
    showTrend: boolean;
    targetState: string;
}
/** One number with its unit, a line of context and the trend of its first
 *  key over the time window. */
export declare class FigureCardWidgetComponent extends OverviewWidgetBase<FigureCardSettings> {
    readonly viewBox = "0 0 300 40";
    protected defaults(): FigureCardSettings;
    readonly view: import("@angular/core").Signal<{
        entity: import("./overview.models").OverviewEntity;
        value: string;
        units: string;
        text: string;
        tone: string;
        color: string;
        trend: {
            line: string;
            area: string;
        };
    }>;
    get canOpen(): boolean;
    open(): void;
    private trend;
    static ɵfac: i0.ɵɵFactoryDeclaration<FigureCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FigureCardWidgetComponent, "st-figure-card-widget", never, {}, {}, never, never, false, never>;
}
