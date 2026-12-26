import { EntityType } from '@shared/models/entity-type.models';
import { AggregationParams, AggregationType } from '../time/time.models';
import { Observable } from 'rxjs';
import { EntityId } from '@shared/models/id/entity-id';
import { NgZone } from '@angular/core';
import { AlarmCountQuery, AlarmData, AlarmDataQuery, EntityCountQuery, EntityData, EntityDataQuery, EntityFilter, EntityKey, TsValue } from '@shared/models/query/query.models';
import { PageData } from '@shared/models/page/page-data';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { CmdWrapper, WsService, WsSubscriber } from '@shared/models/websocket/websocket.models';
import { TelemetryWebsocketService } from '@core/ws/telemetry-websocket.service';
import { Notification, NotificationType } from '@shared/models/notification.models';
import { WebsocketService } from '@core/ws/websocket.service';
export declare const NOT_SUPPORTED = "Not supported!";
export declare enum DataKeyType {
    timeseries = "timeseries",
    attribute = "attribute",
    function = "function",
    alarm = "alarm",
    entityField = "entityField",
    count = "count"
}
export declare enum LatestTelemetry {
    LATEST_TELEMETRY = "LATEST_TELEMETRY"
}
export declare enum AttributeScope {
    CLIENT_SCOPE = "CLIENT_SCOPE",
    SERVER_SCOPE = "SERVER_SCOPE",
    SHARED_SCOPE = "SHARED_SCOPE"
}
export declare enum TimeseriesDeleteStrategy {
    DELETE_ALL_DATA = "DELETE_ALL_DATA",
    DELETE_ALL_DATA_EXCEPT_LATEST_VALUE = "DELETE_ALL_DATA_EXCEPT_LATEST_VALUE",
    DELETE_LATEST_VALUE = "DELETE_LATEST_VALUE",
    DELETE_ALL_DATA_FOR_TIME_PERIOD = "DELETE_ALL_DATA_FOR_TIME_PERIOD"
}
export type TelemetryType = LatestTelemetry | AttributeScope;
export declare const toTelemetryType: (val: string) => TelemetryType;
export declare const telemetryTypeTranslations: Map<TelemetryType, string>;
export declare const telemetryTypeTranslationsShort: Map<TelemetryType, string>;
export declare const isClientSideTelemetryType: Map<TelemetryType, boolean>;
export declare const timeseriesDeleteStrategyTranslations: Map<TimeseriesDeleteStrategy, string>;
export interface AttributeData {
    lastUpdateTs?: number;
    key: string;
    value: any;
}
export interface TimeseriesData {
    [key: string]: Array<TsValue>;
}
export declare enum DataSortOrder {
    ASC = "ASC",
    DESC = "DESC"
}
export declare enum WsCmdType {
    AUTH = "AUTH",
    ATTRIBUTES = "ATTRIBUTES",
    TIMESERIES = "TIMESERIES",
    TIMESERIES_HISTORY = "TIMESERIES_HISTORY",
    ENTITY_DATA = "ENTITY_DATA",
    ENTITY_COUNT = "ENTITY_COUNT",
    ALARM_DATA = "ALARM_DATA",
    ALARM_COUNT = "ALARM_COUNT",
    ALARM_STATUS = "ALARM_STATUS",
    NOTIFICATIONS = "NOTIFICATIONS",
    NOTIFICATIONS_COUNT = "NOTIFICATIONS_COUNT",
    MARK_NOTIFICATIONS_AS_READ = "MARK_NOTIFICATIONS_AS_READ",
    MARK_ALL_NOTIFICATIONS_AS_READ = "MARK_ALL_NOTIFICATIONS_AS_READ",
    RECIPE = "RECIPE",
    ALARM_CHANGES = "ALARM_CHANGES",
    ALARM_DATA_UNSUBSCRIBE = "ALARM_DATA_UNSUBSCRIBE",
    ALARM_COUNT_UNSUBSCRIBE = "ALARM_COUNT_UNSUBSCRIBE",
    ALARM_STATUS_UNSUBSCRIBE = "ALARM_STATUS_UNSUBSCRIBE",
    ALARM_CHANGES_UNSUBSCRIBE = "ALARM_CHANGES_UNSUBSCRIBE",
    ENTITY_DATA_UNSUBSCRIBE = "ENTITY_DATA_UNSUBSCRIBE",
    ENTITY_COUNT_UNSUBSCRIBE = "ENTITY_COUNT_UNSUBSCRIBE",
    NOTIFICATIONS_UNSUBSCRIBE = "NOTIFICATIONS_UNSUBSCRIBE",
    RECIPE_UNSUBSCRIBE = "RECIPE_UNSUBSCRIBE"
}
export interface WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export interface AuthWsCmd {
    authCmd: AuthCmd;
}
export interface TelemetryPluginCmd extends WebsocketCmd {
    keys: string;
}
export declare abstract class SubscriptionCmd implements TelemetryPluginCmd {
    cmdId: number;
    keys: string;
    entityType: EntityType;
    entityId: string;
    scope?: AttributeScope;
    unsubscribe: boolean;
    abstract type: WsCmdType;
}
export declare class AttributesSubscriptionCmd extends SubscriptionCmd {
    type: WsCmdType;
}
export declare enum IntervalType {
    MILLISECONDS = "MILLISECONDS",
    WEEK = "WEEK",
    WEEK_ISO = "WEEK_ISO",
    MONTH = "MONTH",
    QUARTER = "QUARTER",
    CUSTOM = "CUSTOM"
}
export declare class TimeseriesSubscriptionCmd extends SubscriptionCmd {
    startTs: number;
    timeWindow: number;
    interval: number;
    limit: number;
    agg: AggregationType;
    type: WsCmdType;
}
export declare class GetHistoryCmd implements TelemetryPluginCmd {
    cmdId: number;
    keys: string;
    entityType: EntityType;
    entityId: string;
    startTs: number;
    endTs: number;
    interval: number;
    limit: number;
    agg: AggregationType;
    type: WsCmdType;
}
export interface EntityHistoryCmd {
    keys: Array<string>;
    startTs: number;
    endTs: number;
    intervalType: IntervalType;
    interval: number;
    timeZoneId: string;
    limit: number;
    agg: AggregationType;
    fetchLatestPreviousPoint?: boolean;
    /** Tuning for computed aggregation types (DELTA, INTEGRAL, ...). */
    aggParams?: AggregationParams;
}
export interface LatestValueCmd {
    keys: Array<EntityKey>;
}
export interface TimeSeriesCmd {
    keys: Array<string>;
    startTs: number;
    timeWindow: number;
    intervalType: IntervalType;
    interval: number;
    timeZoneId: string;
    limit: number;
    agg: AggregationType;
    fetchLatestPreviousPoint?: boolean;
    /** Tuning for computed aggregation types (DELTA, INTEGRAL, ...). */
    aggParams?: AggregationParams;
}
export interface AggKey {
    id: number;
    key: string;
    agg: AggregationType;
    previousStartTs?: number;
    previousEndTs?: number;
    previousValueOnly?: boolean;
}
export interface AggEntityHistoryCmd {
    keys: Array<AggKey>;
    startTs: number;
    endTs: number;
}
export interface AggTimeSeriesCmd {
    keys: Array<AggKey>;
    startTs: number;
    timeWindow: number;
}
export declare class EntityDataCmd implements WebsocketCmd {
    cmdId: number;
    query?: EntityDataQuery;
    historyCmd?: EntityHistoryCmd;
    latestCmd?: LatestValueCmd;
    tsCmd?: TimeSeriesCmd;
    aggHistoryCmd?: AggEntityHistoryCmd;
    aggTsCmd?: AggTimeSeriesCmd;
    type: WsCmdType;
    isEmpty(): boolean;
}
export declare class EntityCountCmd implements WebsocketCmd {
    cmdId: number;
    query?: EntityCountQuery;
    type: WsCmdType;
}
export declare class AlarmDataCmd implements WebsocketCmd {
    cmdId: number;
    query?: AlarmDataQuery;
    type: WsCmdType;
    isEmpty(): boolean;
}
export declare class AlarmCountCmd implements WebsocketCmd {
    cmdId: number;
    query?: AlarmCountQuery;
    type: WsCmdType;
}
export declare class AlarmStatusCmd implements WebsocketCmd {
    cmdId: number;
    originatorId: EntityId;
    severityList?: Array<AlarmSeverity>;
    typeList?: Array<string>;
    type: WsCmdType;
}
export declare class UnreadCountSubCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class UnreadSubCmd implements WebsocketCmd {
    limit: number;
    types: Array<NotificationType>;
    cmdId: number;
    type: WsCmdType;
    constructor(limit?: number, types?: Array<NotificationType>);
}
export declare class MarkAsReadCmd implements WebsocketCmd {
    cmdId: number;
    notifications: string[];
    type: WsCmdType;
    constructor(ids: string[]);
}
export declare class MarkAllAsReadCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class EntityDataUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class EntityCountUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class AlarmDataUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class AlarmCountUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class AlarmStatusUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class UnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
/** Subscribe to recipe / recipe_data lifecycle events (Recipe Manager
 *  widget). `recipeIds` empty = all recipes the user can see. */
