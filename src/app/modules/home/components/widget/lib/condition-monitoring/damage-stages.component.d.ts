import { DamageStage } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** The four stages of a bearing's damage, with the one it has reached and since
 *  when; or why the stage is not known. */
export declare class DamageStagesComponent {
    readonly damage: import("@angular/core").InputSignal<DamageStage>;
    private readonly date;
    private readonly translate;
    /** White on it reads in both themes. */
    readonly color: import("@angular/core").Signal<string>;
    /** "Stage 1 on 2 Dec, stage 2 since 19 Dec". */
    readonly history: import("@angular/core").Signal<string>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DamageStagesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DamageStagesComponent, "st-damage-stages", never, { "damage": { "alias": "damage"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
