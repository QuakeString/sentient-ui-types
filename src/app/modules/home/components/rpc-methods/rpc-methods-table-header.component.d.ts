import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityTableHeaderComponent } from '@home/components/entity/entity-table-header.component';
import type { RpcMethodEntity, RpcMethodsTableConfig } from './rpc-methods-table-config';
import * as i0 from "@angular/core";
/**
 * Next to the RPC methods title: where the list comes from (profile, connector,
 * read-only gateway) and, on a gateway, its connectors that define no methods.
 */
export declare class RpcMethodsTableHeaderComponent extends EntityTableHeaderComponent<RpcMethodEntity> {
    protected store: Store<AppState>;
    constructor(store: Store<AppState>);
    get config(): RpcMethodsTableConfig;
    static ɵfac: i0.ɵɵFactoryDeclaration<RpcMethodsTableHeaderComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RpcMethodsTableHeaderComponent, "st-rpc-methods-table-header", never, {}, {}, never, never, false, never>;
}
