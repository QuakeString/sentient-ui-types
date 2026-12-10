import { AliasDevices, AliasInfo, IAliasController, StateControllerHolder, StateEntityInfo } from '@core/api/widget-api.models';
import { Observable, Subject } from 'rxjs';
import { Datasource, TargetDevice } from '@app/shared/models/widget.models';
import { EntityService } from '@core/http/entity.service';
import { UtilsService } from '@core/services/utils.service';
import { EntityAliases } from '@shared/models/alias.models';
import { EntityInfo } from '@shared/models/entity.models';
import { EntityKeyType, Filter, FilterInfo, Filters, KeyFilter } from '@shared/models/query/query.models';
import { TranslateService } from '@ngx-translate/core';
export declare class AliasController implements IAliasController {
    private utils;
    private entityService;
    private translate;
    private stateControllerHolder;
    private origEntityAliases;
    private origFilters;
    private origUserFilters?;
    entityAliasesChangedSubject: Subject<string[]>;
    entityAliasesChanged: Observable<Array<string>>;
    filtersChangedSubject: Subject<string[]>;
    filtersChanged: Observable<Array<string>>;
    private entityAliasResolvedSubject;
    entityAliasResolved: Observable<string>;
    entityAliases: EntityAliases;
    filters: Filters;
    userFilters: Filters;
    resolvedAliases: {
        [aliasId: string]: AliasInfo;
    };
    resolvedAliasesObservable: {
        [aliasId: string]: Observable<AliasInfo>;
    };
    resolvedDevices: {
        [deviceId: string]: EntityInfo;
    };
    resolvedDevicesObservable: {
        [deviceId: string]: Observable<EntityInfo>;
    };
    resolvedAliasesToStateEntities: {
        [aliasId: string]: StateEntityInfo;
    };
    /** Per alias: which of its entities has a key (see resolveKeyEntities). */
    private keyEntities;
    /** An alias's devices, for where an RPC goes (resolveAliasDevices). */
    private aliasDevices;
    constructor(utils: UtilsService, entityService: EntityService, translate: TranslateService, stateControllerHolder: StateControllerHolder, origEntityAliases: EntityAliases, origFilters: Filters, origUserFilters?: Filters);
    updateEntityAliases(newEntityAliases: EntityAliases): void;
    updateFilters(newFilters: Filters): void;
    updateAliases(aliasIds?: Array<string>): void;
    dashboardStateChanged(): void;
    setAliasUnresolved(aliasId: string): void;
    getEntityAliases(): EntityAliases;
    getFilters(): Filters;
    getUserFilters(): Filters;
    getFilterInfo(filterId: string): FilterInfo;
    getKeyFilters(filterId: string): Array<KeyFilter>;
    getEntityAliasId(aliasName: string): string;
    getAliasInfo(aliasId: string): Observable<AliasInfo>;
    resolveSingleEntityInfo(aliasId: string): Observable<EntityInfo>;
    /**
     * For an alias that resolves to several entities: the entity each key is
     * read from (and written to). The alias's current entity when it has the
     * key (the first entity, or the one an entity-select widget picked), else
     * the first entity in the alias that has it, else the current entity, so a
     * key that does not exist yet still goes where it went before. One query
     * per alias and key type; kept until the alias changes.
     * keyType: TIME_SERIES or ATTRIBUTE (any scope).
     */
    resolveKeyEntities(aliasId: string, keyType: EntityKeyType, keys: Array<string>): Observable<{
        [key: string]: EntityInfo;
    }>;
    private findKeyEntities;
    /**
     * The devices of an alias, in alias order (an entity list keeps its order),
     * and the device picked on the dashboard, if any. One query per alias,
     * kept until the alias changes. Non-device entities are left out.
     */
    resolveAliasDevices(aliasId: string): Observable<AliasDevices>;
    resolveSingleEntityInfoForDeviceId(deviceId: string): Observable<EntityInfo>;
    resolveSingleEntityInfoForTargetDevice(targetDevice: TargetDevice): Observable<EntityInfo>;
    private resolveDatasource;
    resolveAlarmSource(alarmSource: Datasource): Observable<Datasource>;
    resolveDatasources(datasources: Array<Datasource>, singleEntity?: boolean, pageSize?: number): Observable<Array<Datasource>>;
    /**
     * A datasource on an alias of several entities, read as one entity (the
     * alias's current entity, or a widget that shows one entity): each time
     * series and attribute key comes from the entity that has it (see
     * resolveKeyEntities). Keys of one entity stay together; when they belong
     * to several, the datasource is split into one per run of neighbouring keys
     * of the same entity, so the keys keep their order. Other keys go with the
     * current entity. Datasources that show every entity of the alias are left
     * as they are.
     */
    private bindKeysToEntities;
    getInstantAliasInfo(aliasId: string): AliasInfo;
    updateCurrentAliasEntity(aliasId: string, currentEntity: EntityInfo): void;
    updateUserFilter(filter: Filter): void;
}
