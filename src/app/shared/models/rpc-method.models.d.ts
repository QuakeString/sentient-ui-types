/**
 * RPC methods: what a device can be asked to do. A device's list is its own
 * methods, its device profile's, and (gateway and gateway sub-devices) what
 * the gateway's connector configuration defines. Widgets use them to tell
 * which devices of an alias an RPC goes to (AliasController.resolveRpcTargets).
 */
export type RpcMethodSource = 'DEVICE' | 'PROFILE' | 'GATEWAY' | 'CONNECTOR';
export interface RpcMethod {
    /** An own method's id (none for one from a profile, gateway or connector). */
    id?: string;
    method: string;
    timeoutMs?: number | null;
    persistent?: boolean;
    /** JSON text, e.g. {"feeder": 2}. */
    paramsTemplate?: string | null;
    description?: string | null;
    source: RpcMethodSource;
    /** The profile's or the connector's name. */
    sourceName?: string | null;
}
export interface RpcSubDevice {
    deviceId?: string | null;
    deviceName: string;
    connector: string;
    methods: RpcMethod[];
}
/** GET /api/rpcMethods/{ownerType}/{ownerId} */
export interface RpcMethodList {
    methods: RpcMethod[];
    /** Device: its profile. */
    profile?: {
        id: string;
        name: string;
    } | null;
    /** Device profile: how many devices have it. */
    usedBy?: number;
    /** Device: it is a gateway. */
    gateway?: boolean;
    /** Gateway: connector-level methods and the sub-devices' methods. */
    connectorMethods?: RpcMethod[];
    subDevices?: RpcSubDevice[];
    /** Gateway: every connector (name, type), also those without methods. */
    connectors?: Array<{
        name: string;
        type?: string;
    }>;
    /** Gateway sub-device: its gateway and connector. */
    connector?: {
        gatewayId: string;
        gatewayName?: string;
        name?: string;
    } | null;
}
/** Device id → its methods (POST /api/rpcMethods/lookup). */
export type RpcMethodLookup = Record<string, RpcMethod[]>;
/** Where a call goes and why, for the widget editor and the protection prompt. */
export interface RpcTargets {
    /** Devices the call goes to, in alias order. */
    targets: Array<{
        id: string;
        name: string;
        source?: RpcMethodSource;
        sourceName?: string | null;
    }>;
    /** How many devices the alias has. */
    aliasSize: number;
    /** Nobody defines the method: it goes to the first device. */
    undefinedMethod: boolean;
    /** A device was picked on the dashboard (entity selector): only that one. */
    picked?: boolean;
    /** Closest method name a device defines, when none defines this one. */
    closest?: string | null;
}
/** Levenshtein distance, for "did you mean". */
export declare const editDistance: (a: string, b: string) => number;
/** The defined method closest to a name (case-insensitive), or null when nothing is close. */
export declare const closestMethod: (name: string, methods: string[]) => string | null;
