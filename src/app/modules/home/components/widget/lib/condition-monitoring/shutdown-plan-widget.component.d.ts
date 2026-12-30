import { ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { KeyRul, OverviewMachine } from './condition-monitoring.models';
import { FleetOverviewBase } from './fleet-overview-widgets.component';
import * as i0 from "@angular/core";
/** Server attribute of the plant with its next planned shutdown. */
export declare const SHUTDOWN_ATTRIBUTE = "plannedShutdown";
export interface PlannedShutdown {
    start: number;
    end: number;
    /** Start of the one after it, when it is known. */
    next?: number;
}
type Slot = 'before' | 'shutdown' | 'later';
interface PlanRow {
    machine: OverviewMachine;
    area: string;
    icon: string;
    slot: Slot;
    /** The limit is reached already. */
    reached: boolean;
    /** 80 % range and the most likely day, ms; null for a machine with only a work order. */
    range: {
        from: number;
        to: number;
        likely: number;
    } | null;
    place: string;
    order: OverviewMachine['openWorkOrders'][0] | null;
    /** The work order is due after the start of the range. */
    late: boolean;
}
/** When each machine has to be repaired, held against the next planned
 *  shutdown: the range of its remaining life on a time line, the slot that
 *  follows from it and the work order that covers it. */
export declare class ShutdownPlanWidgetComponent extends FleetOverviewBase {
    private readonly datePipe;
    readonly slots: Slot[];
    readonly now: import("@angular/core").WritableSignal<number>;
    /** undefined while it is loading. */
    readonly shutdown: import("@angular/core").WritableSignal<PlannedShutdown>;
    readonly editing: import("@angular/core").WritableSignal<boolean>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly start: import("@angular/core").WritableSignal<number>;
    readonly end: import("@angular/core").WritableSignal<number>;
    readonly next: import("@angular/core").WritableSignal<number>;
    readonly fleet: import("@angular/core").WritableSignal<OverviewMachine[]>;
    readonly lives: import("@angular/core").WritableSignal<ReadonlyMap<string, KeyRul>>;
    readonly livesReady: import("@angular/core").WritableSignal<boolean>;
    readonly valid: import("@angular/core").Signal<boolean>;
    readonly horizon: import("@angular/core").Signal<{
        from: number;
        to: number;
    }>;
    readonly rows: import("@angular/core").Signal<PlanRow[]>;
    readonly groups: import("@angular/core").Signal<{
        slot: Slot;
        rows: PlanRow[];
        open: number;
    }[]>;
    readonly ticks: import("@angular/core").Signal<{
        at: number;
        text: string;
        year: string;
    }[]>;
    private readonly dialog;
    private rulApi;
    private asked;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef, datePipe: DatePipe, dialog: MatDialog);
    protected scopeName(): string;
    protected onData(): void;
    private get plant();
    private loadShutdown;
    /** Only machines whose level rises or is past a limit can have a date. */
    private loadLives;
    private at;
    /** Place on the time line, %. */
    x(t: number): number;
    day(t: number): string;
    estimate(r: PlanRow): string;
    get daysLeft(): number;
    mayEdit(): boolean;
    edit(): void;
    save(): void;
    /** A work order due where the machine belongs: before its range starts, or at the end of the shutdown. */
    plan(r: PlanRow): void;
    mayRaise(r: PlanRow): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<ShutdownPlanWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ShutdownPlanWidgetComponent, "st-shutdown-plan-widget", never, {}, {}, never, never, false, never>;
}
export {};
