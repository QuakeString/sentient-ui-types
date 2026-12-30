import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { WorkOrder, WorkOrderPriority } from './condition-monitoring.models';
import { PickedPerson } from './work-order-person.component';
import { WorkOrderUser } from './work-order.models';
import * as i0 from "@angular/core";
export interface NewWorkOrderDialogData {
    /** The machines to choose from. */
    machines: {
        entityType: string;
        id: string;
        name: string;
    }[];
    machineId?: string | null;
    title?: string;
    description?: string;
    dueTime?: number;
}
/** Raises a work order. Closes with the new order. */
export declare class NewWorkOrderDialogComponent extends DialogComponent<NewWorkOrderDialogComponent, WorkOrder> {
    protected store: Store<AppState>;
    protected router: Router;
    data: NewWorkOrderDialogData;
    dialogRef: MatDialogRef<NewWorkOrderDialogComponent, WorkOrder>;
    private translate;
    private http;
    readonly priorities: WorkOrderPriority[];
    readonly machineId: import("@angular/core").WritableSignal<string>;
    readonly machine: import("@angular/core").Signal<{
        entityType: string;
        id: string;
        name: string;
    }>;
    readonly title: import("@angular/core").WritableSignal<string>;
    readonly description: import("@angular/core").WritableSignal<string>;
    readonly priority: import("@angular/core").WritableSignal<WorkOrderPriority>;
    /** Empty: due as the routing says. */
    readonly due: import("@angular/core").WritableSignal<number>;
    readonly team: import("@angular/core").WritableSignal<string>;
    readonly assignee: import("@angular/core").WritableSignal<WorkOrderUser>;
    readonly files: import("@angular/core").WritableSignal<File[]>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly ready: import("@angular/core").Signal<boolean>;
    constructor(store: Store<AppState>, router: Router, data: NewWorkOrderDialogData, dialogRef: MatDialogRef<NewWorkOrderDialogComponent, WorkOrder>, translate: TranslateService, http: HttpClient);
    hasUnsavedChanges(): boolean;
    /** Who can be assigned depends on the machine. */
    setMachine(id: string): void;
    setAssignee(person: PickedPerson): void;
    create(): Promise<void>;
    /** The order stands even when one of its files fails. */
    private sendFiles;
    static ɵfac: i0.ɵɵFactoryDeclaration<NewWorkOrderDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NewWorkOrderDialogComponent, "st-new-work-order-dialog", never, {}, {}, never, never, false, never>;
}
