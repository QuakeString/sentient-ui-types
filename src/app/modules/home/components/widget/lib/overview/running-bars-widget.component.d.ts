import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewEntity, OverviewRule } from './overview.models';
import * as i0 from "@angular/core";
export interface RunningBarsSettings {
    /** The machine runs while its key is at least this. */
    onAbove: number;
    /** Text right of each bar; empty: the hours added up from the bar. */
    valueText: string;
    /** Line under the bars, over all machines: "Starts: ${list:starts}". */
    note: string;
    color: string;
    /** For a key that carries a word: the colour of each one. Empty: on and off. */
    states: {
        value: string;
        label: string;
        color: string;
    }[];
    /** Image link of a drawing before the name; `${key}` is filled in. */
    symbol: string;
    subtitle: string;
    /** Small line under the text right of the bar. */
    valueNote: string;
    status: OverviewRule[];
    targetState: string;
}
/** When each machine ran: one bar per device over the time window. */
export declare class RunningBarsWidgetComponent extends OverviewWidgetBase<RunningBarsSettings> {
    private readonly window;
    protected defaults(): RunningBarsSettings;
    onDataUpdated(): void;
    readonly rows: import("@angular/core").Signal<{
        entity: OverviewEntity;
        text: string;
        symbol: any;
        subtitle: string;
        note: string;
        status: import("./overview.models").OverviewText;
        bars: {
            color: string;
            left: number;
            width: number;
        }[];
    }[]>;
    readonly ticks: import("@angular/core").Signal<string[]>;
    readonly note: import("@angular/core").Signal<string>;
    get canOpen(): boolean;
    open(entity: OverviewEntity): void;
    readonly legend: import("@angular/core").Signal<{
        value: string;
        label: string;
        color: string;
    }[]>;
    /** Each state holds until the next one arrives. */
    private stretches;
    /** Stretches with the value on. An averaged point stands for its whole
     *  interval; a raw one holds until the next. */
    private runs;
    static ɵfac: i0.ɵɵFactoryDeclaration<RunningBarsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RunningBarsWidgetComponent, "st-running-bars-widget", never, {}, {}, never, never, false, never>;
}
