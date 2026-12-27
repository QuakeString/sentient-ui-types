import { JudgedLevel } from './zone-levels';
import * as i0 from "@angular/core";
interface Band {
    label: string;
    joined: boolean;
    width: number;
    color: string;
}
/** Each judged quantity on a bar of its zones, with the mark of its value;
 *  which one the zone comes from; and a level that is only shown. */
export declare class ZoneLevelsComponent {
    readonly levels: import("@angular/core").InputSignal<JudgedLevel[]>;
    /** The class the zones belong to. */
    readonly name: import("@angular/core").InputSignal<string>;
    /** A level that is shown, but not judged. */
    readonly shown: import("@angular/core").InputSignal<{
        label: string;
        text: string;
    }>;
    readonly rows: import("@angular/core").Signal<{
        quantity: import("./condition-monitoring.models").LevelQuantity;
        decides: boolean;
        bands: Band[];
        text: string;
        zoneText: string;
        at: number;
        scale: {
            value: number;
            at: number;
        }[];
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ZoneLevelsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ZoneLevelsComponent, "st-zone-levels", never, { "levels": { "alias": "levels"; "required": false; "isSignal": true; }; "name": { "alias": "name"; "required": false; "isSignal": true; }; "shown": { "alias": "shown"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
