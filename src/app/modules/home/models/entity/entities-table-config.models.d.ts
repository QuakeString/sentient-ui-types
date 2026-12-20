import { BaseData, HasId } from '@shared/models/base-data';
import type { UserAvatarSource } from '@shared/components/user-avatar.component';
import { EntitiesDataSource, EntitiesFetchFunction } from '@home/models/datasource/entity-datasource';
import { Observable } from 'rxjs';
import { DatePipe } from '@angular/common';
import { SortOrder } from '@shared/models/page/sort-order';
import { EntityType, EntityTypeResource, EntityTypeTranslation } from '@shared/models/entity-type.models';
import { EntityComponent } from '@home/components/entity/entity.component';
import { Type } from '@angular/core';
import { EntityAction } from './entity-component.models';
import { HasUUID } from '@shared/models/id/has-uuid';
import { PageLink } from '@shared/models/page/page-link';
import { EntityTableHeaderComponent } from '@home/components/entity/entity-table-header.component';
import { ActivatedRoute } from '@angular/router';
import { EntityTabsComponent } from '../../components/entity/entity-tabs.component';
import { IEntitiesTableComponent } from '@home/models/entity/entity-table-component.models';
import { IEntityDetailsPageComponent } from '@home/models/entity/entity-details-page-component.models';
export type EntityBooleanFunction<T extends BaseData<HasId>> = (entity: T) => boolean;
export type EntityStringFunction<T extends BaseData<HasId>> = (entity: T) => string;
export type EntityVoidFunction<T extends BaseData<HasId>> = (entity: T) => void;
export type EntityIdsVoidFunction<T extends BaseData<HasId>> = (ids: HasUUID[]) => void;
export type EntityCountStringFunction = (count: number) => string;
export type EntityTwoWayOperation<T extends BaseData<HasId>> = (entity: T, originalEntity?: T) => Observable<T>;
export type EntityByIdOperation<T extends BaseData<HasId>> = (id: HasUUID) => Observable<T>;
export type EntityIdOneWayOperation = (id: HasUUID) => Observable<any>;
export type EntityActionFunction<T extends BaseData<HasId>> = (action: EntityAction<T>) => boolean;
export type CreateEntityOperation<T extends BaseData<HasId>> = () => Observable<T>;
export type EntityRowClickFunction<T extends BaseData<HasId>> = (event: Event, entity: T) => boolean;
export type CellContentFunction<T extends BaseData<HasId>> = (entity: T, key: string) => string;
export type CellTooltipFunction<T extends BaseData<HasId>> = (entity: T, key: string) => string | undefined;
export type HeaderCellStyleFunction<T extends BaseData<HasId>> = (key: string) => object;
export type CellStyleFunction<T extends BaseData<HasId>> = (entity: T, key: string) => object;
export type CopyCellContent<T extends BaseData<HasId>> = (entity: T, key: string, length: number) => object;
export declare enum CellActionDescriptorType {
    'DEFAULT' = 0,
    'COPY_BUTTON' = 1
}
export interface CellActionDescriptor<T extends BaseData<HasId>> {
    name: string;
    nameFunction?: (entity: T) => string;
    icon?: string;
    iconFunction?: (entity: T) => string;
    style?: any;
    isEnabled: (entity: T) => boolean;
    onAction: ($event: MouseEvent, entity: T) => any;
    type?: CellActionDescriptorType;
}
export interface GroupActionDescriptor<T extends BaseData<HasId>> {
    name: string;
    icon: string;
    isEnabled: boolean | ((entities: T[]) => boolean);
    onAction: ($event: MouseEvent, entities: T[]) => void;
}
export interface HeaderActionDescriptor {
    name: string;
    icon: string;
    isEnabled: () => boolean;
    onAction: ($event: MouseEvent) => void;
}
export type EntityTableColumnType = 'content' | 'action' | 'link' | 'entityChips' | 'sparkline' | 'userAvatar';
export declare class BaseEntityTableColumn<T extends BaseData<HasId>> {
    type: EntityTableColumnType;
    key: string;
    title: string;
    width: string;
    sortable: boolean;
    ignoreTranslate: boolean;
    mobileHide: boolean;
    constructor(type: EntityTableColumnType, key: string, title: string, width?: string, sortable?: boolean, ignoreTranslate?: boolean, mobileHide?: boolean);
}
export declare class EntityTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    title: string;
    width: string;
    cellContentFunction: CellContentFunction<T>;
    cellStyleFunction: CellStyleFunction<T>;
    sortable: boolean;
    headerCellStyleFunction: HeaderCellStyleFunction<T>;
    cellTooltipFunction: CellTooltipFunction<T>;
    isNumberColumn: boolean;
    actionCell: CellActionDescriptor<T>;
    constructor(key: string, title: string, width?: string, cellContentFunction?: CellContentFunction<T>, cellStyleFunction?: CellStyleFunction<T>, sortable?: boolean, headerCellStyleFunction?: HeaderCellStyleFunction<T>, cellTooltipFunction?: CellTooltipFunction<T>, isNumberColumn?: boolean, actionCell?: CellActionDescriptor<T>);
    /** A user's photo or initials (st-user-avatar) before the cell text: a
     *  user-like object with its id, or null for none. */
    avatarFunction: (entity: T) => UserAvatarSource | null;
}
export declare class EntityActionTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    title: string;
    actionDescriptor: CellActionDescriptor<T>;
    width: string;
    constructor(key: string, title: string, actionDescriptor: CellActionDescriptor<T>, width?: string);
}
export declare class EntityLinkTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    title: string;
    width: string;
    cellContentFunction: CellContentFunction<T>;
    entityURL: (entity: any) => string;
    sortable: boolean;
    cellStyleFunction: CellStyleFunction<T>;
    headerCellStyleFunction: HeaderCellStyleFunction<T>;
    cellTooltipFunction: CellTooltipFunction<T>;
    actionCell: CellActionDescriptor<T>;
    constructor(key: string, title: string, width: string, cellContentFunction: CellContentFunction<T>, entityURL: (entity: any) => string, sortable?: boolean, cellStyleFunction?: CellStyleFunction<T>, headerCellStyleFunction?: HeaderCellStyleFunction<T>, cellTooltipFunction?: CellTooltipFunction<T>, actionCell?: CellActionDescriptor<T>);
}
export declare class DateEntityTableColumn<T extends BaseData<HasId>> extends EntityTableColumn<T> {
    constructor(key: string, title: string, datePipe: DatePipe, width?: string, dateFormat?: string, cellStyleFunction?: CellStyleFunction<T>);
}
export declare class EntityChipsEntityTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    title: string;
    width: string;
    entityURL?: (entity: any) => string;
    constructor(key: string, title: string, width?: string, entityURL?: (entity: any) => string);
}
/**
 * A cell rendered by the reusable `tb-spark-line` component: a tiny bar trend +
 * optional total. `dataFunction` returns the series (e.g. per-hour counts);
 * `totalFunction` (optional) the number shown beside it.
 */
