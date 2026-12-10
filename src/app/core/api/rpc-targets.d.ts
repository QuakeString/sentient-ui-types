/**
 * Where an RPC goes (owner decision, RPC routing mockup):
 *  - a device picked on the dashboard (entity selector): that device only;
 *  - one device (or a fixed device): that device;
 *  - an alias of several devices: every device that defines the method (on
 *    the device, its profile, or its gateway connector); a call that reads a
 *    value (two-way) goes to the first of them, since a read needs one answer;
 *  - nobody defines it: the first device (the editor warns, with the closest name).
 */
import { Observable } from 'rxjs';
import { IAliasController } from '@core/api/widget-api.models';
import { RpcMethodService } from '@core/http/rpc-method.service';
import { TargetDevice } from '@shared/models/widget.models';
import { EntityInfo } from '@shared/models/entity.models';
import { RpcMethodLookup, RpcTargets } from '@shared/models/rpc-method.models';
export interface RpcRouting extends RpcTargets {
    /** The alias's devices and their methods (for the editor's method list). */
    devices: EntityInfo[];
    methods: RpcMethodLookup;
    aliasName?: string;
}
/** The methods of these devices; one request per device set, reused for a minute. */
export declare const lookupRpcMethods: (service: RpcMethodService, ids: string[]) => Observable<RpcMethodLookup>;
/** Forget cached lookups (after methods were changed). */
export declare const clearRpcMethodLookups: () => void;
/**
 * Where a call of `method` goes for a widget's target device. `read`: a
 * two-way call that reads a value (one answer, so one device).
 */
export declare const resolveRpcRouting: (aliasController: IAliasController, service: RpcMethodService, targetDevice: TargetDevice, method: string, read: boolean) => Observable<RpcRouting>;
