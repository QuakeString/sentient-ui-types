import { DiagnosisResult, LevelQuantity, MachineDiagnosis, ZonePreset } from './condition-monitoring.models';
/** How a quantity is written; its name is a text of condition-monitoring.quantity. */
export declare const QUANTITIES: {
    [q in LevelQuantity]: {
        unit: string;
        decimals: number;
    };
};
/** Keeps a number and its unit on one line, and "mm/s" in one piece. */
export declare const keepUnits: (text: string) => string;
/** Zone of a value, 0 (A) to 3 (D). A boundary the standard does not give is
 *  null: without A/B the first zone is B, without C/D there is no D. */
export declare const zoneIndexOf: (boundaries: (number | null)[], v: number) => number;
/** Zones A and B are one in this standard. */
export declare const joinsAB: (boundaries: (number | null)[] | undefined) => boolean;
/** The limits a point is judged by: its own, else the machine's. */
export declare const zonesOf: (d: MachineDiagnosis | null | undefined, p: MachineDiagnosis["points"][number] | null | undefined) => ZonePreset | undefined;
/** The point the machine's zone comes from, with its limits. */
export declare const decidingZones: (d: MachineDiagnosis) => ZonePreset | undefined;
/** One quantity against its zones. */
export interface JudgedLevel {
    quantity: LevelQuantity;
    value: number;
    boundaries: (number | null)[];
    zone: number;
    decides: boolean;
}
export declare const valueOf: (r: DiagnosisResult, q: LevelQuantity) => number | undefined;
/** Every quantity that was judged, the velocity first. */
export declare const judgedLevels: (r: DiagnosisResult, zones: ZonePreset | undefined) => JudgedLevel[];
/** The standard an `outsideIso` reason is about; the one of the class otherwise. */
export declare const outsideStandard: (reason: string, zones: ZonePreset | null | undefined) => string;