export declare class SparkLineTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    title: string;
    width: string;
    dataFunction: (entity: T) => number[];
    totalFunction: (entity: T) => number;
    cellStyleFunction: CellStyleFunction<T>;
    constructor(key: string, title: string, width?: string, dataFunction?: (entity: T) => number[], totalFunction?: (entity: T) => number, cellStyleFunction?: CellStyleFunction<T>);
}
/**
 * A narrow cell with the row user's photo (or initials), rendered by the
 * `st-user-avatar` component; the row must be a user-like entity.
 */
export declare class UserAvatarTableColumn<T extends BaseData<HasId>> extends BaseEntityTableColumn<T> {
    key: string;
    width: string;
    size: number;
    cellStyleFunction: CellStyleFunction<T>;
    constructor(key: string, width?: string, size?: number, cellStyleFunction?: CellStyleFunction<T>);
}
export type EntityColumn<T extends BaseData<HasId>> = EntityTableColumn<T> | EntityActionTableColumn<T> | EntityLinkTableColumn<T> | EntityChipsEntityTableColumn<T> | SparkLineTableColumn<T> | UserAvatarTableColumn<T>;
export declare class EntityTableConfig<T extends BaseData<HasId>, P extends PageLink = PageLink, L extends BaseData<HasId> = T> {
    constructor();
    private table;
    private entityDetailsPage;
    /**
     * Route of the page that shows this config when no table of its own is
     * rendered (a group's members list opened directly), so actions such as
     * "Open details page" still have a route to navigate from.
     */
    hostRoute: ActivatedRoute;
    componentsData: any;
    loadDataOnInit: boolean;
    onLoadAction: (route: ActivatedRoute) => void;
    useTimePageLink: boolean;
    forAllTimeEnabled: boolean;
    defaultTimewindowInterval: import("@shared/models/time/time.models").Timewindow;
    entityType: EntityType;
    tableTitle: string;
    selectionEnabled: boolean;
    searchEnabled: boolean;
    addEnabled: boolean;
    /** The header's add action as an outlined "+ Add <thing>" button (every table, for one look); false = an icon only. */
    addAsTextButton: boolean;
    entitiesDeleteEnabled: boolean;
    detailsPanelEnabled: boolean;
    hideDetailsTabsOnEdit: boolean;
    /**
     * One-shot request to open the entity-details drawer on the tab with this
     * (translated) label — consumed and cleared by the details panel once its tabs
     * are ready. Matched by label (not index) so it survives tab reordering. Used
     * e.g. by an integration's "See debug events" action to land on the Events tab.
     */
    openEntityDetailsTabLabel: string;
    rowPointer: boolean;
    actionsColumnTitle: any;
    entityTranslations: EntityTypeTranslation;
    entityResources: EntityTypeResource<T>;
    entityComponent: Type<EntityComponent<T, P, L>>;
    entityTabsComponent: Type<EntityTabsComponent<T, P, L>>;
    addDialogStyle: {};
    /** A full-screen button in the Add dialog's header (big forms, e.g. recipes). */
    addDialogFullscreenToggle: boolean;
    /** The help icon right after the Add dialog's title instead of at the right end. */
    addDialogHelpBesideTitle: boolean;
    defaultSortOrder: SortOrder;
    displayPagination: boolean;
    pageMode: boolean;
    defaultPageSize: number;
    columns: Array<EntityColumn<L>>;
    cellActionDescriptors: Array<CellActionDescriptor<L>>;
    groupActionDescriptors: Array<GroupActionDescriptor<L>>;
    headerActionDescriptors: Array<HeaderActionDescriptor>;
    addActionDescriptors: Array<HeaderActionDescriptor>;
    headerComponent: Type<EntityTableHeaderComponent<T, P, L>>;
    addEntity: CreateEntityOperation<T>;
    dataSource: (dataLoadedFunction: (col?: number, row?: number) => void) => EntitiesDataSource<L>;
    detailsReadonly: EntityBooleanFunction<T>;
    entitySelectionEnabled: EntityBooleanFunction<L>;
    deleteEnabled: EntityBooleanFunction<T | L>;
    deleteEntityTitle: EntityStringFunction<L>;
    deleteEntityContent: EntityStringFunction<L>;
    deleteEntitiesTitle: EntityCountStringFunction;
    deleteEntitiesContent: EntityCountStringFunction;
    /** When set, the delete confirmation waits for this text instead of deleteEntityContent (e.g. to look up what uses the entity). */
    deleteEntityContentAsync: ((entity: L) => Observable<string>) | null;
    /** When set, the bulk delete confirmation waits for this text instead of deleteEntitiesContent. */
    deleteEntitiesContentAsync: ((entities: L[]) => Observable<string>) | null;
    /** ?action=<name> on the list page runs the handler (besides the built-in ?action=add). */
    queryActions: {
        [action: string]: () => void;
    };
    loadEntity: EntityByIdOperation<T | L>;
    saveEntity: EntityTwoWayOperation<T>;
    deleteEntity: EntityIdOneWayOperation;
    entitiesFetchFunction: EntitiesFetchFunction<L, P>;
    onEntityAction: EntityActionFunction<T>;
    handleRowClick: EntityRowClickFunction<L>;
    /**
     * Opens a row's editor or details (`?openId=<id>` on the list page, e.g.
     * from the search). Unset: a row click does it (handleRowClick, else the
     * details panel).
     */
    openEntity: ((entity: L) => void) | null;
    entityTitle: EntityStringFunction<T>;
    entityAdded: EntityVoidFunction<T>;
    entityUpdated: EntityVoidFunction<T>;
    entitiesDeleted: EntityIdsVoidFunction<T>;
    backAction: (() => void) | null;
    getTable(): IEntitiesTableComponent;
    setTable(table: IEntitiesTableComponent): void;
    getEntityDetailsPage(): IEntityDetailsPageComponent;
    setEntityDetailsPage(entityDetailsPage: IEntityDetailsPageComponent): void;
    updateData(closeDetails?: boolean, silent?: boolean): void;
    toggleEntityDetails($event: Event, entity: T): void;
    isDetailsOpen(): boolean;
    getActivatedRoute(): ActivatedRoute;
    /**
     * The route whose ':entityId' child is this entity type's details page.
     * Tables inside the All / Groups tabs live one level below it
     * (devices/all, devices/groups/:entityGroupId), so a link relative to the
     * table's own route would land on an unknown URL and fall back to Home.
     */
    getDetailsRoute(): ActivatedRoute;
}
export declare const checkBoxCell: (value: boolean) => string;
