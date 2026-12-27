import { OnDestroy, OnInit } from '@angular/core';
import { EntityId } from '@shared/models/id/entity-id';
import { WidgetContext } from '@home/models/widget-component.models';
import { Finding } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export declare const RISK_LEVEL: {
    [r: string]: number;
};
/** Findings of one part of a machine (pump, motor), each with its
 *  recommendation and its work order, or the button that raises one. */
export declare class MachineFindingsComponent implements OnInit, OnDestroy {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly findings: import("@angular/core").InputSignal<Finding[]>;
    /** Why a finding is not judged now ("motor stopped"). */
    readonly notJudged: import("@angular/core").InputSignal<string>;
    /** Findings of the machine as alarms, with their work orders. */
    private readonly alarms;
    readonly creating: import("@angular/core").WritableSignal<string>;
    readonly orderFailed: import("@angular/core").WritableSignal<string>;
    readonly canAnswer: import("@angular/core").WritableSignal<boolean>;
    readonly rows: import("@angular/core").Signal<{
        color: string;
        level: number;
        alarmId: string;
        workOrder: {
            id: string;
            code: string;
            status: import("./condition-monitoring.models").WorkOrderStatus;
            team?: string;
        };
        strongestAt?: string;
        damage?: import("./condition-monitoring.models").DamageStage;
        couplingPhase?: import("./condition-monitoring.models").CouplingPhase;
        recordTogether?: [string, string];
        change?: import("./condition-monitoring.models").SuddenChange;
        lastSeen?: number;
        fault: string;
        label: string;
        confidence: number;
        risk: import("./condition-monitoring.models").Risk;
        evidence: import("./condition-monitoring.models").Evidence[];
        recommendation: string;
    }[]>;
    private readonly permissions;
    private readonly ask$;
    private readonly destroy$;
    constructor();
    private get api();
    ngOnInit(): void;
    ngOnDestroy(): void;
    createOrder(alarmId: string): void;
    showOrder(id: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineFindingsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineFindingsComponent, "st-machine-findings", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "entity": { "alias": "entity"; "required": true; "isSignal": true; }; "findings": { "alias": "findings"; "required": true; "isSignal": true; }; "notJudged": { "alias": "notJudged"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
