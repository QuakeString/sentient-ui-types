import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ElectricalSetup } from './condition-monitoring.models';
import { ElectricalReadings } from './electrical-readings';
import { ElectricalReadingField } from './electrical.models';
import * as i0 from "@angular/core";
/** What the Electrical step of the Add machine window holds. */
export declare const electricalStepForm: (fb: FormBuilder) => FormGroup;
/** The step as the section to store; undefined when neither nameplate nor meter was entered. */
export declare const electricalStepModel: (form: FormGroup) => ElectricalSetup | undefined;
/** Electrical step of the Add machine window: nameplate of the motor and its
 *  energy meter, whose readings are matched by the names of their keys. */
export declare class ElectricalStepComponent extends ElectricalReadings implements OnInit {
    readonly form: import("@angular/core").InputSignal<FormGroup<any>>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    /** The readings of the chosen device are being looked up (true) or were found. */
    readonly matching: import("@angular/core").OutputEmitterRef<boolean>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    get group(): FormGroup;
    get meterId(): string;
    get later(): boolean;
    /** Rated power, or what voltage and current on the nameplate make of it: tells W from kW. */
    protected get ratedKw(): number;
    protected changed(): void;
    ngOnInit(): void;
    /** The unit of the power follows the rated power, whichever comes first. */
    private guessPowerUnit;
    setMeter(value: string | {
        id: string;
    } | null): void;
    retry(): void;
    protected arrived(id: string): void;
    private wait;
    get state(): 'none' | 'loading' | 'failed' | 'empty' | 'keys';
    get missing(): ElectricalReadingField[];
    /** How the match went. */
    get note(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalStepComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ElectricalStepComponent, "st-electrical-step", never, { "form": { "alias": "form"; "required": true; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "matching": "matching"; }, never, never, false, never>;
}
