import { ChangeDetectorRef, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityId } from '@shared/models/id/entity-id';
import { FleetFinding, MachineUrgency } from './condition-monitoring.models';
import { MachineListWidgetComponent } from './fleet-overview-widgets.component';
import { MachineRow } from './machine-hierarchy.models';
import * as i0 from "@angular/core";
/** What the card shows: the machines to act on, the ones to plan work for, or all by area. */
export type MachineStatusPart = 'act' | 'plan' | 'all';
/** Machine status for the people at the machines: which one needs action now
 *  and what to do, which ones need planned work, and every machine by area.
 *  The same groups and words as the machine list. */
export declare class MachineStatusWidgetComponent extends MachineListWidgetComponent implements OnInit {
    readonly few = 3;
    readonly urgencies: MachineUrgency[];
    part: MachineStatusPart;
    acting: MachineRow[];
    planning: MachineRow[];
    areas: {
        name: string;
        rows: MachineRow[];
    }[];
    readonly allActing: import("@angular/core").WritableSignal<boolean>;
    /** The finding being commented on. */
    readonly commentFor: import("@angular/core").WritableSignal<string>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    /** Acknowledged here, until the next answer says so. */
    readonly acknowledged: import("@angular/core").WritableSignal<ReadonlySet<string>>;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    protected onData(): void;
    get plant(): EntityId | null;
    get shownActing(): MachineRow[];
    color(u: MachineUrgency): string;
    /** The finding the card is about. */
    finding(r: MachineRow): FleetFinding | null;
    get canAnswer(): boolean;
    acknowledge(f: FleetFinding): void;
    sendComment(f: FleetFinding, text: string): void;
    private run;
    private say;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineStatusWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineStatusWidgetComponent, "st-machine-status-widget", never, {}, {}, never, never, false, never>;
}
