import { InspectionCheck, InspectionTexts, MachineInspection } from './inspection.models';
import * as i0 from "@angular/core";
/** What the inspection rounds found on one machine: the last two results of
 *  each check, for a machine that has no sensors. */
export declare class MachineInspectionComponent {
    readonly inspection: import("@angular/core").InputSignal<MachineInspection>;
    readonly texts: InspectionTexts;
    day(ts: number): string;
    limit(c: InspectionCheck): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineInspectionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineInspectionComponent, "st-machine-inspection", never, { "inspection": { "alias": "inspection"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
