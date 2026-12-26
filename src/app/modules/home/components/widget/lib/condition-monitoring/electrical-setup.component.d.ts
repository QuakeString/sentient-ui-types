import { FormBuilder, FormGroup } from '@angular/forms';
import { ElectricalLimits, ElectricalSetup } from './condition-monitoring.models';
import { ElectricalReadingField } from './electrical.models';
import { ElectricalReadings } from './electrical-readings';
import * as i0 from "@angular/core";
export declare const LIMIT_NAMES: (keyof ElectricalLimits)[];
/** The form of the electrical section. */
export declare const electricalForm: (fb: FormBuilder, e: ElectricalSetup | undefined) => FormGroup;
/** The form as the stored section; undefined when nothing was entered. */
export declare const electricalModel: (v: any) => ElectricalSetup | undefined;
/** The Electrical tab of the machine setup: nameplate of the motor, where its
 *  readings come from with their values now, and the limits. */
export declare class ElectricalSetupComponent extends ElectricalReadings {
    /** The whole setup form: the rated power and the supply frequency are the machine's own. */
    form: FormGroup;
    canEdit: boolean;
    readonly limitNames: (keyof ElectricalLimits)[];
    readonly note: import("@angular/core").WritableSignal<string>;
    /** Device whose keys a match waits for. */
    private matching;
    get group(): FormGroup;
    protected get ratedKw(): number;
    protected changed(): void;
    protected arrived(id: string): void;
    ngOnInit(): void;
    /** The first device fills the rows that have none. */
    setDevice(f: ElectricalReadingField, id: string | null): void;
    /** Proposes keys by their usual names; what is set already stays. */
    match(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalSetupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ElectricalSetupComponent, "st-electrical-setup", never, { "form": { "alias": "form"; "required": true; }; "canEdit": { "alias": "canEdit"; "required": false; }; }, {}, never, never, false, never>;
}
