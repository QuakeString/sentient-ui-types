export declare const MACHINE_TYPE_GROUPS: readonly ["drives", "fluid", "handling", "process", "tools", "components"];
export type MachineTypeGroup = typeof MACHINE_TYPE_GROUPS[number];
export type MachineTypeId = 'motor' | 'gearbox' | 'generator' | 'steam-turbine' | 'gas-turbine' | 'hydro-turbine' | 'engine' | 'pump' | 'vacuum-pump' | 'fan' | 'blower' | 'cooling-tower-fan' | 'compressor' | 'chiller' | 'conveyor' | 'screw-conveyor' | 'bucket-elevator' | 'vibrating-screen' | 'vibrating-feeder' | 'rotary-valve' | 'crane' | 'hoist' | 'crusher' | 'mill' | 'ball-mill' | 'vertical-roller-mill' | 'rotary-kiln' | 'rotary-dryer' | 'mixer' | 'agitator' | 'centrifuge' | 'extruder' | 'granulator' | 'rolling-mill-stand' | 'spindle' | 'lathe' | 'milling-machine' | 'press' | 'roller' | 'pinion' | 'plummer-block' | 'bearing-block' | 'other';
/** A value the setup asks for, because the diagnosis uses it. */
export type MachineFieldId = 'beltLength' | 'blades' | 'cylinders' | 'drivenPulley' | 'driverPulley' | 'hammers' | 'lobes' | 'matingTeeth' | 'pistons' | 'ratio' | 'rollers' | 'screws' | 'strokes' | 'teeth' | 'toolTeeth' | 'vanes';
export interface MachineTypeField {
    field: MachineFieldId;
    /** Its name on this type, under condition-monitoring.type-fields. */
    label?: string;
    /** The part turns with the output of the gearbox. */
    on?: 'output';
    /** Designs that have it; every one when absent. */
    only?: string[];
}
export interface MachineTypeInfo {
    id: MachineTypeId;
    group: MachineTypeGroup;
    /** Other names people use, for the search. */
    words: string[];
    subtypes: string[];
    /** Usual sensor positions, the first sensor's first. */
    positions: string[];
    outputPositions?: string[];
    /** On rollers whose speed the setup does not ask for. */
    ownSpeedPositions?: string[];
    fields?: MachineTypeField[];
    /** Rated power up to which the ISO limits hold; 0: never. */
    isoMaxKw?: number;
    /** isoMaxKw counts only at these speeds (rpm); at every speed when absent. */
    isoMaxAtRpm?: number[];
    /** Designs ISO 20816-3 does not cover, with the reason: their limits are a guide. */
    outsideIso?: {
        [subtype: string]: string;
    };
    /** Designs ('': none chosen) that are fans: ISO 14694 has limits for them up to 300 kW. */
    smallFan?: string[];
    note?: 'vibrates' | 'slow' | 'own-limits';
    hot?: boolean;
}
export declare const MACHINE_TYPE_LIST: MachineTypeInfo[];
export declare const MACHINE_TYPES: MachineTypeId[];
export declare const machineTypeInfo: (id: string | undefined) => MachineTypeInfo | undefined;
