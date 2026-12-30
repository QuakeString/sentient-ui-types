import { TimewindowPreferenceService } from '@core/services/timewindow-preference.service';
import { AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter, NgZone, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewContainerRef } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PageLink } from '@shared/models/page/page-link';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { EntitiesDataSource, EntitiesFetchFunction } from '@home/models/datasource/entity-datasource';
import { Observable } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { BaseData, HasId } from '@shared/models/base-data';
import { PageData } from '@shared/models/page/page-data';
import { ActivatedRoute, QueryParamsHandling, Router } from '@angular/router';
import { CellActionDescriptor, CellActionDescriptorType, EntityActionTableColumn, EntityColumn, EntityTableColumn, EntityTableConfig, GroupActionDescriptor, HeaderActionDescriptor } from '@home/models/entity/entities-table-config.models';
import { EntityTypeTranslation } from '@shared/models/entity-type.models';
import { DialogService } from '@core/services/dialog.service';
import { EntityAction } from '@home/models/entity/entity-component.models';
import { Timewindow } from '@shared/models/time/time.models';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TbAnchorComponent } from '@shared/components/tb-anchor.component';
import { IEntitiesTableComponent } from '@home/models/entity/entity-table-component.models';
import { EntityDetailsPanelComponent } from '@home/components/entity/entity-details-panel.component';
import { FormBuilder } from '@angular/forms';
import { ImportExportService } from '@shared/import-export/import-export.service';
import * as i0 from "@angular/core";
export declare class EntitiesTableComponent extends PageComponent implements IEntitiesTableComponent, AfterViewInit, OnInit, OnChanges, OnDestroy {
    protected store: Store<AppState>;
    route: ActivatedRoute;
    translate: TranslateService;
    dialog: MatDialog;
    private dialogService;
    private domSanitizer;
    private cd;
    private router;
    private elementRef;
    private fb;
    private zone;
    private importExport;
    private timewindowPreference;
    viewContainerRef: ViewContainerRef;
    entitiesTableConfig: EntityTableConfig<BaseData<HasId>>;
    translations: EntityTypeTranslation;
    headerActionDescriptors: Array<HeaderActionDescriptor>;
    groupActionDescriptors: Array<GroupActionDescriptor<BaseData<HasId>>>;
    cellActionDescriptors: Array<CellActionDescriptor<BaseData<HasId>>>;
    actionColumns: Array<EntityActionTableColumn<BaseData<HasId>>>;
    entityColumns: Array<EntityTableColumn<BaseData<HasId>>>;
    displayedColumns: string[];
    headerCellStyleCache: Array<any>;
    cellContentCache: Array<SafeHtml>;
    cellTooltipCache: Array<string>;
    cellStyleCache: Array<any>;
    selectionEnabled: any;
    defaultPageSize: number;
    displayPagination: boolean;
    hidePageSize: boolean;
    pageSizeOptions: any;
    pageLink: PageLink;
    pageMode: boolean;
    textSearchMode: boolean;
    timewindow: Timewindow;
    dataSource: EntitiesDataSource<BaseData<HasId>>;
    cellActionType: typeof CellActionDescriptorType;
    isDetailsOpen: boolean;
    detailsPanelOpened: EventEmitter<boolean>;
    entityTableHeaderAnchor: TbAnchorComponent;
    searchInputField: ElementRef;
    paginator: MatPaginator;
    sort: MatSort;
    entityDetailsPanel: EntityDetailsPanelComponent;
    textSearch: import("@angular/forms").FormControl<string>;
    private updateDataSubscription;
    private viewInited;
    private widgetResize$;
    private destroy$;
    private readonly edgeRuntime;
    constructor(store: Store<AppState>, route: ActivatedRoute, translate: TranslateService, dialog: MatDialog, dialogService: DialogService, domSanitizer: DomSanitizer, cd: ChangeDetectorRef, router: Router, elementRef: ElementRef, fb: FormBuilder, zone: NgZone, importExport: ImportExportService, timewindowPreference: TimewindowPreferenceService, viewContainerRef: ViewContainerRef);
    /** Where this user's own default time window for the table is kept: one
     *  per kind of table on a page, not per entity shown. */
    timewindowPreferenceKey(): string;
    ngOnInit(): void;
    ngOnDestroy(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private init;
    ngAfterViewInit(): void;
    private updatePaginationSubscriptions;
    addEnabled(): boolean;
    clearSelection(): void;
    private canCreateTemplate;
    private createTemplateAction;
    private createTemplate;
    exportEntities($event: Event, entities: Array<BaseData<HasId>>): void;
    updateData(closeDetails?: boolean, reloadEntity?: boolean, silent?: boolean): void;
    /**
     * Reads the page on screen again without showing it as loading; see
     * EntitiesDataSource.refreshEntities. Completes when that is done.
     */
    refreshData(fetchFunction: EntitiesFetchFunction<BaseData<HasId>, PageLink>): Observable<PageData<BaseData<HasId>>>;
    private updatePageLink;
    private dataLoaded;
    /**
     * `?openId=<id>`: open that row (its editor or details) once it has loaded,
     * then drop the parameter so a reload does not open it again. The search
     * links here with the row's name as textSearch, so it is on the first page.
     */
    private openWhenLoaded;
    onRowClick($event: Event, entity: any): void;
    onDetailsDrawerClosed(): void;
    toggleEntityDetails($event: Event, entity: any): void;
    addEntity($event: Event): void;
    onEntityUpdated(entity: BaseData<HasId>): void;
    onEntityAction(action: EntityAction<BaseData<HasId>>): void;
    deleteEntity($event: Event, entity: BaseData<HasId>): void;
    deleteEntities($event: Event, entities: BaseData<HasId>[]): void;
    onTimewindowChange(): void;
    enterFilterMode(): void;
    exitFilterMode(): void;
    resetSortAndFilter(update?: boolean, preserveTimewindow?: boolean): void;
    columnsUpdated(resetData?: boolean): void;
    cellActionDescriptorsUpdated(): void;
    headerCellStyle(column: EntityColumn<BaseData<HasId>>): any;
    clearCellCache(col: number, row: number): void;
    /** The user whose photo or initials go before the cell text, if the column has one. */
    cellAvatar(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>): import("../../../../shared/components/user-avatar.component").UserAvatarSource;
    cellContent(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>, row: number): SafeHtml;
    sparkLineData(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>): number[];
    sparkLineTotal(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>): number;
    cellTooltip(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>, row: number): string;
    cellStyle(entity: BaseData<HasId>, column: EntityColumn<BaseData<HasId>>, row: number): any;
    trackByColumnKey(index: any, column: EntityTableColumn<BaseData<HasId>>): string;
    isGroupActionEnabled(actionDescriptor: GroupActionDescriptor<BaseData<HasId>>, entities: BaseData<HasId>[]): boolean;
    trackByEntityId(index: number, entity: BaseData<HasId>): string;
    protected updatedRouterParamsAndData(queryParams: object, queryParamsHandling?: QueryParamsHandling): void;
    detectChanges(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<EntitiesTableComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EntitiesTableComponent, "tb-entities-table", never, { "entitiesTableConfig": { "alias": "entitiesTableConfig"; "required": false; }; }, {}, never, never, false, never>;
}
