import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityId } from '@shared/models/id/entity-id';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { RpcMethodsTableConfig } from './rpc-methods-table-config';
import * as i0 from "@angular/core";
/** The RPC methods tab of a device (also a gateway and a gateway sub-device) or a device profile. */
export declare class RpcMethodsTableComponent {
    private rpcMethodService;
    private translate;
    private dialog;
    private store;
    readonly active: import("@angular/core").InputSignal<boolean>;
    readonly entityId: import("@angular/core").InputSignal<EntityId>;
    /** The device is a gateway (its list is read-only). */
    readonly gateway: import("@angular/core").InputSignal<boolean>;
    readonly config: import("@angular/core").WritableSignal<RpcMethodsTableConfig>;
    constructor(rpcMethodService: RpcMethodService, translate: TranslateService, dialog: MatDialog, store: Store<AppState>);
    static ɵfac: i0.ɵɵFactoryDeclaration<RpcMethodsTableComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RpcMethodsTableComponent, "st-rpc-methods-table", never, { "active": { "alias": "active"; "required": false; "isSignal": true; }; "entityId": { "alias": "entityId"; "required": false; "isSignal": true; }; "gateway": { "alias": "gateway"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
