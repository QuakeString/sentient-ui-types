import { ChangeDetectorRef, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityId } from '@shared/models/id/entity-id';
import { FindingComment, FleetFinding, FleetMachine, WorkOrder, WorkOrderStatus } from './condition-monitoring.models';
import { FindingCapture } from './clip-player.component';
import * as i0 from "@angular/core";
export interface WorkOrdersWidgetSettings {
    kind: 'workOrders';
    /** Refresh period, seconds (0 = only on load). */
    refreshSeconds: number;
    /** Show the Findings tab (active asset-health findings). */
    showFindings: boolean;
    /** Findings as one line each, opened on click (overview). */
    compactFindings?: boolean;
    /** One line per finding and per work order, in columns; the first few of each at first. */
    columns?: boolean;
    /** Dashboard pages: the spectra of a machine, the report and the settings of the work orders. */
    chartState?: string;
    reportState?: string;
    settingsState?: string;
    /** Show the work orders (off: a card of the findings alone). */
    showWorkOrders?: boolean;
}
export declare const workOrdersDefaultSettings: WorkOrdersWidgetSettings;
interface FindingRow {
    machine: FleetMachine;
    finding: FleetFinding;
}
/** Findings and work orders: the active findings of a machine (or of every
 *  machine under a plant) with their recommendation and evidence, and the
 *  maintenance work raised from them. A finding is acknowledged, commented
 *  or turned into a work order; a work order opens in a side panel with its
 *  evidence, status flow, actions taken and activity log. */
export declare class WorkOrdersWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    private store;
    private host;
    private dialog;
    ctx: WidgetContext;
    settings: WorkOrdersWidgetSettings;
    entity: EntityId | null;
    tab: 'findings' | 'workOrders';
    filter: 'open' | 'closed' | 'all';
    search: string;
    machines: FleetMachine[];
    findings: FindingRow[];
    orders: WorkOrder[];
    total: number;
    loading: boolean;
    error: string;
    busy: boolean;
    selected: WorkOrder | null;
    commentFor: string | null;
    commentText: string;
    /** The comment being answered while the comment box is open, if it is a reply. */
    replyTo: FindingComment | null;
    /** People's comments per finding (alarm id), newest first; findings whose whole thread is shown. */
    comments: {
        [alarmId: string]: FindingComment[];
    };
    commentsOpen: Set<string>;
    private live;
    private api;
    private reload$;
    private destroy$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef, store: Store<AppState>, host: ElementRef, dialog: MatDialog);
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    load(): void;
    setTab(t: 'findings' | 'workOrders'): void;
    setFilter(f: 'open' | 'closed' | 'all'): void;
    /** Findings filter, typed in the same search box (no server round trip). */
    findingSearch: string;
    onFindingSearch(text: string): void;
    /** Findings matching the search: label, machine or point. */
    get shownFindings(): FindingRow[];
    onSearch(text: string): void;
    loadOrders(): void;
    severityColor(s: string): string;
    statusClass(s: WorkOrderStatus): string;
    overdue(o: WorkOrder): boolean;
    ack(r: FindingRow): void;
    /** Findings opened in compact mode. */
    openFindings: Set<string>;
    findingsLoaded: boolean;
    /** Open work orders, for the tab. */
    openTotal: number | null;
    /** Lines shown at first with `columns`. */
    readonly few = 6;
    allFindings: boolean;
    allOrders: boolean;
    get compact(): boolean;
    /** "Findings (11)". */
    tabText(tab: 'findings' | 'workOrders'): string;
    get tabs(): {
        value: 'findings' | 'workOrders';
        text: string;
    }[];
    get listedFindings(): FindingRow[];
    /** Overdue first, then by due date; closed ones as they come, the latest first. */
    get listedOrders(): WorkOrder[];
    showAll(tab: 'findings' | 'workOrders'): void;
    /** "Pump DE H, confidence 95 %". */
    findingPlace(r: FindingRow): string;
    severityText(f: FleetFinding): string;
    toggleFinding(id: string): void;
    /** "Since 21 Oct 20:09 · 95 % sure · acknowledged · 1 comment · sound clip" */
    findingLine(r: FindingRow): string;
    startComment(r: FindingRow, replyTo?: FindingComment | null): void;
    sendComment(r: FindingRow): void;
    /** The threads a finding card shows: the latest two, or all of them once opened. */
    shownComments(alarmId: string): FindingComment[];
    /** Comments and replies on a finding. */
    commentCount(alarmId: string): number;
    toggleComments(alarmId: string): void;
    private loadComments;
    raise(r: FindingRow): void;
    /** On a phone the order stands under the list: go to it. */
    private bringOrderIntoView;
    openOrder(id: string): void;
    /** The form for a new order, filled in with the preventive action of an analysis. */
    startNew(fill?: {
        title: string;
        description: string;
    }): void;
    private refreshSelected;
    select(o: WorkOrder): void;
    openReport(): void;
    /** Changed by the tenant's administrators. */
    get canSetUp(): boolean;
    openSettings(): void;
    captures(details: any): FindingCapture[];
    close(): void;
    get canExport(): boolean;
    evidenceText(f: FleetFinding): string;
    after(wo: WorkOrder): void;
    private run;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrdersWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrdersWidgetComponent, "st-work-orders-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
