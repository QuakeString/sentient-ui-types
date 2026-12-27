import { SetupLimits, ZonePreset } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** What the chosen machine class means for a setup: that its standard does not
 *  cover the machine, the class made for this kind of machine, and the limits
 *  themselves. It only shows what the server answered. */
export declare class ClassLimitsComponent {
    readonly limits: import("@angular/core").InputSignal<SetupLimits>;
    readonly presets: import("@angular/core").InputSignal<ZonePreset[]>;
    readonly rpm: import("@angular/core").InputSignal<number>;
    readonly canEdit: import("@angular/core").InputSignal<boolean>;
    /** A class was picked with a button, with the subtype it needs. */
    readonly use: import("@angular/core").OutputEmitterRef<{
        id: string;
        subtype?: string;
    }>;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    private readonly translate;
    readonly suggestion: import("@angular/core").Signal<{
        reason: string;
        subtype: any;
        classes: {
            id: string;
            name: string;
        }[];
    }>;
    readonly outside: import("@angular/core").Signal<{
        code: string;
        standard: string;
    }>;
    /** A piston compressor has limits for each of its parts. */
    readonly parts: import("@angular/core").Signal<boolean>;
    readonly rows: import("@angular/core").Signal<{
        label: string;
        unit: string;
        boundaries: number[];
    }[]>;
    readonly notes: import("@angular/core").Signal<string[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ClassLimitsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ClassLimitsComponent, "st-class-limits", never, { "limits": { "alias": "limits"; "required": false; "isSignal": true; }; "presets": { "alias": "presets"; "required": false; "isSignal": true; }; "rpm": { "alias": "rpm"; "required": false; "isSignal": true; }; "canEdit": { "alias": "canEdit"; "required": false; "isSignal": true; }; }, { "use": "use"; }, never, never, false, never>;
}
