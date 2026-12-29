import { EntityId } from '@shared/models/id/entity-id';
import { AnomalyKind, AnomalyState, MachineAnomalies, MachineDiagnosis } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** How a machine differs from its own learned normal behaviour: the score of
 *  the last 30 days, the readings that differ, and what is checked. For
 *  information: the health score and the alarms do not go by it. */
export declare class AnomalyDetectionComponent {
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly diagnosis: import("@angular/core").InputSignal<MachineDiagnosis>;
    /** The card has its title from the dashboard. */
    readonly titled: import("@angular/core").InputSignal<boolean>;
    readonly plot: {
        width: number;
        height: number;
        left: number;
        right: number;
        top: number;
        bottom: number;
    };
    readonly gridY: {
        v: number;
        at: number;
    }[];
    readonly limitColor: string;
    readonly data: import("@angular/core").WritableSignal<MachineAnomalies>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    readonly learning: import("@angular/core").WritableSignal<boolean>;
    /** Opened or closed by the user; else it is open while there is something to see. */
    private readonly chosen;
    readonly open: import("@angular/core").Signal<boolean>;
    readonly checksOpen: import("@angular/core").WritableSignal<boolean>;
    readonly state: import("@angular/core").Signal<AnomalyState>;
    readonly canLearn: import("@angular/core").Signal<boolean>;
    readonly summary: import("@angular/core").Signal<string>;
    /** Of the days and of the recordings, the part that is further behind, %. */
    readonly progress: import("@angular/core").Signal<number>;
    readonly chart: import("@angular/core").Signal<{
        line: string;
        at: {
            x: number;
            y: number;
        };
        over: boolean;
        value: number;
        text: {
            x: number;
            y: number;
            anchor: string;
        };
        days: {
            x: number;
            anchor: string;
            text: string;
        }[];
        label: string;
    }>;
    readonly rows: import("@angular/core").Signal<{
        name: string;
        where: string;
        why: string;
        expected: string;
        measured: string;
        difference: string;
    }[]>;
    readonly more: import("@angular/core").Signal<number>;
    /** What is of the machine as a whole: its kind, and its use. */
    private readonly others;
    private readonly lines;
    private readonly readings;
    readonly sensors: import("@angular/core").Signal<string[]>;
    readonly checks: import("@angular/core").Signal<{
        name: string;
        text: string;
        kind: AnomalyKind;
        state: "normal" | "anomaly" | "not-checked";
        reason?: string;
    }[]>;
    readonly anomalies: import("@angular/core").Signal<number>;
    readonly learned: import("@angular/core").Signal<string>;
    private readonly translate;
    private readonly permissions;
    private readonly dialogs;
    private readonly destroyRef;
    private readonly dates;
    private readonly api;
    constructor();
    toggle(): void;
    learnAgain(): void;
    color(state: string): string;
    /** Without a speed or a load to go by it is an unusual value. */
    private kind;
    private y;
    private value;
    private difference;
    private range;
    private number;
    private date;
    private t;
    static ɵfac: i0.ɵɵFactoryDeclaration<AnomalyDetectionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AnomalyDetectionComponent, "st-anomaly-detection", never, { "entity": { "alias": "entity"; "required": true; "isSignal": true; }; "diagnosis": { "alias": "diagnosis"; "required": true; "isSignal": true; }; "titled": { "alias": "titled"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
