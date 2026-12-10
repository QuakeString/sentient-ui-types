import { ChangeDetectorRef, EventEmitter, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { IAliasController } from '@core/api/widget-api.models';
import { TargetDevice } from '@shared/models/widget.models';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { RpcMethod } from '@shared/models/rpc-method.models';
import * as i0 from "@angular/core";
interface MethodGroup {
    label: string;
    methods: RpcMethod[];
}
/**
 * The Method field of an Execute RPC action: the methods the widget's devices
 * define (grouped by device and where they come from), and under it where
 * the call will go (rpc-targets.ts), with a warning and the closest name when
 * no device defines the method.
 */
export declare class RpcMethodFieldComponent implements OnInit, OnChanges {
    private rpcMethodService;
    private translate;
    private cd;
    control: UntypedFormControl;
    aliasController: IAliasController;
    targetDevice: TargetDevice;
    /** A call that reads a value (two-way): it goes to one device. */
    read: boolean;
    appearance: 'outline' | 'fill';
    /** The label inside the field (none: the row has its own title). */
    label: string | null;
    /**
     * A method was picked from the list: it and the method the field held
     * before (when either is defined by a device), so the host can fill in the
     * parameters from its template without overwriting the user's own.
     */
    picked: EventEmitter<{
        method: RpcMethod;
        previous: RpcMethod | null;
    }>;
    /** The method name when the field was entered or last picked. */
    private before;
    groups: MethodGroup[];
    filtered: MethodGroup[];
    /** Where the call goes, as HTML (names in bold), and whether it is a warning. */
    route: {
        html: string;
        warn: boolean;
        closest?: string;
    } | null;
    private refresh$;
    private destroyRef;
    constructor(rpcMethodService: RpcMethodService, translate: TranslateService, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    onFocus(): void;
    onPicked(name: string): void;
    useClosest(): void;
    private groupsOf;
    private applyFilter;
    private routeOf;
    static ɵfac: i0.ɵɵFactoryDeclaration<RpcMethodFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RpcMethodFieldComponent, "st-rpc-method-field", never, { "control": { "alias": "control"; "required": false; }; "aliasController": { "alias": "aliasController"; "required": false; }; "targetDevice": { "alias": "targetDevice"; "required": false; }; "read": { "alias": "read"; "required": false; }; "appearance": { "alias": "appearance"; "required": false; }; "label": { "alias": "label"; "required": false; }; }, { "picked": "picked"; }, never, never, false, never>;
}
export {};
