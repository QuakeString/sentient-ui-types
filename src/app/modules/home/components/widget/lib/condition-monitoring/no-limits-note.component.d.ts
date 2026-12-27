import { EventEmitter } from '@angular/core';
import * as i0 from "@angular/core";
/** "No vibration limits" beside a machine's score, so that the score does not
 *  read as a level that was checked. A link to its setup for those who may change it. */
export declare class NoLimitsNoteComponent {
    canSetUp: boolean;
    readonly openSetup: EventEmitter<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<NoLimitsNoteComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NoLimitsNoteComponent, "st-no-limits-note", never, { "canSetUp": { "alias": "canSetUp"; "required": false; }; }, { "openSetup": "openSetup"; }, never, never, false, never>;
}
