import { Belt, GearStage, PassElement, Shaft } from './condition-monitoring.models';
import { MachineFieldId, MachineTypeField } from './machine-types';
import * as i0 from "@angular/core";
export type MachineFieldValues = {
    [f in MachineFieldId]?: number | null;
};
/** The shaft behind the gearbox or the belt, as the server names them. */
export declare const OUTPUT_SHAFT = "Gearbox output";
/** The fields of a type and design. */
export declare const machineFields: (type: string, subtype: string) => MachineTypeField[];
/** Why the values cannot be saved: a key of condition-monitoring.type-fields, or 'value'. */
export declare const machineFieldsError: (type: string, subtype: string, v: MachineFieldValues) => string | null;
/** The values as the parts of the machine setup they are. */
export declare const machineParts: (type: string, subtype: string, v: MachineFieldValues) => {
    vanes?: number;
    passElements?: PassElement[];
    gears?: GearStage[];
    shafts?: Shaft[];
    belt?: Belt;
};
/** The values a machine type has for the diagnosis: blades, teeth, gear ratio… All optional. */
export declare class MachineTypeFieldsComponent {
    readonly type: import("@angular/core").InputSignal<string>;
    readonly subtype: import("@angular/core").InputSignal<string>;
    readonly values: import("@angular/core").InputSignal<MachineFieldValues>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    readonly valuesChange: import("@angular/core").OutputEmitterRef<MachineFieldValues>;
    readonly units: {
        beltLength?: string;
        blades?: string;
        cylinders?: string;
        drivenPulley?: string;
        driverPulley?: string;
        hammers?: string;
        lobes?: string;
        matingTeeth?: string;
        pistons?: string;
        ratio?: string;
        rollers?: string;
        screws?: string;
        strokes?: string;
        teeth?: string;
        toolTeeth?: string;
        vanes?: string;
    };
    readonly fields: import("@angular/core").Signal<MachineTypeField[]>;
    readonly error: import("@angular/core").Signal<string>;
    set(field: MachineFieldId, value: number | null): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineTypeFieldsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineTypeFieldsComponent, "st-machine-type-fields", never, { "type": { "alias": "type"; "required": true; "isSignal": true; }; "subtype": { "alias": "subtype"; "required": false; "isSignal": true; }; "values": { "alias": "values"; "required": true; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "valuesChange": "valuesChange"; }, never, never, false, never>;
}
