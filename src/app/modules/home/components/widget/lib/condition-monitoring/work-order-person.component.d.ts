import { WorkOrderUser } from './work-order.models';
import * as i0 from "@angular/core";
/** Someone picked, or an address typed for a person without an account. */
export type PickedPerson = {
    user: WorkOrderUser;
} | {
    email: string;
} | null;
/** Picks a person for the orders of a machine, plant or area: those who may
 *  see it. With `add` the field empties again after each pick. */
export declare class WorkOrderPersonComponent {
    readonly entity: import("@angular/core").InputSignal<{
        entityType: string;
        id: string;
    }>;
    /** Name of the person chosen now. */
    readonly name: import("@angular/core").ModelSignal<string>;
    readonly label: import("@angular/core").InputSignal<string>;
    readonly placeholder: import("@angular/core").InputSignal<string>;
    readonly add: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    /** Also takes an e-mail address. */
    readonly emails: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    readonly picked: import("@angular/core").OutputEmitterRef<PickedPerson>;
    /** What is being typed; null while the field shows the person chosen. */
    readonly text: import("@angular/core").WritableSignal<string>;
    readonly typedEmail: import("@angular/core").Signal<boolean>;
    private readonly api;
    private readonly field;
    private readonly trigger;
    /** People found; null while they load. */
    readonly found: import("@angular/core").Signal<WorkOrderUser[]>;
    start(): void;
    leave(): void;
    pick(user: WorkOrderUser): void;
    clear(e: Event): void;
    enter(e?: Event): void;
    private show;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderPersonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderPersonComponent, "st-wo-person", never, { "entity": { "alias": "entity"; "required": false; "isSignal": true; }; "name": { "alias": "name"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "add": { "alias": "add"; "required": false; "isSignal": true; }; "emails": { "alias": "emails"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "name": "nameChange"; "picked": "picked"; }, never, never, false, never>;
}
