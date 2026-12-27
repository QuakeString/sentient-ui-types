import { MachineTypeInfo } from './machine-types';
import * as i0 from "@angular/core";
interface TypeOption {
    type: MachineTypeInfo;
    name: string;
    /** The design the search found. */
    subtype?: string;
    subtypeName?: string;
}
/** Picks a machine type from the grouped list. Typing searches the names, other
 *  names people use and the designs; arrows and Enter work as in every list. */
export declare class MachineTypeSelectComponent {
    readonly value: import("@angular/core").InputSignal<string>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    readonly required: import("@angular/core").InputSignal<boolean>;
    readonly picked: import("@angular/core").OutputEmitterRef<{
        type: string;
        subtype?: string;
    }>;
    readonly icon: (type?: string | null) => string;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    readonly search: import("@angular/core").WritableSignal<string>;
    /** What the box shows. */
    readonly text: import("@angular/core").WritableSignal<string>;
    private readonly box;
    private readonly trigger;
    private readonly translate;
    private readonly t;
    readonly shown: import("@angular/core").Signal<{
        group: "drives" | "fluid" | "handling" | "process" | "tools" | "components";
        options: TypeOption[];
    }[]>;
    constructor();
    /** The whole list, also when a type is set already. */
    show(): void;
    pick(o: TypeOption): void;
    /** Pressing the mouse on an option takes the focus from the box. The list must stay as it is until the
     *  button is up, or the click lands on another option or on none; closing the list restores the name. */
    left(): void;
    closed(): void;
    /** The name of the type that is set; a search that was left goes away. */
    restore(id?: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineTypeSelectComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineTypeSelectComponent, "st-machine-type-select", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "required": { "alias": "required"; "required": false; "isSignal": true; }; }, { "picked": "picked"; }, never, never, false, never>;
}
export {};
