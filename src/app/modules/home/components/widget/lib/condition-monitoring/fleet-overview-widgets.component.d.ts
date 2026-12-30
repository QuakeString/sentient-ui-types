import { EntityId } from '@shared/models/id/entity-id';
import { AfterViewInit, ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { PermissionService } from '@core/services/permission.service';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import { FleetAdding } from './fleet-adding';
import { ConditionMonitoringApi, FleetFinding, FleetMachine, FleetOverview, OverviewMachine, widgetEntityId } from './condition-monitoring.models';
import type { HierarchyMachine } from './machine-hierarchy.component';
import { MachineRow } from './machine-hierarchy.models';
import * as i0 from "@angular/core";
/** What a fleet KPI card counts. */
export type FleetKpiMetric = 'health' | 'atRisk' | 'findings' | 'workOrders' | 'sensors';
/** How the machine list shows the plant. */
export type MachineListView = 'urgency' | 'area' | 'hierarchy';
export interface FleetOverviewWidgetSettings {
    kind: 'fleetKpi' | 'fleetWeek' | 'openWorkOrders' | 'plantSummary' | 'machineList';
    /** KPI card: what it counts. */
    metric?: FleetKpiMetric;
    /** Where a click goes: a dashboard state, else the widget with this title on the page. */
    target?: string;
    /** Dashboard state a machine opens (open work orders, machine list). */
    targetState?: string;
    /** Dashboard state with the machine's setup ("setup" when empty). */
    setupState?: string;
    /** Machine list: how it is grouped at first. */
    groupBy?: MachineListView;
    /** Dashboard state a sensor opens ("sensor" when empty). */
    sensorState?: string;
    /** Dashboard state with the machine's work orders ("machine_work" when empty). */
    workState?: string;
    /** Days of the change and the trend. */
    days: number;
    /** Refresh period, seconds (0 = when a machine's health arrives). */
    refreshSeconds: number;
}
export declare const fleetOverviewDefaultSettings: FleetOverviewWidgetSettings;
/** A machine at risk: medium risk or worse, or a score under 60. */
export declare const atRisk: (m: OverviewMachine) => boolean;
/** Loads the shared overview of the widget's entity (or the whole tenant). */
export declare abstract class FleetOverviewBase extends CmChartBase implements OnInit, AfterViewInit, OnDestroy {
    settings: FleetOverviewWidgetSettings;
    data: FleetOverview | null;
    loading: boolean;
    error: string;
    protected api: ConditionMonitoringApi;
    private live;
    private stopFitting;
    private readonly host;
    protected readonly permissions: PermissionService;
    protected readonly store: Store<AppState>;
    protected abstract scopeName(): string;
    protected abstract onData(): void;
    /** The card is as tall as what it shows: nothing in it scrolls. */
    get fitting(): boolean;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    ngOnInit(): void;
    protected render(): void;
    get machines(): OverviewMachine[];
    protected t(k: string, p?: any): string;
    /** Goes to a dashboard state, or brings the widget with that title into view. */
    protected go(target: string | undefined, params?: any): boolean;
    openMachine(m: Pick<FleetMachine, 'entityType' | 'id' | 'name' | 'label'>): void;
    /** The machine's Setup page; the machine itself on a dashboard without one. */
    openSetup(m: Pick<FleetMachine, 'entityType' | 'id' | 'name' | 'label'>): void;
    private stateOf;
    /** The user may raise work orders on the machine: the server asks for the
     *  right to read its telemetry (work_order.rs), and says no with a reason. */
    protected mayOrder(m: FleetMachine): boolean;
    /** Raises a work order for a finding; every card on the page then shows it. */
    protected raiseOrder(finding: FleetFinding, done: () => void): void;
    /** "2 machines without vibration limits not included"; empty when all count. */
    protected notIncluded(n: number): string;
    levelColor(level: 'plan' | 'healthy'): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetOverviewBase, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<FleetOverviewBase, never, never, {}, {}, never, never, true, never>;
}
/** One headline number about the machines under the widget's entity: fleet
 *  health, machines at risk, open findings, open work orders or sensors
 *  online. Put several side by side; a click goes to the card's target. */
export declare class FleetKpiWidgetComponent extends FleetOverviewBase implements OnInit {
    label: string;
    value: string;
    suffix: string;
    note: string;
    hint: string;
    valueColor: string | null;
    noteColor: string | null;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    go(target: string | undefined): boolean;
    protected onData(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetKpiWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FleetKpiWidgetComponent, "st-fleet-kpi-widget", never, {}, {}, never, never, false, never>;
}
/** The last days of the machines under the widget's entity: fleet health per
 *  day as a line, findings opened and closed per day as bars, and one line
 *  that says what moved. */
export declare class FleetWeekWidgetComponent extends FleetOverviewBase {
    health: (number | null)[];
    opened: number[];
    closed: number[];
    labels: string[];
    summary: string;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected onData(): void;
    /** Score axis: from a round 10 under the lowest day up to 100. */
    get low(): number;
    x(i: number): number;
    y(v: number): number;
    get ticks(): number[];
    get path(): string;
    get last(): {
        x: number;
        y: number;
        v: number;
    } | null;
    /** Bar of findings opened (left) or closed (right) on day i, 8 px each, 32 at most. */
    bar(i: number, closed: boolean): {
        x: number;
        y: number;
        h: number;
    } | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetWeekWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FleetWeekWidgetComponent, "st-fleet-week-widget", never, {}, {}, never, never, false, never>;
}
/** Open work orders on the machines under the widget's entity, newest
 *  first; when there are none, offers to raise one for the most urgent
 *  finding that has none yet. */
export declare class OpenWorkOrdersWidgetComponent extends FleetOverviewBase {
    orders: {
        id: string;
        code: string;
        title: string;
        status: string;
        due?: number | null;
        machine: OverviewMachine;
        createdTime: number;
    }[];
    /** Findings without a work order, most urgent first. */
    pending: {
        finding: FleetFinding;
        machine: OverviewMachine;
    }[];
    creating: boolean;
    private readonly dialog;
    /** Shown at first in a card that grows with them. */
    readonly few = 6;
    showAll: boolean;
    get shown(): OpenWorkOrdersWidgetComponent['orders'];
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected onData(): void;
    /** The order itself, where the dashboard has a page for a machine's work. */
    openOrder(o: OpenWorkOrdersWidgetComponent['orders'][number]): void;
    get entity(): EntityId | null;
    openReport(): void;
    get canSetUp(): boolean;
    openSettings(): void;
    dueColor(due?: number | null): string | null;
    create(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<OpenWorkOrdersWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<OpenWorkOrdersWidgetComponent, "st-open-work-orders-widget", never, {}, {}, never, never, false, never>;
}
interface SummaryFigure {
    key: string;
    label: string;
    value: string;
    note: string;
    color?: string | null;
}
/** The plant in five figures: its health, the machines to act on now and to
 *  plan work for, the open work orders and the sensors online. */
export declare class PlantSummaryWidgetComponent extends FleetOverviewBase {
    figures: SummaryFigure[];
    notCounted: string;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    protected onData(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PlantSummaryWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PlantSummaryWidgetComponent, "st-plant-summary-widget", never, {}, {}, never, never, false, never>;
}
interface MachineGroup {
    key: string;
    title: string;
    hint: string;
    color: string | null;
    rows: MachineRow[];
}
/** Every machine of the plant in one list, the most urgent first: its score,
 *  what is wrong and what to do about it, the vibration against its repair
 *  limit, the time left, its work order and the one next click. Grouped by
 *  urgency (see machineUrgency) or by area; or the plant's hierarchy with the
 *  details of what is selected in it (st-machine-hierarchy). */
export declare class MachineListWidgetComponent extends FleetOverviewBase implements OnInit {
    readonly limitAt = 62;
    readonly typeIcon: (type?: string | null) => string;
    groups: MachineGroup[];
    by: MachineListView;
    /** The lines by machine, for the hierarchy. */
    rows: ReadonlyMap<string, MachineRow>;
    dark: boolean;
    adding: FleetAdding;
    root: ReturnType<typeof widgetEntityId>;
    creating: ReadonlySet<string>;
    private readonly dialog;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    /** How the groups are made, for the (i). */
    get rule(): string;
    setBy(by: MachineListView): void;
    protected render(): void;
    protected onData(): void;
    private area;
    private row;
    /** The row's one button. */
    act(r: MachineRow): void;
    /** A sensor's own page; false on a dashboard without one. */
    openSensor(s: {
        id: string;
        name: string;
    }): void;
    /** The machine's work orders with this one open; the machine itself on a dashboard without them. */
    openOrder(e: {
        machine: HierarchyMachine;
        orderId: string;
    }): void;
    create(f: FleetFinding): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineListWidgetComponent, "st-machine-list-widget", never, {}, {}, never, never, false, never>;
}
export {};
