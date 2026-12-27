import { AcceptedLevel, SuddenChange } from './condition-monitoring.models';
import * as i0 from "@angular/core";
/** What made a sudden change of the level, with the way to accept the new one;
 *  and who accepted it, once that is done. */
export declare class LevelChangeComponent {
    readonly change: import("@angular/core").InputSignal<SuddenChange>;
    readonly accepted: import("@angular/core").InputSignal<AcceptedLevel>;
    readonly canAccept: import("@angular/core").InputSignal<boolean>;
    readonly busy: import("@angular/core").InputSignal<boolean>;
    readonly failed: import("@angular/core").InputSignal<string>;
    /** Accept the new level, for this reason. */
    readonly accept: import("@angular/core").OutputEmitterRef<string>;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    readonly reason: import("@angular/core").WritableSignal<string>;
    private readonly date;
    private readonly translate;
    private readonly t;
    constructor();
    day(ts: number): string;
    readonly story: import("@angular/core").Signal<string>;
    static ɵfac: i0.ɵɵFactoryDeclaration<LevelChangeComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LevelChangeComponent, "st-level-change", never, { "change": { "alias": "change"; "required": false; "isSignal": true; }; "accepted": { "alias": "accepted"; "required": false; "isSignal": true; }; "canAccept": { "alias": "canAccept"; "required": false; "isSignal": true; }; "busy": { "alias": "busy"; "required": false; "isSignal": true; }; "failed": { "alias": "failed"; "required": false; "isSignal": true; }; }, { "accept": "accept"; }, never, never, false, never>;
}
