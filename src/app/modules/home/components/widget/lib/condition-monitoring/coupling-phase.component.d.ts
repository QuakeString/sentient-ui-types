import { CouplingPhase } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** How the two sides of a coupling move against each other at running speed:
 *  a sine for each, apart by the measured phase. */
export declare class CouplingPhaseComponent {
    readonly phase: import("@angular/core").InputSignal<CouplingPhase>;
    readonly degrees: import("@angular/core").Signal<number>;
    /** Two turns, `shift` degrees later. */
    wave(shift: number): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<CouplingPhaseComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CouplingPhaseComponent, "st-coupling-phase", never, { "phase": { "alias": "phase"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