export declare class RecipeSubCmd implements WebsocketCmd {
    cmdId: number;
    recipeIds: string[];
    type: WsCmdType;
    constructor(recipeIds?: string[]);
}
export declare class RecipeUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
/** Subscribe to "an alarm in this list changed": all alarms the user may
 *  list, or those listed for one entity. */
export declare class AlarmChangesCmd implements WebsocketCmd {
    cmdId: number;
    entityId?: EntityId;
    type: WsCmdType;
}
export declare class AlarmChangesUnsubscribeCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType;
}
export declare class AuthCmd implements WebsocketCmd {
    cmdId: number;
    type: WsCmdType.AUTH;
    token: string;
    constructor(token: string);
}
export declare class TelemetryPluginCmdsWrapper implements CmdWrapper {
    constructor();
    cmds: Array<WebsocketCmd>;
    authCmd: AuthCmd;
    private static popCmds;
    setAuth(token: string): void;
    hasCommands(): boolean;
    hasAuth(): boolean;
    clear(): void;
    preparePublishCommands(maxCommands: number, maxBytes?: number): TelemetryPluginCmdsWrapper;
}
export type SubscriptionDataEntry = [number, any, number?];
export interface SubscriptionData {
    [key: string]: SubscriptionDataEntry[];
}
export interface IndexedSubscriptionData {
    [id: number]: SubscriptionDataEntry[];
}
export interface SubscriptionDataHolder {
    data: SubscriptionData;
}
export interface SubscriptionUpdateMsg extends SubscriptionDataHolder {
    subscriptionId: number;
    errorCode: number;
    errorMsg: string;
}
export declare enum CmdUpdateType {
    ENTITY_DATA = "ENTITY_DATA",
    ALARM_DATA = "ALARM_DATA",
    ALARM_COUNT_DATA = "ALARM_COUNT_DATA",
    ALARM_STATUS = "ALARM_STATUS",
    COUNT_DATA = "COUNT_DATA",
    NOTIFICATIONS_COUNT = "NOTIFICATIONS_COUNT",
    NOTIFICATIONS = "NOTIFICATIONS",
    RECIPE = "RECIPE",
    ALARM_CHANGES = "ALARM_CHANGES"
}
export interface CmdUpdateMsg {
    cmdId: number;
    errorCode: number;
    errorMsg: string;
    cmdUpdateType: CmdUpdateType;
}
export interface DataUpdateMsg<T> extends CmdUpdateMsg {
    data?: PageData<T>;
    update?: Array<T>;
}
export interface EntityDataUpdateMsg extends DataUpdateMsg<EntityData> {
    cmdUpdateType: CmdUpdateType.ENTITY_DATA;
}
/** One device push encoded once for every entity-data subscription that
 *  received the same values (packed sessions only): a latest-values table
 *  per bucket and/or a timeseries table (points per key) and, per
 *  subscription, the keys it gets. Expanded by TelemetryWebsocketService
 *  into ordinary EntityDataUpdateMsg objects, so nothing downstream knows
 *  the difference. Sent as cmdUpdateType "ENTITY_DATA_SHARED". */
