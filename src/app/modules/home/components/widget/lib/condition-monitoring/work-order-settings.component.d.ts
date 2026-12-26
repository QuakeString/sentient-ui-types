import { OnInit } from '@angular/core';
import { EntityId } from '@shared/models/id/entity-id';
import { PickedPerson } from './work-order-person.component';
import { NotifySettings, Repair } from './work-order.models';
import * as i0 from "@angular/core";
export type WorkOrderSettingsPart = 'routing' | 'notifications' | 'repairs';
interface RoutingRule {
    minSeverity?: string;
    alarmTypes?: string[];
    team?: string;
    assigneeId?: string;
    dueHours?: number | null;
    autoCreate?: boolean;
    notify?: string[];
    /** Fields this form does not show stay as they are. */
    [other: string]: any;
}
interface CapturePolicy {
    enabled: boolean;
    sound: boolean;
    soundSeconds: number;
    minIntervalMinutes: number;
}
/** A rule on screen: its addresses as one line, and the assignee's name. */
interface RuleRow {
    rule: RoutingRule;
    emails: string;
    assignee: string;
}
/** Settings of the work orders, one part per card: who gets them (routing, on
 *  the plant or area), who is told about them, and the repairs to pick from. */
export declare class WorkOrderSettingsComponent implements OnInit {
    readonly part: import("@angular/core").InputSignal<WorkOrderSettingsPart>;
    /** The plant, area or machine whose routing is set. */
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly severities: string[];
    readonly events: readonly ["assigned", "status", "comment", "overdue", "notConfirmed"];
    readonly channels: readonly ["bell", "email", "push"];
    readonly faults: {
        id: string;
        text: string;
    }[];
    readonly rules: import("@angular/core").WritableSignal<RuleRow[]>;
    readonly capture: import("@angular/core").WritableSignal<CapturePolicy>;
    readonly notify: import("@angular/core").WritableSignal<NotifySettings>;
    readonly repairs: import("@angular/core").WritableSignal<Repair[]>;
    /** The repair whose name and faults are being changed. */
    readonly editing: import("@angular/core").WritableSignal<string>;
    readonly dirty: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly mayChange: boolean;
    readonly entityRef: import("@angular/core").Signal<{
        entityType: string;
        id: string;
    }>;
    readonly invalid: import("@angular/core").Signal<boolean>;
    /** What keeps the list from being saved, as a text key. */
    readonly repairProblem: import("@angular/core").Signal<"" | "condition-monitoring.repair-needs-name" | "condition-monitoring.repair-twice">;
    private readonly api;
    private readonly attributes;
    private readonly users;
    private readonly store;
    private readonly translate;
    private readonly destroyRef;
    constructor();
    ngOnInit(): void;
    load(): void;
    save(): void;
    setNotify(key: keyof NotifySettings, on: boolean): void;
    addRepair(): void;
    setRepair(id: string, change: Partial<Repair>): void;
    removeRepair(id: string): void;
    faultNames(r: Repair): string;
    addRule(): void;
    setRule(row: RuleRow, change: Partial<RoutingRule>): void;
    setEmails(row: RuleRow, emails: string): void;
    setAssignee(row: RuleRow, person: PickedPerson): void;
    removeRule(row: RuleRow): void;
    setCapture(change: Partial<CapturePolicy>): void;
    private replace;
    private loadRouting;
    private nameAssignee;
    private saveRouting;
    private showStored;
    private saved;
    private run;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderSettingsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderSettingsComponent, "st-wo-settings", never, { "part": { "alias": "part"; "required": true; "isSignal": true; }; "entity": { "alias": "entity"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
