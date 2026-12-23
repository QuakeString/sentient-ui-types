/** What a machine setup can say (types, mountings, sensor positions, axes),
 *  shared by the Setup page, commissioning and the Add machine dialog. */
import { Axis, MeasurementPoint } from './condition-monitoring.models';
export declare const MACHINE_TYPES: string[];
export declare const MACHINE_ROLES: string[];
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
/** The vibration standard a machine's power and support point to (as the server suggests it). */
export declare const suggestedZonePreset: (kw: number, foundation: string, mounting: string) => string | null;
/** Standard sensor locations offered in the pickers; "others" takes a custom name. */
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
