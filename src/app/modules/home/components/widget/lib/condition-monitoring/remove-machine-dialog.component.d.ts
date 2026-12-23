import { DestroyRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { EntityId } from '@shared/models/id/entity-id';
import * as i0 from "@angular/core";
export interface RemoveMachineDialogData {
    machine: EntityId;
    name: string;
    /** Sensors that become free. */
    sensors: number;
    /** The user may delete assets. */
    canDelete: boolean;
}
/** Remove from monitoring: says what goes and what stays, then does it. */
export declare class RemoveMachineDialogComponent extends DialogComponent<RemoveMachineDialogComponent, boolean> {
    protected store: Store<AppState>;
    protected router: Router;
    data: RemoveMachineDialogData;
    dialogRef: MatDialogRef<RemoveMachineDialogComponent, boolean>;
    private translate;
    private destroyRef;
    readonly deleteAsset: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly isAsset: boolean;
    private readonly api;
    constructor(store: Store<AppState>, router: Router, data: RemoveMachineDialogData, dialogRef: MatDialogRef<RemoveMachineDialogComponent, boolean>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    /** Asks before closing while the server is at it. */
    hasUnsavedChanges(): boolean;
    cancel(): void;
    remove(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RemoveMachineDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RemoveMachineDialogComponent, "st-remove-machine-dialog", never, {}, {}, never, never, false, never>;
}
