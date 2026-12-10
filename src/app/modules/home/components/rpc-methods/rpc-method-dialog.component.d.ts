import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { RpcMethod } from '@shared/models/rpc-method.models';
import * as i0 from "@angular/core";
export interface RpcMethodDialogData {
    ownerType: string;
    ownerId: string;
    /** The method to edit; none = add. */
    method?: RpcMethod;
}
/** Add or change one RPC method of a device or a device profile. */
export declare class RpcMethodDialogComponent extends DialogComponent<RpcMethodDialogComponent, RpcMethod> {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<RpcMethodDialogComponent, RpcMethod>;
    data: RpcMethodDialogData;
    private fb;
    private rpcMethodService;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly isAdd: boolean;
    form: FormGroup;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<RpcMethodDialogComponent, RpcMethod>, data: RpcMethodDialogData, fb: FormBuilder, rpcMethodService: RpcMethodService);
    cancel(): void;
    save(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RpcMethodDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RpcMethodDialogComponent, "st-rpc-method-dialog", never, {}, {}, never, never, false, never>;
}
