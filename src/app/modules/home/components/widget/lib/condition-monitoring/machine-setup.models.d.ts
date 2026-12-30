/** What a machine setup can say (types, mountings, sensor positions, axes),
 *  shared by the Setup page, commissioning and the Add machine dialog. */
import { Axis, MeasurementPoint } from './condition-monitoring.models';
export { MACHINE_TYPES } from './machine-types';
export declare const MACHINE_ROLES: string[];
/** How a machine is watched: by sensors, by inspection rounds, or not at all. */
export declare const MONITORINGS: string[];
/** What a failure means for the plant. */
export declare const CRITICALITIES: string[];
export declare const FOUNDATIONS: string[];
export declare const MOUNTINGS: string[];
export declare const ORIENTATIONS: string[];
export declare const ROTOR_SUPPORTS: string[];
export declare const STAGE_TYPES: string[];
export declare const TRAIN_TYPES: string[];
export declare const LUBRICATIONS: string[];
export declare const COUPLINGS: string[];
/** Counted parts that pass once per element per turn (marked as count × shaft speed). */
export declare const PASS_ELEMENTS: string[];
/** Which machine axes a sensor's X, Y and Z face (H horizontal, V vertical, A axial). */
export declare const AXIS_ORIENTATIONS: string[];
/** Device attribute holding the orientation; uploads of vib_x/y/z are stored under vib_h/v/a. */
export declare const AXIS_ORIENTATION_ATTRIBUTE = "axisOrientation";
/** Class of a machine the ISO limits do not cover: no limits hold until its own are entered. */
export declare const OWN_LIMITS = "own-limits";
/** What drives a generator. */
export declare const DRIVERS: string[];
/** ISO 20816-9 classes, for the gearbox beside a machine. */
export declare const GEARBOX_CLASSES: string[];
/** Parts of a piston compressor a sensor can sit on; dampers and piping share their limits. */
export declare const COMPRESSOR_PARTS: string[];
/** Most the server takes for a shaft height, mm. */
export declare const MAX_SHAFT_HEIGHT = 3000;
/** Motors and generators: their class also follows the shaft height. */
export declare const hasShaftHeight: (type: string | undefined) => boolean;
export declare const isPistonCompressor: (type: string | undefined, subtype: string | undefined) => boolean;
export declare const MOUNT_POINTS: string[];
export declare const isStandardMountPoint: (v: string) => boolean;
export declare const AXES: Axis[];
export declare const AXIS_KEY: {
    [a in Axis]: string;
};
/** The vibration pipeline's standard keys of an axis. */
export declare const axisKeys: (a: Axis) => {
    spectrumKey: string;
    envelopeKey: string;
    overallKey: string;
};
/** Name of a point's position: "Motor DE H" → "Motor DE". */
export declare const positionName: (name: string) => string;
/** Indexes of the points that wait for one sensor at `mountPoint`: the first
 *  position there without a sensor, with all its axes. */
export declare const waitingPoints: (points: Partial<MeasurementPoint>[], mountPoint: string | undefined) => number[];