export interface EntityDataSharedUpdateMsg {
    cmdUpdateType: 'ENTITY_DATA_SHARED';
    entityId: EntityId;
    latest?: {
        [entityKeyType: string]: {
            [key: string]: TsValue;
        };
    };
    timeseries?: {
        [key: string]: Array<TsValue>;
    };
    cmds: Array<{
        cmdId: number;
        keys?: {
            [entityKeyType: string]: string[];
        };
        tsKeys?: string[];
    }>;
    errorCode?: number;
    errorMsg?: string;
}
export declare const isEntityDataSharedUpdateMsg: (message: any) => message is EntityDataSharedUpdateMsg;
/** The per-subscription messages a shared update stands for. Every TsValue
 *  and point is copied: EntityDataUpdate.prepareData adds the ts offset IN
 *  PLACE, and two subscriptions must not share one object. Shapes mirror the
 *  server's plain messages: a latest update carries `timeseries: null`, a
 *  timeseries update carries `latest: {}` and `aggLatest: {}`. */
export declare const expandEntityDataSharedUpdate: (message: EntityDataSharedUpdateMsg) => Array<EntityDataUpdateMsg>;
export interface AlarmDataUpdateMsg extends DataUpdateMsg<AlarmData> {
    cmdUpdateType: CmdUpdateType.ALARM_DATA;
    allowedEntities: number;
    totalEntities: number;
}
export interface EntityCountUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.COUNT_DATA;
    count: number;
}
export interface AlarmCountUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.ALARM_COUNT_DATA;
    count: number;
}
export interface AlarmStatusUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.ALARM_STATUS;
    active: boolean;
}
export interface NotificationCountUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.NOTIFICATIONS_COUNT;
    totalUnreadCount: number;
    sequenceNumber: number;
}
export interface NotificationsUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.NOTIFICATIONS;
    update?: Notification;
    notifications?: Notification[];
    totalUnreadCount: number;
    sequenceNumber: number;
}
/** Recipe lifecycle event push — id-only; the widget refetches on receipt. */
export interface RecipeUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.RECIPE;
    eventType: string;
    recipeId: string;
    recipeDataId?: string;
}
/** An alarm list has to be read again. Carries no alarm data. */
export interface AlarmChangesUpdateMsg extends CmdUpdateMsg {
    cmdUpdateType: CmdUpdateType.ALARM_CHANGES;
}
export type WebsocketDataMsg = AlarmDataUpdateMsg | AlarmCountUpdateMsg | EntityDataUpdateMsg | EntityCountUpdateMsg | SubscriptionUpdateMsg | NotificationCountUpdateMsg | NotificationsUpdateMsg | RecipeUpdateMsg | AlarmChangesUpdateMsg;
export declare const isEntityDataUpdateMsg: (message: WebsocketDataMsg) => message is EntityDataUpdateMsg;
export declare const isAlarmDataUpdateMsg: (message: WebsocketDataMsg) => message is AlarmDataUpdateMsg;
export declare const isEntityCountUpdateMsg: (message: WebsocketDataMsg) => message is EntityCountUpdateMsg;
export declare const isAlarmCountUpdateMsg: (message: WebsocketDataMsg) => message is AlarmCountUpdateMsg;
export declare const isAlarmStatusUpdateMsg: (message: WebsocketDataMsg) => message is AlarmCountUpdateMsg;
export declare const isNotificationCountUpdateMsg: (message: WebsocketDataMsg) => message is NotificationCountUpdateMsg;
export declare const isNotificationsUpdateMsg: (message: WebsocketDataMsg) => message is NotificationsUpdateMsg;
export declare const isRecipeUpdateMsg: (message: WebsocketDataMsg) => message is RecipeUpdateMsg;
export declare const isAlarmChangesUpdateMsg: (message: WebsocketDataMsg) => message is AlarmChangesUpdateMsg;
export declare class SubscriptionUpdate implements SubscriptionUpdateMsg {
    subscriptionId: number;
    errorCode: number;
    errorMsg: string;
    data: SubscriptionData;
    constructor(msg: SubscriptionUpdateMsg);
    prepareData(keys: string[]): void;
    updateAttributeData(origData: Array<AttributeData>): Array<AttributeData>;
}
export declare class CmdUpdate implements CmdUpdateMsg {
    cmdId: number;
    errorCode: number;
    errorMsg: string;
    cmdUpdateType: CmdUpdateType;
    constructor(msg: CmdUpdateMsg);
}
export declare class DataUpdate<T> extends CmdUpdate implements DataUpdateMsg<T> {
    data?: PageData<T>;
    update?: Array<T>;
    constructor(msg: DataUpdateMsg<T>);
}
export declare class EntityDataUpdate extends DataUpdate<EntityData> {
    constructor(msg: EntityDataUpdateMsg);
    private static processEntityData;
    prepareData(tsOffset: number): void;
}
export declare class AlarmDataUpdate extends DataUpdate<AlarmData> {
    constructor(msg: AlarmDataUpdateMsg);
    allowedEntities: number;
    totalEntities: number;
    private static processAlarmData;
    prepareData(tsOffset: number): void;
}
export declare class EntityCountUpdate extends CmdUpdate {
    count: number;
    constructor(msg: EntityCountUpdateMsg);
}
export declare class AlarmCountUpdate extends CmdUpdate {
    count: number;
    constructor(msg: AlarmCountUpdateMsg);
}
export declare class AlarmStatusUpdate extends CmdUpdate {
    active: boolean;
    constructor(msg: AlarmStatusUpdateMsg);
}
export declare class NotificationCountUpdate extends CmdUpdate {
    totalUnreadCount: number;
    sequenceNumber: number;
    constructor(msg: NotificationCountUpdateMsg);
}
export declare class NotificationsUpdate extends CmdUpdate {
    totalUnreadCount: number;
    sequenceNumber: number;
    update?: Notification;
    notifications?: Notification[];
    constructor(msg: NotificationsUpdateMsg);
}
export declare class SharedTelemetrySubscriber {
    private sharedSubscriptionInfo;
    private static subscribersCache;
    private static createTelemetrySubscriberKey;
    private static createAlarmStatusSubscriberKey;
    private subscribed;
    private attributeDataSubject;
    private alarmStatusSubject;
    private subscriptions;
    attributeData$: Observable<Array<AttributeData>>;
    alarmStatus$: Observable<AlarmStatusUpdate>;
    static createEntityAttributesSubscription(telemetryService: TelemetryWebsocketService, entityId: EntityId, attributeScope: TelemetryType, zone: NgZone, keys?: string[]): SharedTelemetrySubscriber;
    static createAlarmStatusSubscription(telemetryService: TelemetryWebsocketService, entityId: EntityId, zone: NgZone, severityList?: AlarmSeverity[], typeList?: string[]): SharedTelemetrySubscriber;
    private constructor();
    subscribe(): void;
    unsubscribe(): void;
    private complete;
}
export declare class TelemetrySubscriber extends WsSubscriber {
    private telemetryService;
    protected zone?: NgZone;
    private dataSubject;
    private entityDataSubject;
    private alarmDataSubject;
    private entityCountSubject;
    private alarmCountSubject;
    private alarmStatusSubject;
    private tsOffset;
    data$: Observable<SubscriptionUpdate>;
    entityData$: Observable<EntityDataUpdate>;
    alarmData$: Observable<AlarmDataUpdate>;
    entityCount$: Observable<EntityCountUpdate>;
    alarmCount$: Observable<AlarmCountUpdate>;
    alarmStatus$: Observable<AlarmStatusUpdate>;
    static createEntityAttributesSubscription(telemetryService: TelemetryWebsocketService, entityId: EntityId, attributeScope: TelemetryType, zone: NgZone, keys?: string[]): TelemetrySubscriber;
    static createAlarmStatusSubscription(telemetryService: TelemetryWebsocketService, entityId: EntityId, zone: NgZone, severityList?: AlarmSeverity[], typeList?: string[]): TelemetrySubscriber;
    static createEntityFilterLatestSubscription(telemetryService: TelemetryWebsocketService, entityFilter: EntityFilter, zone: NgZone, latestKeys?: EntityKey[]): TelemetrySubscriber;
    constructor(telemetryService: TelemetryWebsocketService, zone?: NgZone);
    complete(): void;
    setTsOffset(tsOffset: number): boolean;
    onData(message: SubscriptionUpdate): void;
    onEntityData(message: EntityDataUpdate): void;
    onAlarmData(message: AlarmDataUpdate): void;
    onEntityCount(message: EntityCountUpdate): void;
    onAlarmCount(message: AlarmCountUpdate): void;
    onAlarmStatus(message: AlarmStatusUpdate): void;
    attributeData$(): Observable<Array<AttributeData>>;
}
export declare class NotificationSubscriber extends WsSubscriber {
    private websocketService;
    protected zone?: NgZone;
    private notificationCountSubject;
    private notificationsSubject;
    messageLimit: number;
    notificationType: any[];
    notificationCount$: Observable<number>;
    notifications$: Observable<Notification[]>;
    /** The whole update: the list together with the unread count it came with. */
    notificationsUpdate$: Observable<NotificationsUpdate>;
    static createNotificationCountSubscription(websocketService: WebsocketService<WsSubscriber>, zone: NgZone): NotificationSubscriber;
    static createNotificationsSubscription(websocketService: WebsocketService<WsSubscriber>, zone: NgZone, limit?: number, types?: Array<NotificationType>): NotificationSubscriber;
    static createMarkAsReadCommand(websocketService: WebsocketService<WsSubscriber>, ids: string[]): NotificationSubscriber;
    static createMarkAllAsReadCommand(websocketService: WebsocketService<WsSubscriber>): NotificationSubscriber;
    constructor(websocketService: WsService<any>, zone?: NgZone);
    onNotificationCountUpdate(message: NotificationCountUpdate): void;
    complete(): void;
    onNotificationsUpdate(message: NotificationsUpdate): void;
}
/** Subscriber for recipe / recipe_data lifecycle events (Recipe Manager
 *  widget). Rides the shared telemetry websocket the same way
 *  NotificationSubscriber does. `recipeEvents$` emits an id-only event;
 *  the widget refetches in response. */
export declare class RecipeSubscriber extends WsSubscriber {
    private websocketService;
    protected zone?: NgZone;
    private recipeEventSubject;
    recipeEvents$: Observable<RecipeUpdateMsg>;
    static create(websocketService: WsService<any>, zone: NgZone, recipeIds?: string[]): RecipeSubscriber;
    constructor(websocketService: WsService<any>, zone?: NgZone);
    onRecipeUpdate(message: RecipeUpdateMsg): void;
    complete(): void;
}
/** Tells an alarm list when to read itself again. The server answers the
 *  subscription at once (also after a reconnect), so nothing that changed
 *  between the first read and the subscription is missed. */
export declare class AlarmChangesSubscriber extends WsSubscriber {
    private websocketService;
    protected zone?: NgZone;
    private changesSubject;
    changes$: Observable<void>;
    static create(websocketService: WsService<any>, zone: NgZone, entityId?: EntityId): AlarmChangesSubscriber;
    constructor(websocketService: WsService<any>, zone?: NgZone);
    onAlarmChanges(): void;
    complete(): void;
}
