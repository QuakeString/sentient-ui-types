import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { FleetMachine } from './condition-monitoring.models';
import { FleetWidgetBase } from './fleet-widgets.component';
import * as i0 from "@angular/core";
/** How a machine is watched; `open` while nobody decided it. */
type Method = 'sensors' | 'route' | 'breakdown' | 'open';
interface ProgrammeRow {
    machine: FleetMachine;
    area: string;
    type: string;
    icon: string;
    /** A, B, C, or empty. */
    level: string;
    method: Method;
    words: string[];
}
interface Share {
    method: Method;
    n: number;
}
export declare const methodOf: (m: FleetMachine) => Method;
/** The maintenance programme of a plant: how many machines of each criticality
 *  class are watched by sensors, by inspection routes or not at all, the same
 *  per area, and the machines behind each number with both settings. */
export declare class MonitoringProgrammeWidgetComponent extends FleetWidgetBase {
    readonly criticalities: string[];
    readonly methods: string[];
    readonly rows: import("@angular/core").WritableSignal<ProgrammeRow[]>;
    readonly night: import("@angular/core").WritableSignal<boolean>;
    readonly level: import("@angular/core").WritableSignal<string>;
    readonly method: import("@angular/core").WritableSignal<Method>;
    readonly area: import("@angular/core").WritableSignal<string>;
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    /** Machines that are being saved. */
    readonly saving: import("@angular/core").WritableSignal<ReadonlySet<string>>;
    /** Columns of the table: "not decided" only while there is one. */
    readonly columns: import("@angular/core").Signal<Method[]>;
    readonly levels: import("@angular/core").Signal<string[]>;
    readonly matrix: import("@angular/core").Signal<{
        level: string;
        n: number;
        cells: {
            method: Method;
            n: number;
            share: number;
            risk: boolean;
        }[];
    }[]>;
    readonly totals: import("@angular/core").Signal<Share[]>;
    readonly areas: import("@angular/core").Signal<{
        name: string;
        n: number;
        width: number;
        critical: number;
        shares: {
            method: Method;
            n: number;
        }[];
    }[]>;
    readonly found: import("@angular/core").Signal<ProgrammeRow[]>;
    readonly shown: import("@angular/core").Signal<ProgrammeRow[]>;
    readonly filtered: import("@angular/core").Signal<boolean>;
    private readonly permissions;
    private readonly store;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected render(): void;
    protected onFleet(): void;
    color(method: Method): string;
    mayEdit(m: FleetMachine): boolean;
    pick(level: string | null, method: Method | null): void;
    pickArea(name: string): void;
    clear(): void;
    /** Changes one of the two settings in the machine's setup; the rest of it stays as it is stored. */
    change(r: ProgrammeRow, what: 'criticality' | 'monitoring', value: string): void;
    private busy;
    static ɵfac: i0.ɵɵFactoryDeclaration<MonitoringProgrammeWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MonitoringProgrammeWidgetComponent, "st-monitoring-programme-widget", never, {}, {}, never, never, false, never>;
}
export {};
