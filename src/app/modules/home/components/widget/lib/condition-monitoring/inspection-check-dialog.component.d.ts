import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { CheckType, EntityRef, InspectionCheck } from './inspection.models';
import * as i0 from "@angular/core";
export interface InspectionCheckDialogData {
    machine: EntityRef & {
        name: string;
    };
    /** The check to change; none for a new one. */
    check?: InspectionCheck;
    /** Names of the machine's other checks. */
    taken: string[];
}
/** One check with all it has: name, type, unit, limits or answers, and the
 *  sensor value it is filled in from. */
export declare class InspectionCheckDialogComponent extends DialogComponent<InspectionCheckDialogComponent, InspectionCheck> {
    protected store: Store<AppState>;
    protected router: Router;
    data: InspectionCheckDialogData;
    dialogRef: MatDialogRef<InspectionCheckDialogComponent, InspectionCheck>;
    readonly types: CheckType[];
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly type: import("@angular/core").WritableSignal<CheckType>;
    readonly unit: import("@angular/core").WritableSignal<string>;
    readonly min: import("@angular/core").WritableSignal<string>;
    readonly max: import("@angular/core").WritableSignal<string>;
    readonly normal: import("@angular/core").WritableSignal<string>;
    readonly abnormal: import("@angular/core").WritableSignal<string>;
    /** The sensor (or the machine) the value comes from; '' for a typed reading. */
    readonly source: import("@angular/core").WritableSignal<string>;
    readonly key: import("@angular/core").WritableSignal<string>;
    readonly sources: import("@angular/core").WritableSignal<(EntityRef & {
        name: string;
    })[]>;
    /** Values of the source; null while they load. */
    readonly keys: import("@angular/core").WritableSignal<{
        key: string;
        latest: string;
    }[]>;
    readonly limitsWrong: import("@angular/core").Signal<boolean>;
    /** What keeps the check from being saved, as a text key. */
    readonly problem: import("@angular/core").Signal<"" | "need-name" | "check-twice" | "need-limits" | "need-value" | "need-answers">;
    private readonly attributes;
    private readonly http;
    constructor(store: Store<AppState>, router: Router, data: InspectionCheckDialogData, dialogRef: MatDialogRef<InspectionCheckDialogComponent, InspectionCheck>, translate: TranslateService);
    setSource(id: string): void;
    save(): void;
    private loadKeys;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionCheckDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionCheckDialogComponent, "st-inspection-check-dialog", never, {}, {}, never, never, false, never>;
}
