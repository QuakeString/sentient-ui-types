/** Damaged part of a removed bearing. The server has the same codes (services/removed_bearing.rs). */
export declare const BEARING_PARTS: string[];
/** Types of damage (the failure modes of ISO 15243) with their likely causes. */
export declare const BEARING_DAMAGE: {
    [type: string]: string[];
};
export interface RemovedBearing {
    part?: string;
    damage?: string;
    causes?: string[];
}
