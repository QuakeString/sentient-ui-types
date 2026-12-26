import { ChangeDetectorRef, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { FleetMachine } from './condition-monitoring.models';
import { FleetWidgetBase } from './fleet-widgets.component';
import * as i0 from "@angular/core";
type SensorPart = 'online' | 'warning' | 'critical' | 'offline';
interface AreaBar {
    name: string;
    total: number;
    machines: FleetMachine[];
    parts: {
        id: SensorPart;
        n: number;
    }[];
}
interface ListedSensor {
    key: string;
    id: string | null;
    name: string;
    machine: FleetMachine;
    lastSeen: number | null;
    /** "Pending: Warning since 09:41". */
    pending: string;
}
/** Sensor status: a bar per area, how many of its sensors are online, in
 *  warning, critical and offline; a part of a bar lists those sensors. */
export declare class SensorStatusWidgetComponent extends FleetWidgetBase implements OnInit {
    readonly areas: import("@angular/core").WritableSignal<AreaBar[]>;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    readonly shown: import("@angular/core").Signal<AreaBar[]>;
    readonly totals: import("@angular/core").Signal<{
        id: SensorPart;
        n: number;
    }[]>;
    /** The part whose sensors are listed. */
    readonly picked: import("@angular/core").WritableSignal<{
        area: string;
        part: SensorPart;
    }>;
    /** Null while they are asked for. */
    readonly sensors: import("@angular/core").WritableSignal<ListedSensor[]>;
    /** Some machines did not answer: the list is not complete. */
    readonly incomplete: import("@angular/core").WritableSignal<boolean>;
    private readonly ask$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    /** A new state that has not lasted through the state change delay yet: the worst of the sensor's points. */
    private pendingText;
    private count;
    protected onFleet(): void;
    color(part: SensorPart): string;
    isPicked(area: AreaBar, part?: SensorPart): boolean;
    pick(area: AreaBar, part: SensorPart): void;
    get canOpenSensor(): boolean;
    openSensor(s: ListedSensor): void;
    showAll(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SensorStatusWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SensorStatusWidgetComponent, "st-sensor-status-widget", never, {}, {}, never, never, false, never>;
}
export {};
