import { AttributeData, TelemetryType } from '@shared/models/telemetry/telemetry.models';
import { WidgetContext } from '@home/models/widget-component.models';
import { Observable, Observer } from 'rxjs';
import { AfterViewInit, ChangeDetectorRef, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import { DataToValueSettings, GetAttributeValueSettings, GetValueSettings, SetValueSettings, TelemetryValueSettings, ValueActionSettings, ValueToDataSettings } from '@shared/models/action-widget-settings.models';
import { ValueType } from '@shared/models/constants';
import { EntityId } from '@shared/models/id/entity-id';
import { HttpClient } from '@angular/common/http';
import { StateObject } from '@core/api/widget-api.models';
import { PlannedWrite } from '@shared/models/critical-parameter.models';
import { WriteTarget } from '@home/components/widget/widget-write-gate';
import { EntityKeyType } from '@shared/models/query/query.models';
import * as i0 from "@angular/core";
export declare abstract class BasicActionWidgetComponent implements OnInit, OnDestroy, AfterViewInit {
    protected cd: ChangeDetectorRef;
    ctx: WidgetContext;
    widgetTitlePanel: TemplateRef<any>;
    private loadingSubject;
    private releaseFirstLoad;
    private valueGetters;
    private valueActions;
    /**
     * Whether the current user may actuate the device. Centralized RBAC gate for
     * ALL control widgets: every write goes through {@link updateValue}, which is
     * blocked at runtime when this is false. Derived from the platform
     * `DEVICE:WRITE` generic permission and kept live via `permissionsChanged$`.
     */
    protected canWrite: boolean;
    private permissionService;
    private permissionSub;
    loading$: Observable<boolean>;
    protected constructor(cd: ChangeDetectorRef);
    ngOnInit(): void;
    /** Recompute device-write permission. */
    protected applyWritePermission(): void;
    /** Hook for subclasses to react when the user's write permission changes at runtime. */
    protected onWritePermissionChanged(): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    onInit(): void;
    clearError(): void;
    protected createValueGetter<V>(getValueSettings: GetValueSettings<V>, valueType: ValueType, valueObserver?: Partial<Observer<V>>): ValueGetter<V>;
    protected createValueSetter<V>(setValueSettings: SetValueSettings): ValueSetter<V>;
    private onError;
    protected updateValue<V>(valueSetter: ValueSetter<V>, value: V, setValueObserver?: Partial<Observer<void>>): void;
    private runValueSetter;
    static ɵfac: i0.ɵɵFactoryDeclaration<BasicActionWidgetComponent, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<BasicActionWidgetComponent, never, never, { "ctx": { "alias": "ctx"; "required": false; }; "widgetTitlePanel": { "alias": "widgetTitlePanel"; "required": false; }; }, {}, never, never, true, never>;
}
/**
 * Key names with dots (S7 tags like DB.FIELD) also as paths: data.DB.FIELD
 * reads the same value as data['DB.FIELD']. The paths are not enumerable,
 * so Object.keys and JSON still list the names only. A path whose first part
 * is a name of its own (keys "A" and "A.B") is left out (say once); the
 * bracket form works for it.
 */
export declare const withKeyPaths: (data: any) => any;
export declare class DataToValueConverter<V> {
    private http;
    private settings;
    private valueType;
    /** Shown when the converter function fails and there is no earlier result. */
    private fallbackValue;
    /** Told once per distinct error on the page. */
    private onConvertError?;
    /** The key names (or aliases) the function also gets as arguments; read on first use. */
    private argNames?;
    private readonly compareToValue;
    private compiled$;
    private args;
    /** The last value the function returned, kept on screen when a later call fails. */
    private lastGood;
    constructor(http: HttpClient, settings: DataToValueSettings, valueType: ValueType, 
    /** Shown when the converter function fails and there is no earlier result. */
    fallbackValue?: V, 
    /** Told once per distinct error on the page. */
    onConvertError?: (message: string) => void, 
    /** The key names (or aliases) the function also gets as arguments; read on first use. */
    argNames?: () => {
        names: string[];
        single: boolean;
    });
    /** Compiled once, with `data` and the keys' names as arguments. */
    private compiledFunction;
    dataToValue(data: any): Observable<V>;
    private lastError;
    private reportError;
}
export declare abstract class ValueAction {
    protected ctx: WidgetContext;
    protected settings: ValueActionSettings;
    protected constructor(ctx: WidgetContext, settings: ValueActionSettings);
    protected handleError(err: any): Error;
    destroy(): void;
}
export declare abstract class ValueGetter<V> extends ValueAction {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    static fromSettings<V>(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean): ValueGetter<V>;
    private readonly dataConverter;
    private getValueSubscription;
    protected constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    getValue(): Observable<V>;
    destroy(): void;
    /** The data this getter reads, before conversion (live: one emission per change). */
    rawData$(): Observable<any>;
    protected abstract doGetValue(): Observable<any>;
}
/**
 * A Get value that reads several sources at once (time series, attributes,
 * alarm status, dashboard state). Each source is read live as on its own; the
 * converter gets one `data` object with every key by name (or alias) and runs
 * again whenever any source changes. Until every key has a value, the widget
 * shows the setting's default value.
 */
export declare class MultiSourceValueGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    private readonly sources;
    private readonly getters;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<any>;
    /** A source's raw data as {name: value} (name = alias, key, or alarm / state). */
    private named;
    destroy(): void;
}
export declare class ValueToDataConverter<V> {
    private http;
    private settings;
    private readonly constantValue;
    private readonly valueToDataFunction$;
    constructor(http: HttpClient, settings: ValueToDataSettings);
    valueToData(value: V): Observable<any>;
}
export declare abstract class ValueSetter<V> extends ValueAction {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    static fromSettings<V>(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean): ValueSetter<V>;
    private readonly valueToDataConverter;
    protected constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    setValue(value: V): Observable<any>;
    /**
     * One prompt per click: the widget's protection merged with the critical
     * parameters of what this click writes. Refused: errors with WriteCancelledError.
     */
    protected guardedSet(value: V, write: () => Observable<any>): Observable<any>;
    /**
     * The entity this click writes to, for the prompt: undefined for the
     * widget's own entity (or when the writes go to several).
     */
    writeTarget(): Observable<WriteTarget | undefined>;
    /** The write itself, with the raw error (a multi-action write words its own message). */
    setValueUnwrapped(value: V): Observable<any>;
    convertValue(value: V): Observable<any>;
    /** What this click would write (key, kind, converted value), for the critical-parameter check. */
    plannedWrites(_value: V): Observable<PlannedWrite[]>;
    protected abstract doSetValue(data: any): Observable<any>;
}
export declare class DefaultValueGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    private readonly defaultValue;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<V>;
}
export declare class ExecuteRpcValueGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    private readonly executeRpcSettings;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<V>;
}
export declare abstract class TelemetryValueGetter<V, S extends TelemetryValueSettings> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    protected targetEntityId: EntityId;
    private telemetrySubscribers;
    protected constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<V>;
    /** TIME_SERIES or ATTRIBUTE: the kind of key, to find the entity that has it. */
    protected keyType(): EntityKeyType;
    private subscribeForTelemetryValue;
    protected scope(): TelemetryType;
    protected abstract getTelemetryValueSettings(): S;
    destroy(): void;
}
export declare class AttributeValueGetter<V> extends TelemetryValueGetter<V, GetAttributeValueSettings> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected getTelemetryValueSettings(): GetAttributeValueSettings;
    protected scope(): TelemetryType;
}
export declare class TimeSeriesValueGetter<V> extends TelemetryValueGetter<V, TelemetryValueSettings> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected getTelemetryValueSettings(): TelemetryValueSettings;
    protected keyType(): EntityKeyType;
}
export declare class AlarmStatusValueGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    protected targetEntityId: EntityId;
    private telemetrySubscriber;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<boolean>;
    private subscribeForTelemetryValue;
    destroy(): void;
}
export declare class DashboardStateGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<string>;
}
export declare class DashboardStateWithParamsGetter<V> extends ValueGetter<V> {
    protected ctx: WidgetContext;
    protected settings: GetValueSettings<V>;
    protected valueType: ValueType;
    protected valueObserver: Partial<Observer<V>>;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: GetValueSettings<V>, valueType: ValueType, valueObserver: Partial<Observer<V>>, simulated: boolean);
    protected doGetValue(): Observable<StateObject>;
}
export declare class DoNothingValueSetter<V> extends ValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    setValue(_value: V): Observable<any>;
    protected doSetValue(_data: any): Observable<any>;
}
export declare class WaitValueSetter<V> extends ValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    setValue(_value: V): Observable<any>;
    setValueUnwrapped(_value: V): Observable<any>;
    protected doSetValue(_data: any): Observable<any>;
}
/**
 * Several actions for one write (one entered value / one click), run in list
 * order. Neighbouring attribute writes of the same scope — and neighbouring
 * time-series writes — go in ONE save, so the device gets the keys in one
 * update message. RPCs and waits run one at a time. The first failure stops
 * the rest; actions already done stay done.
 */
