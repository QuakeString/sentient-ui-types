import { EntityId } from '@shared/models/id/entity-id';
import { WidgetContext } from '@home/models/widget-component.models';
import { FleetFinding, KeyRul, MachineDiagnosis } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** Unit and digits of each kind of reading. */
export declare const MEASURE_UNITS: {
    [measure: string]: [string, number];
};
export interface LifeRow {
    place: string;
    /** Kind of reading, or `damage` for a damaged bearing. */
    measure: string;
    rul: KeyRul;
}
type State = 'range' | 'far' | 'reached' | 'rising' | 'stable' | 'none';
/** Certain enough for a date. */
export declare const dated: (r: LifeRow) => boolean;
/** When the readings of a machine reach their critical limit: a range with a
 *  probability. Without a date the card is one row that says why. All readings
 *  with their trend are the content of the element. */
export declare class RemainingLifeComponent {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly diagnosis: import("@angular/core").InputSignal<MachineDiagnosis>;
    /** null while they are loading. */
    readonly rows: import("@angular/core").InputSignal<LifeRow[]>;
    readonly days: import("@angular/core").InputSignal<number>;
    /** Number of readings in the full table. */
    readonly readings: import("@angular/core").InputSignal<number>;
    /** Dashboard page with the work orders. */
    readonly workState: import("@angular/core").InputSignal<string>;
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
    readonly limitColor: string;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    readonly allOpen: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    private readonly picked;
    private readonly machine;
    private readonly translate;
    private readonly dates;
    private readonly dialog;
    private readonly store;
    private readonly destroyRef;
    private readonly api;
    /** Readings past the limit or on the way to it, the soonest first. */
    readonly dated: import("@angular/core").Signal<{
        row: LifeRow;
        id: string;
        what: string;
        likely: string;
        range: string;
        confidence: string;
    }[]>;
    /** The row that speaks for the machine. */
    readonly first: import("@angular/core").Signal<LifeRow>;
    /** The row on the chart. */
    readonly shown: import("@angular/core").Signal<LifeRow>;
    readonly shownId: import("@angular/core").Signal<string>;
    readonly state: import("@angular/core").Signal<State>;
    readonly color: import("@angular/core").Signal<string>;
    readonly shownColor: import("@angular/core").Signal<string>;
    readonly chip: import("@angular/core").Signal<string>;
    readonly summary: import("@angular/core").Signal<any>;
    readonly chances: import("@angular/core").Signal<{
        days: number;
        percent: number;
        text: string;
    }[]>;
    readonly chartTitle: import("@angular/core").Signal<string>;
    readonly chart: import("@angular/core").Signal<{
        grid: {
            at: number;
            text: string;
        }[];
        range: string;
        likely: string;
        trail: string;
        now: number;
        limit: number;
        bar: number[];
        at: number;
        labels: {
            x: number;
            text: string;
            anchor: string;
        }[];
        limitText: string;
        label: string;
    }>;
    /** The open finding at the place on the chart: its order is the one to raise. */
    readonly finding: import("@angular/core").Signal<FleetFinding>;
    readonly order: import("@angular/core").Signal<{
        id: string;
        code: string;
        status: import("./condition-monitoring.models").WorkOrderStatus;
        team?: string;
    }>;
    constructor();
    pick(id: string): void;
    openOrder(id: string): void;
    createOrder(): void;
    private machineName;
    private colorOf;
    private likely;
    private range;
    private day;
    private inDays;
    private level;
    private what;
    private measureName;
    private t;
    static ɵfac: i0.ɵɵFactoryDeclaration<RemainingLifeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RemainingLifeComponent, "st-remaining-life", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "entity": { "alias": "entity"; "required": true; "isSignal": true; }; "diagnosis": { "alias": "diagnosis"; "required": true; "isSignal": true; }; "rows": { "alias": "rows"; "required": false; "isSignal": true; }; "days": { "alias": "days"; "required": false; "isSignal": true; }; "readings": { "alias": "readings"; "required": false; "isSignal": true; }; "workState": { "alias": "workState"; "required": false; "isSignal": true; }; "titled": { "alias": "titled"; "required": false; "isSignal": true; }; }, {}, never, ["*"], false, never>;
}
export {};
