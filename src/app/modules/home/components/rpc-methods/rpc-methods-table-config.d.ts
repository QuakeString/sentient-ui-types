import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { EntityId } from '@shared/models/id/entity-id';
import { BaseData, HasId } from '@shared/models/base-data';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { RpcMethod } from '@shared/models/rpc-method.models';
/** A row: a method, or (gateway) a group heading. */
export interface RpcMethodEntity extends BaseData<HasId>, Partial<Omit<RpcMethod, 'id'>> {
    methodId?: string;
    /** A group heading row (gateway list): its label and kind. */
    group?: {
        label: string;
        chip?: string;
        chipKind?: string;
        count?: number;
        hint?: string;
        key?: string;
        collapsed?: boolean;
    };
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
 * read-only and grouped: the gateway's own commands, its connectors' and,
 * per sub-device, what its connector defines (sent to that sub-device).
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
    private list;
    /** Sub-device groups the user folded (gateway list). */
    private folded;
    private foldedInit;
    constructor(rpcMethodService: RpcMethodService, translate: TranslateService, dialog: MatDialog, ownerId: EntityId, readOnly: boolean, 
    /** A gateway: its list is read-only (from the connectors and the gateway itself). */
    gateway?: boolean);
    private formatTimeout;
    private sourceChip;
    private row;
    private group;
    private fetch;
    /** The gateway's grouped, read-only list, filtered by the search text; group order kept. */
    private gatewayRows;
    private updateNote;
    /** Add or change one of the device's (or profile's) own methods. */
    private openDialog;
}
