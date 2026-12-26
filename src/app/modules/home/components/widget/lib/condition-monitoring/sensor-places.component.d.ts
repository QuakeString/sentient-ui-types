import { PointPlace } from './machine-points-widget.component';
import * as i0 from "@angular/core";
/** A place on the machine that has a sensor, waits for one, or gets one now. */
export interface SensorPlace {
    mountPoint: string;
    state: 'fitted' | 'waiting' | 'new';
    /** What the circle says; its state's sign when absent. */
    text?: string;
}
/** The machine from the side with every place a sensor can sit on: filled where
 *  one is fitted, "+" where one can be added. */
export declare class SensorPlacesComponent {
    readonly machineType: import("@angular/core").InputSignal<string>;
    readonly places: import("@angular/core").InputSignal<SensorPlace[]>;
    readonly belted: import("@angular/core").InputSignal<boolean>;
    readonly pickable: import("@angular/core").InputSignal<boolean>;
    /** A place (its mount point) was picked, with or without a sensor. */
    readonly picked: import("@angular/core").OutputEmitterRef<string>;
    private readonly translate;
    private readonly mounts;
    readonly drawing: import("@angular/core").Signal<import("./machine-train").TrainDrawing>;
    readonly fitted: import("@angular/core").Signal<boolean>;
    readonly free: import("@angular/core").Signal<boolean>;
    readonly waiting: import("@angular/core").Signal<boolean>;
    readonly shown: import("@angular/core").Signal<PointPlace[]>;
    pick(p: PointPlace): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SensorPlacesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SensorPlacesComponent, "st-sensor-places", never, { "machineType": { "alias": "machineType"; "required": false; "isSignal": true; }; "places": { "alias": "places"; "required": false; "isSignal": true; }; "belted": { "alias": "belted"; "required": false; "isSignal": true; }; "pickable": { "alias": "pickable"; "required": false; "isSignal": true; }; }, { "picked": "picked"; }, never, never, false, never>;
}
