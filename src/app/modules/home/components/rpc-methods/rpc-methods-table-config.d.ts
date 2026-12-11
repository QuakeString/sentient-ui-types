import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { EntityId } from '@shared/models/id/entity-id';
import { BaseData, HasId } from '@shared/models/base-data';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { RpcMethod } from '@shared/models/rpc-method.models';
/** A row: one method. */
export interface RpcMethodEntity extends BaseData<HasId>, Partial<Omit<RpcMethod, 'id'>> {
    methodId?: string;
    /** Gateway list: the sub-device the method goes to. */
    subDevice?: string;
}
/** What the header shows next to the title. */
export interface RpcMethodsNote {
    icon?: string;
    text: string;
    /** A link after the text (Open connector). */
    link?: {
        text: string;
        path: string;
        state: string;
    };
}
/**
 * The RPC methods tab of a device or a device profile. A gateway's list is
 * read-only, one row per method: the gateway's own commands, its
 * connectors' and its sub-devices' (sent to that sub-device).
 */
export declare class RpcMethodsTableConfig extends EntityTableConfig<RpcMethodEntity> {
    private rpcMethodService;
    private translate;
    private dialog;
    ownerId: EntityId;
    private readOnly;
    /** A gateway: its list is read-only (from the connectors and the gateway itself). */
    private gateway;
    readonly note: import("@angular/core").WritableSignal<RpcMethodsNote>;
    readonly isProfile: boolean;
    /** Gateway: connectors that define no methods (said under the table). */
    readonly emptyConnectors: import("@angular/core").WritableSignal<string[]>;
    private list;
    constructor(rpcMethodService: RpcMethodService, translate: TranslateService, dialog: MatDialog, ownerId: EntityId, readOnly: boolean, 
    /** A gateway: its list is read-only (from the connectors and the gateway itself). */
    gateway?: boolean);
    private formatTimeout;
    /** Where a method comes from, as plain text: This device, the profile's or connector's name, Gateway, sub-device · connector. */
    private sourceText;
    private row;
    private fetch;
    /**
     * The gateway's read-only list, one row per method: its own, those added on
     * it, its connectors' and its sub-devices' (From says which sub-device and
     * connector). Connectors that define no methods are said under the table.
     */
    private gatewayRows;
    private updateNote;
    /** Add or change one of the device's (or profile's) own methods. */
    private openDialog;
}
