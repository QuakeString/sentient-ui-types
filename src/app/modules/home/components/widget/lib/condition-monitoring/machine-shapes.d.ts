/** The side views of the machines, on a shaft at y 164 above a floor at y 262. */
export type MachineShape = 'generator' | 'turbine' | 'hydro' | 'engine' | 'rotary' | 'tower-fan' | 'crusher' | 'mill' | 'trough' | 'screw' | 'centrifuge' | 'drum' | 'pinion' | 'kiln' | 'ball-mill' | 'elevator' | 'screen' | 'roller-mill' | 'agitator' | 'roll-stand' | 'spindle' | 'press' | 'machine';
export interface ShapePart {
    /** Fill or line, one of the st-train classes. */
    css: 'metal' | 'dark' | 'line' | 'housing';
    d: string;
}
export interface MachineShapeInfo {
    w: number;
    /** Top and height, for the outline of a fault. */
    box: [number, number];
    parts: ShapePart[];
    /** Places on the machine itself, from its left edge; without a height they sit on the shaft. */
    spots?: {
        id: string;
        x: number;
        y?: number;
    }[];
    /** It has no horizontal shaft. */
    noShaft?: boolean;
}
export declare const MACHINE_SHAPES: {
    [shape in MachineShape]: MachineShapeInfo;
};
