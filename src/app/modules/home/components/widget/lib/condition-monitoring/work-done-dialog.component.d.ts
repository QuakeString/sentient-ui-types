import { DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { WorkOrder } from './condition-monitoring.models';
import { Repair } from './work-order.models';
import * as i0 from "@angular/core";
export interface WorkDoneDialogData {
    order: WorkOrder;
    /** Also sets the order to done. */
    complete: boolean;
}
/** Records the work done on a machine; with `complete` the order is done with it. */
export declare class WorkDoneDialogComponent extends DialogComponent<WorkDoneDialogComponent, WorkOrder> {
    protected store: Store<AppState>;
    protected router: Router;
    data: WorkDoneDialogData;
    dialogRef: MatDialogRef<WorkDoneDialogComponent, WorkOrder>;
    private translate;
    private destroyRef;
    readonly outcomes: string[];
    /** Null while the list loads. */
    readonly repairs: import("@angular/core").WritableSignal<Repair[]>;
    readonly suggested: import("@angular/core").Signal<Repair[]>;
    /** The suggested ones first. */
    readonly offered: import("@angular/core").Signal<Repair[]>;
    readonly suggestedNames: import("@angular/core").Signal<string>;
    readonly chosen: import("@angular/core").WritableSignal<ReadonlySet<string>>;
    readonly notes: import("@angular/core").WritableSignal<string>;
    readonly outcome: import("@angular/core").WritableSignal<string>;
    readonly parts: import("@angular/core").WritableSignal<string>;
    readonly downtime: import("@angular/core").WritableSignal<number>;
    readonly files: import("@angular/core").WritableSignal<File[]>;
    readonly check: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    /** There is something to record. */
    readonly ready: import("@angular/core").Signal<boolean>;
    readonly badDowntime: import("@angular/core").Signal<boolean>;
    /** Measurements from before the work, to compare with. */
    readonly measurable: boolean;
    private readonly api;
    constructor(store: Store<AppState>, router: Router, data: WorkDoneDialogData, dialogRef: MatDialogRef<WorkDoneDialogComponent, WorkOrder>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    hasUnsavedChanges(): boolean;
    toggle(id: string): void;
    save(): Promise<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkDoneDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkDoneDialogComponent, "st-work-done-dialog", never, {}, {}, never, never, false, never>;
}
