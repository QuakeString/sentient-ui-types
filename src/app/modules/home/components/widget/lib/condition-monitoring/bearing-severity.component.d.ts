import { EntityId } from '@shared/models/id/entity-id';
import { BearingReading, BearingSeverities, BearingSeverity, MachineDiagnosis } from './condition-monitoring.models';
import * as i0 from "@angular/core";
type State = BearingSeverity | 'not-used' | 'no-recording';
interface Row {
    place: string;
    state: State;
    reading?: BearingReading;
    advice: string;
}
/** The bearings of a machine on the severity chart of ISO 13373-3: peak against
 *  RMS acceleration. For information: the score and the alarms do not go by it.
 *  Where it judges no bearing, the card is one row that says why. */
export declare class BearingSeverityComponent {
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly diagnosis: import("@angular/core").InputSignal<MachineDiagnosis>;
    /** Name of the place of each measurement point, by its index. */
    readonly places: import("@angular/core").InputSignal<string[]>;
    /** The card has its title from the dashboard. */
    readonly titled: import("@angular/core").InputSignal<boolean>;
    readonly size: {
        left: number;
        right: number;
        top: number;
        bottom: number;
        width: number;
        height: number;
    };
    readonly gridX: {
        v: number;
        at: number;
        end: boolean;
    }[];
    readonly gridY: {
        v: number;
        at: number;
        text: number;
    }[];
    readonly areas: {
        state: BearingSeverity;
        d: string;
        label: number;
        color: string;
    }[];
    readonly open: import("@angular/core").WritableSignal<boolean>;
    readonly data: import("@angular/core").WritableSignal<BearingSeverities>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    private readonly translate;
    readonly rows: import("@angular/core").Signal<Row[]>;
    /** The row that speaks for the machine. */
    readonly worst: import("@angular/core").Signal<Row>;
    readonly state: import("@angular/core").Signal<State>;
    /** There is a bearing on the chart. */
    readonly charted: import("@angular/core").Signal<boolean>;
    readonly summary: import("@angular/core").Signal<string>;
    readonly dots: import("@angular/core").Signal<{
        row: Row;
        at: [number, number];
        line: string;
        trail: number[][];
        color: string;
        text: {
            x: number;
            y: number;
            anchor: string;
        };
    }[]>;
    readonly chartLabel: import("@angular/core").Signal<string>;
    /** The narrowest band measured, kHz, when it ends below that of the chart. */
    readonly band: import("@angular/core").Signal<string>;
    readonly newest: import("@angular/core").Signal<number>;
    constructor();
    color(s: State): string;
    number(v: number): string;
    /** What the place in the chart means, with what else was found there. */
    private advice;
    private t;
    static ɵfac: i0.ɵɵFactoryDeclaration<BearingSeverityComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BearingSeverityComponent, "st-bearing-severity", never, { "entity": { "alias": "entity"; "required": true; "isSignal": true; }; "diagnosis": { "alias": "diagnosis"; "required": true; "isSignal": true; }; "places": { "alias": "places"; "required": false; "isSignal": true; }; "titled": { "alias": "titled"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
