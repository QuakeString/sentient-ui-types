import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { FleetMachine } from './condition-monitoring.models';
import { FleetWidgetBase } from './fleet-widgets.component';
import * as i0 from "@angular/core";
interface TableRow {
    machine: FleetMachine;
    area: string;
    type: string;
    icon: string;
    score: number | null;
    color: string;
    change: string;
    fault: string;
    /** Nothing wrong, or nothing known. */
    quiet: boolean;
    /** Its level is not judged: no vibration limits are set. */
    noLimits: boolean;
    critical: string;
    soon: boolean;
    uptime: string;
    low: boolean;
    words: string[];
}
/** Every machine of the plant on one line, the highest risk first: type,
 *  health and its change, top fault, days to critical and uptime. */
export declare class MachineTableWidgetComponent extends FleetWidgetBase {
    readonly changeDays = 7;
    readonly searchFrom = 10;
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    private readonly rows;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected uptimeDays(): number | null;
    protected trendDays(): number | null;
    get found(): TableRow[];
    get shown(): TableRow[];
    protected render(): void;
    protected onFleet(): void;
    openRow(r: TableRow): void;
    private row;
    private typeText;
    get soonColor(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineTableWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineTableWidgetComponent, "st-machine-table-widget", never, {}, {}, never, never, false, never>;
}
export {};
