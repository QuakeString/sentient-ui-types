import { WorkOrder } from './condition-monitoring.models';
import { RemovedBearing } from './removed-bearing';
import { RootCauseInput } from './work-order.models';
import * as i0 from "@angular/core";
/** Root cause analysis of an order: the problem, a chain of whys, the root
 *  cause and what prevents it from coming back. */
export declare class WorkOrderRootCauseComponent {
    readonly order: import("@angular/core").InputSignal<WorkOrder>;
    readonly saved: import("@angular/core").OutputEmitterRef<WorkOrder>;
    /** A new order for the preventive action. */
    readonly follow: import("@angular/core").OutputEmitterRef<{
        title: string;
        description: string;
    }>;
    readonly causeTypes: string[];
    readonly bearingParts: string[];
    readonly damageTypes: string[];
    /** The order is about a bearing defect, or a bearing was replaced on it. */
    readonly aboutBearing: import("@angular/core").Signal<boolean>;
    readonly maxWhys = 10;
    /** The analysis on screen; null before it is started. */
    readonly value: import("@angular/core").WritableSignal<RootCauseInput>;
    readonly changed: import("@angular/core").WritableSignal<boolean>;
    /** Someone saved another version while this one was being changed. */
    readonly outdated: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    /** Orders this machine had for the same problem, this one included. */
    readonly repeats: import("@angular/core").WritableSignal<number>;
    readonly done: import("@angular/core").Signal<boolean>;
    private readonly api;
    private readonly store;
    private readonly translate;
    private readonly destroyRef;
    constructor();
    start(): void;
    set(part: Partial<RootCauseInput>): void;
    causesOf(damage?: string): string[];
    setBearing(part: Partial<RemovedBearing>): void;
    /** Another type of damage: its causes to choose from, and what prevents it. */
    setDamage(damage: string): void;
    toggleCause(code: string): void;
    /** The field is empty or still holds a text of ours: what people wrote stays. */
    private ours;
    private causeText;
    private text;
    setWhy(i: number, text: string): void;
    addWhy(): void;
    removeWhy(i: number): void;
    /** Drops the changes and shows what is stored. */
    discard(): void;
    save(completed: boolean): void;
    raise(): void;
    private input;
    private change;
    private say;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderRootCauseComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderRootCauseComponent, "st-wo-root-cause", never, { "order": { "alias": "order"; "required": true; "isSignal": true; }; }, { "saved": "saved"; "follow": "follow"; }, never, never, false, never>;
}