export declare class MultiActionValueSetter<V> extends ValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    private readonly steps;
    private readonly total;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    setValue(value: V): Observable<any>;
    setValueUnwrapped(value: V): Observable<any>;
    protected doSetValue(_data: any): Observable<any>;
    plannedWrites(value: V): Observable<PlannedWrite[]>;
    writeTarget(): Observable<WriteTarget | undefined>;
    private groups;
    private batchKey;
    private runGroup;
    private stepName;
}
export declare class ExecuteRpcValueSetter<V> extends ValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    private readonly executeRpcSettings;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    plannedWrites(value: V): Observable<PlannedWrite[]>;
    /**
     * The devices this call goes to, for the prompt: on an alias of several
     * devices, every one that defines the method (rpc-targets.ts). Several: the
     * first one carries the names of all, and the others are remembered too, so
     * their requests don't ask again.
     */
    writeTarget(): Observable<WriteTarget | undefined>;
    protected doSetValue(data: any): Observable<any>;
}
export declare abstract class TelemetryValueSetter<V> extends ValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    protected targetEntityId: EntityId;
    protected constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    protected doSetValue(data: any): Observable<V>;
    /**
     * One save for several setters of the same kind (and scope): each converts
     * the value, then all keys of one entity go to it together (with an alias
     * of several entities the keys may belong to different ones).
     */
    saveBatch(setters: TelemetryValueSetter<V>[], value: V): Observable<any>;
    writeTarget(): Observable<WriteTarget | undefined>;
    /** The entity this key is written to (see resolveKeyTargets). */
    resolveTarget(): Observable<EntityId>;
    private checkTarget;
    private validated;
    abstract telemetryKey(): string;
    protected keyType(): EntityKeyType;
    protected abstract saveEntries(entityId: EntityId, entries: Array<AttributeData>): Observable<any>;
    protected scope(): TelemetryType;
}
export declare class AttributeValueSetter<V> extends TelemetryValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    private readonly setAttributeValueSettings;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    telemetryKey(): string;
    plannedWrites(value: V): Observable<PlannedWrite[]>;
    protected saveEntries(entityId: EntityId, attributes: Array<AttributeData>): Observable<any>;
    protected scope(): TelemetryType;
}
export declare class TimeSeriesValueSetter<V> extends TelemetryValueSetter<V> {
    protected ctx: WidgetContext;
    protected settings: SetValueSettings;
    protected simulated: boolean;
    private readonly putTimeSeriesValueSettings;
    constructor(ctx: WidgetContext, settings: SetValueSettings, simulated: boolean);
    telemetryKey(): string;
    plannedWrites(value: V): Observable<PlannedWrite[]>;
    protected keyType(): EntityKeyType;
    protected saveEntries(entityId: EntityId, timeSeries: Array<AttributeData>): Observable<any>;
}
