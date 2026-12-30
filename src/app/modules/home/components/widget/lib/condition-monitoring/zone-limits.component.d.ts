import * as i0 from "@angular/core";
/** A/B, B/C and C/D in mm/s; null while a field is empty. */
export type ZoneLimits = (number | null)[];
export declare const NO_ZONE_LIMITS: ZoneLimits;
export declare const zoneLimitsEmpty: (v: ZoneLimits) => boolean;
/** What is wrong with the limits (a text key), null when they can be used. */
export declare const zoneLimitsError: (v: ZoneLimits) => "zone-limits-three" | "zone-limits-positive" | "zone-limits-rise" | null;
/** The vibration limits of a machine class the standard gives none for
 *  (ISO 2372 classes V and VI): where zones B, C and D begin. */
export declare class ZoneLimitsComponent {
    readonly limits: import("@angular/core").InputSignal<ZoneLimits>;
    readonly disabled: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    readonly required: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    readonly limitsChange: import("@angular/core").OutputEmitterRef<ZoneLimits>;
    readonly names: string[];
    /** Said while typing only when it cannot come right by filling in the rest. */
    readonly problem: import("@angular/core").Signal<"zone-limits-three" | "zone-limits-positive" | "zone-limits-rise">;
    /** What the field shows: the text being typed as long as it is this number.
     *  Writing the number back would remove the point of "2.". */
    shown(text: string, i: number): string;
    set(i: number, text: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ZoneLimitsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ZoneLimitsComponent, "st-zone-limits", never, { "limits": { "alias": "limits"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "required": { "alias": "required"; "required": false; "isSignal": true; }; }, { "limitsChange": "limitsChange"; }, never, never, false, never>;
}
