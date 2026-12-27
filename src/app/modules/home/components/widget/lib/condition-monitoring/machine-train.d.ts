import { MachineShape } from './machine-shapes';
/** What a body of the machine train looks like from the side. */
export type TrainShape = 'motor' | 'gearbox' | 'fan' | 'pump' | 'compressor' | 'conveyor' | 'rotor' | MachineShape;
export interface TrainBody {
    shape: TrainShape;
    /** Key under condition-monitoring.machine-types. */
    label: string;
    x: number;
    w: number;
}
export interface TrainSpot {
    id: string;
    x: number;
    /** Height, when it does not sit on the shaft. */
    y?: number;
}
/** A side view of a machine: bodies on one shaft, with the standard places of
 *  the measurement points. Made from the machine type and the places in use. */
export interface TrainDrawing {
    width: number;
    bodies: TrainBody[];
    /** Middle of each coupling between two bodies. */
    couplings: {
        x: number;
        id: string;
        belt: boolean;
    }[];
    spots: TrainSpot[];
    shaft: [number, number];
}
/** Places of the drawing every other machine had before it got its own. */
export declare const EARLIER: string[];
/** `places`: mount points in use, so that a train with a gearbox shows it;
 *  `belted`: a belt drives the machine, not a coupling. */
export declare const trainDrawing: (machineType: string | undefined, places: string[], belted?: boolean) => TrainDrawing;
/** The standard sensor places of a machine type, with the ones in use. */
export declare const trainPlaces: (machineType: string | undefined, used?: string[]) => string[];
/** Where a point sits on the drawing, or null for a place it does not have. */
export declare const spotOf: (d: TrainDrawing, mountPoint?: string) => TrainSpot | null;
/** The part a fault belongs to: a body (its index), a bearing, the coupling or the belt. */
export declare const faultyPart: (d: TrainDrawing, fault: string, mountPoint?: string) => {
    body?: number;
    spot?: string;
    coupling?: number;
} | null;
