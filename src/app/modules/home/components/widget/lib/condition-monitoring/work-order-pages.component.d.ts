import { OnDestroy, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { DialogComponent } from '@shared/components/dialog.component';
import { EntityId } from '@shared/models/id/entity-id';
import { WorkOrder } from './condition-monitoring.models';
import { ReportOrder } from './work-order.models';
import { WorkOrderReportPart } from './work-order-report.component';
import { WorkOrderSettingsPart } from './work-order-settings.component';
import * as i0 from "@angular/core";
/** Shows an order: on the machine's own page, or in a window where the dashboard has none. */
export declare const showOrder: (ctx: WidgetContext, dialog: MatDialog, page: string, o: {
    id: string;
    entityType: string;
    entityId: string;
    entityName: string;
}) => void;
/** Opens the dashboard's page `state`; a dashboard without it shows the same in a window. */
export declare const openWorkOrderPage: (ctx: WidgetContext, dialog: MatDialog, data: Omit<WorkOrderPageDialogData, "ctx">, state?: string) => void;
/** A card of the work order report. */
export declare class WorkOrderReportWidgetComponent implements OnInit {
    ctx: WidgetContext;
    part: WorkOrderReportPart;
    entity: EntityId | null;
    readonly widgetComponent: WidgetComponent;
    private readonly dialog;
    ngOnInit(): void;
    open(o: ReportOrder): void;
    onDataUpdated(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderReportWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderReportWidgetComponent, "st-work-order-report-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
/** A card of the work order settings. */
export declare class WorkOrderSettingsWidgetComponent implements OnInit, OnDestroy {
    ctx: WidgetContext;
    part: WorkOrderSettingsPart;
    entity: EntityId | null;
    readonly widgetComponent: WidgetComponent;
    private readonly form;
    private stopAsking;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderSettingsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderSettingsWidgetComponent, "st-work-order-settings-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export interface WorkOrderPageDialogData {
    page: 'report' | 'settings' | 'order';
    ctx: WidgetContext;
    /** The plant (or area, or machine) it is about. */
    entity?: EntityId | null;
    orderId?: string;
}
/** The work order report, settings or one order in a window, for dashboards without a page for it. */
export declare class WorkOrderPageDialogComponent extends DialogComponent<WorkOrderPageDialogComponent> {
    protected store: Store<AppState>;
    protected router: Router;
    data: WorkOrderPageDialogData;
    dialogRef: MatDialogRef<WorkOrderPageDialogComponent>;
    readonly title: string;
    /** The order shown. */
    readonly order: import("@angular/core").WritableSignal<WorkOrder>;
    readonly reportParts: {
        part: WorkOrderReportPart;
        title: string;
        half?: boolean;
    }[];
    readonly settingsParts: {
        part: WorkOrderSettingsPart;
        title: string;
        half?: boolean;
    }[];
    private readonly forms;
    private readonly dialog;
    private readonly http;
    private readonly translate;
    private readonly destroyRef;
    constructor(store: Store<AppState>, router: Router, data: WorkOrderPageDialogData, dialogRef: MatDialogRef<WorkOrderPageDialogComponent>);
    /** The preventive action of an analysis becomes an order of its own. */
    raise(follow: {
        title: string;
        description: string;
    }): void;
    private show;
    hasUnsavedChanges(): boolean;
    open(o: ReportOrder): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderPageDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderPageDialogComponent, "st-work-order-page-dialog", never, {}, {}, never, never, false, never>;
}
