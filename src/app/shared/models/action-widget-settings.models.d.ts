import { AttributeScope } from '@shared/models/telemetry/telemetry.models';
import { widgetType } from '@shared/models/widget.models';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { TbFunction } from '@shared/models/js-function.models';
export declare enum GetValueAction {
    DO_NOTHING = "DO_NOTHING",
    EXECUTE_RPC = "EXECUTE_RPC",
    GET_ATTRIBUTE = "GET_ATTRIBUTE",
    GET_TIME_SERIES = "GET_TIME_SERIES",
    GET_ALARM_STATUS = "GET_ALARM_STATUS",
    GET_DASHBOARD_STATE = "GET_DASHBOARD_STATE",
    GET_DASHBOARD_STATE_OBJECT = "GET_DASHBOARD_STATE_OBJECT"
}
export declare const getValueActions: GetValueAction[];
export declare const getValueActionsByWidgetType: (type: widgetType) => GetValueAction[];
export declare const getValueActionTranslations: Map<GetValueAction, string>;
export interface RpcSettings {
    method: string;
    requestTimeout: number;
    requestPersistent: boolean;
    persistentPollingInterval: number;
}
export interface AlarmStatusSettings {
    severityList: Array<AlarmSeverity>;
    typeList: Array<string>;
}
export interface TelemetryValueSettings {
    key: string;
    keys?: string[];
    aliases?: {
        [key: string]: string;
    };
}
/** The keys a Get value reads: `keys` when set, else the single `key`. */
export declare const telemetryValueKeys: (settings: TelemetryValueSettings) => string[];
/** The name a key has in the converter's `data`: its alias, else the key. */
export declare const telemetryValueName: (settings: TelemetryValueSettings, key: string) => string;
export interface GetAttributeValueSettings extends TelemetryValueSettings {
    scope: AttributeScope | null;
}
export interface SetAttributeValueSettings extends TelemetryValueSettings {
    scope: AttributeScope.SERVER_SCOPE | AttributeScope.SHARED_SCOPE;
}
export declare enum DataToValueType {
    NONE = "NONE",
    FUNCTION = "FUNCTION"
}
export interface DataToValueSettings {
    type: DataToValueType;
    dataToValueFunction: TbFunction;
    compareToValue?: any;
}
export interface ValueActionSettings {
    actionLabel?: string;
}
/** Short source names for the Sources list ("Source: Time series"). */
export declare const getValueActionSourceTranslations: Map<GetValueAction, string>;
/** One more place a Get value reads from (see GetValueSettings.additionalSources). */
export interface GetValueSource {
    action: GetValueAction;
    executeRpc?: RpcSettings;
    getAttribute?: GetAttributeValueSettings;
    getTimeSeries?: TelemetryValueSettings;
    getAlarmStatus?: AlarmStatusSettings;
}
/** Actions that can be read together with others (Sources 2..N, and source 1 when there are more). */
export declare const getValueSourceActions: GetValueAction[];
/** The name a key-less source has in `data`. */
export declare const getValueSourceDataName: (action: GetValueAction) => string;
/** The names a source puts in `data`, in order (keys by alias, or one fixed name). */
export declare const getValueSourceNames: (source: GetValueSource) => {
    key: string;
    name: string;
}[];
/** A part of a key name that a value object can't hold without hiding a built-in member (data.x.toString). */
export declare const isObjectMemberName: (part: string) => boolean;
export interface ConverterArgs {
    /** Extra argument names after `data`, in order. */
    names: string[];
    /** Their values for one `data`. */
    values: (data: any) => any[];
}
/**
 * Keys as arguments of a converter function, beside `data`: a key (or its
 * alias) that is a plain name is an argument holding its value (pri_v_1); a
 * name with dots gives its first part, an object down to the value
 * (FURNACE_DB12.furnace.run). `single`: `data` is that one key's value itself;
 * else `data` is {name: value}. Names that aren't identifiers, are reserved
 * (`data`, `Math`, keywords, `extraReserved` such as module aliases) or clash
 * are left out; data['name'] reads them.
 */
export declare const converterArgs: (names: string[], single: boolean, extraReserved?: string[]) => ConverterArgs;
/** The names a Get value hands its converter, and whether `data` is one key's value (not {name: value}). */
export declare const converterNames: (settings: GetValueSettings<any>) => {
    names: string[];
    single: boolean;
};
export interface GetValueSettings<V> extends ValueActionSettings, GetValueSource {
    action: GetValueAction;
    defaultValue: V;
    executeRpc?: RpcSettings;
    getAttribute: GetAttributeValueSettings;
    getTimeSeries: TelemetryValueSettings;
    getAlarmStatus: AlarmStatusSettings;
    dataToValue: DataToValueSettings;
    additionalSources?: GetValueSource[];
}
/** Every source of a Get value: the top level first, then additionalSources. */
export declare const getValueSources: (settings: GetValueSettings<any>) => GetValueSource[];
export declare enum SetValueAction {
    DO_NOTHING = "DO_NOTHING",
    EXECUTE_RPC = "EXECUTE_RPC",
    SET_ATTRIBUTE = "SET_ATTRIBUTE",
    ADD_TIME_SERIES = "ADD_TIME_SERIES",
    WAIT = "WAIT"
}
export declare const setValueActions: SetValueAction[];
export declare const setValueActionsByWidgetType: (type: widgetType) => SetValueAction[];
export declare const setValueActionTranslations: Map<SetValueAction, string>;
export declare enum ValueToDataType {
    VALUE = "VALUE",
    CONSTANT = "CONSTANT",
    FUNCTION = "FUNCTION",
    NONE = "NONE"
}
export interface ValueToDataSettings {
    type: ValueToDataType;
    constantValue: any;
    valueToDataFunction: TbFunction;
}
export interface WaitSettings {
    delayMs: number;
}
/** One action of a write. The top level of SetValueSettings is action 1. */
export interface SetValueActionStep {
    action: SetValueAction;
    executeRpc: RpcSettings;
    setAttribute: SetAttributeValueSettings;
    putTimeSeries: TelemetryValueSettings;
    valueToData: ValueToDataSettings;
    wait?: WaitSettings;
}
export interface SetValueSettings extends ValueActionSettings, SetValueActionStep {
    additionalActions?: SetValueActionStep[];
}
export declare const defaultWaitDelayMs = 500;
/** Every action of a write, action 1 first. */
export declare const setValueActionSteps: (settings: SetValueSettings) => SetValueActionStep[];
/** True when the write does something (any action other than Do nothing / Wait). */
export declare const hasSetValueAction: (settings: SetValueSettings) => boolean;
