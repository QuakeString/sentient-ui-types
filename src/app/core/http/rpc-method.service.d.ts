import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RequestConfig } from './http-utils';
import { RpcMethod, RpcMethodList, RpcMethodLookup } from '@shared/models/rpc-method.models';
import * as i0 from "@angular/core";
/** RPC methods of devices and device profiles. */
export declare class RpcMethodService {
    private http;
    constructor(http: HttpClient);
    getMethods(ownerType: string, ownerId: string, config?: RequestConfig): Observable<RpcMethodList>;
    saveMethod(ownerType: string, ownerId: string, method: Partial<RpcMethod>, config?: RequestConfig): Observable<RpcMethod>;
    deleteMethod(id: string, config?: RequestConfig): Observable<void>;
    /** The methods of several devices at once (the ones the user may read). */
    lookup(deviceIds: string[], config?: RequestConfig): Observable<RpcMethodLookup>;
    static ɵfac: i0.ɵɵFactoryDeclaration<RpcMethodService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
