import { AfterViewInit, ChangeDetectorRef, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import { FleetFinding, FleetMachine } from './condition-monitoring.models';
import { MachineState } from './fleet-figures';
import { SunLayout } from './fault-sunburst';
import * as i0 from "@angular/core";
export interface FleetWidgetSettings {
    kind: 'fleetHeatmap' | 'faultSunburst' | 'fleetSummary' | 'attention' | 'machineTable' | 'sensorStatus';
    /** Dashboard state a machine opens (empty = none). */
    targetState: string;
    /** Dashboard state with the machine's setup ("setup" when empty). */
    setupState?: string;
    /** Sensor status: dashboard state a sensor opens (empty = none). */
    sensorState?: string;
    /** Refresh period, seconds (0 = only on load). */
    refreshSeconds: number;
    /** Heatmap colour: health score, risk, or remaining life. */
    colorBy: 'score' | 'risk' | 'rul';
    /** Fleet summary: the rings shown, in order. */
    rings?: SummaryRing[];
    /** Fleet summary: the period of the uptime ring, days. */
    uptimeDays?: number;
    /** Fleet summary: rings (donuts) or labelled bars. */
    summaryStyle?: 'rings' | 'bars';
    /** Heatmap: the counts line above the tiles. */
    showKpis?: boolean;
    /** Heatmap: tiles or a list. */
    view?: 'tiles' | 'list';
}
export type SummaryRing = 'risk' | 'sensors' | 'score' | 'uptime';
export declare const fleetDefaultSettings: FleetWidgetSettings;
/** Loads the fleet under the widget's entity (or the whole tenant). */
export declare abstract class FleetWidgetBase extends CmChartBase implements OnInit, AfterViewInit, OnDestroy {
    settings: FleetWidgetSettings;
    machines: FleetMachine[];
    loading: boolean;
    /** The first answer is in: before it the card makes no claims. */
    loaded: boolean;
    error: string;
    private live;
    private stopFitting;
    protected readonly host: ElementRef<HTMLElement>;
    protected abstract scopeName(): string;
    /** The card grows with what it shows ("Fit to content"), also while it fills the screen. */
    get flow(): boolean;
    /** Nothing in the card scrolls just now. */
    get fitting(): boolean;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /** Days of uptime to load with the fleet (none by default: it reads history). */
    protected uptimeDays(): number | null;
    /** Days of health-score trend to load with the fleet (none by default). */
    protected trendDays(): number | null;
    ngOnInit(): void;
    protected onFleet(): void;
    protected render(): void;
    get canOpen(): boolean;
    open(m: FleetMachine): void;
    /** The machine's Setup page; the machine itself on a dashboard without one. */
    openSetup(m: Pick<FleetMachine, 'entityType' | 'id' | 'name' | 'label'>): void;
    /** Not set up and without health: "Not configured". */
    pending(m: FleetMachine): boolean;
    /** "Missing: Machine class, Bearings, Sensor at Motor DE". */
    missingText(m: FleetMachine): string;
    /** Opens a dashboard state on the machine; whether the dashboard has it. */
    protected goTo(state: string, m: Pick<FleetMachine, 'entityType' | 'id' | 'name' | 'label'>): boolean;
    group(m: FleetMachine): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetWidgetBase, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<FleetWidgetBase, never, never, {}, {}, never, never, true, never>;
}
interface TileGroup {
    name: string;
    machines: FleetMachine[];
    /** What the area's row says while it is collapsed. */
    summary: AreaSummary;
}
/** An area in one line. */
interface AreaSummary {
    worst: MachineState;
    worstText: string;
    color: string;
    textColor: string;
    alert: boolean;
    /** Machines per state, the worst first. */
    counts: {
        state: MachineState;
        n: number;
        text: string;
        color: string;
    }[];
    /** The measure on screen: its worst value and the machine it belongs to. */
    value: string;
    machine: string;
    soon: boolean;
    findings: number;
    orders: number;
}
/** One line at the foot of a tile. */
interface TileLine {
    label: string;
    value: string;
}
/** Fleet heatmap: every machine as a tile coloured by health score, risk or
 *  remaining life, grouped by line or area, worst first; a tile opens the
 *  machine. */
export declare class FleetHeatmapWidgetComponent extends FleetWidgetBase implements OnInit {
    groups: TileGroup[];
    colorBy: 'score' | 'risk' | 'rul';
    view: 'tiles' | 'list';
    readonly typeIcon: (type?: string | null) => string;
    readonly listColumns: string[];
    kpi: {
        machines: number;
        atRisk: number;
        soon: number;
        findings: number;
        openWorkOrders: number;
    };
    readonly soonDays = 30;
    /** Areas shown with all their machines. */
    private readonly unfolded;
    /** Collapsed (true) or open, by area: as chosen here before, else as they started. */
    private collapsed;
    /** What was chosen, kept in this browser. */
    private chosen;
    private adding;
    private readonly dialog;
    private readonly permissions;
    private readonly store;
    readonly canAdd: () => boolean;
    readonly canSetUp: () => boolean;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    isCollapsed(g: TileGroup): boolean;
    get allCollapsed(): boolean;
    toggleArea(g: TileGroup): void;
    toggleAreas(): void;
    private choose;
    private get storeKey();
    private stored;
    private summary;
    addMachine(): void;
    importMachines(): void;
    downloadTemplate(): void;
    protected trendDays(): number | null;
    /** The label over the tile's big value in the current view. */
    get valueLabel(): string;
    textColor(m: FleetMachine): string;
    stateText(m: FleetMachine): string;
    /** A tile that needs someone: outlined and tinted in its colour. */
    alert(m: FleetMachine): boolean;
    noLimits(m: FleetMachine): boolean;
    shownTiles(g: TileGroup): FleetMachine[];
    isUnfolded(g: TileGroup): boolean;
    unfold(g: TileGroup): void;
    /** Vibration, the critical date or the trend, the work order; the finding too, where the card is not about remaining life. */
    tileLines(m: FleetMachine): TileLine[];
    /** Days to the critical limit, while the machine runs and is on its way there. */
    private daysLeft;
    private trendText;
    /** "Health ▼ 8 in 7 days". */
    deltaText(m: FleetMachine): string;
    deltaColor(m: FleetMachine): string;
    /** Line and fill of the score trend on a 120 × 40 box (0–100). */
    spark(m: FleetMachine): {
        line: string;
        fill: string;
    } | null;
    setView(v: 'tiles' | 'list'): void;
    /** Every machine, worst first, for the list view. */
    get sorted(): FleetMachine[];
    /** "Unbalance at Motor DE H", else the state's reason. */
    reason(m: FleetMachine): string;
    overall(m: FleetMachine): string;
    workOrderOf(m: FleetMachine): string;
    setColorBy(c: 'score' | 'risk' | 'rul'): void;
    /** The tile's big value in the current view: score, risk level or days left; `word` when it is one. */
    value(m: FleetMachine): {
        text: string;
        word: boolean;
        soon?: boolean;
    };
    get soonColor(): string;
    protected render(): void;
    protected onFleet(): void;
    /** The colour of the machine's risk, whatever the tile shows. */
    color(m: FleetMachine): string;
    rulText(m: FleetMachine): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetHeatmapWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FleetHeatmapWidgetComponent, "st-fleet-heatmap-widget", never, {}, {}, never, never, false, never>;
}
/** One line of the list or of the bars under the chart. */
interface FaultLine {
    key: string;
    title: string;
    note: string;
    value: string;
    color: string;
    bar?: number;
    machine?: FleetMachine;
}
type FaultView = 'sunburst' | 'machines' | 'faults' | 'counts';
/** A fault over the period. */
interface FaultCountRow {
    key: string;
    label: string;
    count: number;
    /** Of the most frequent fault, %. */
    bar: number;
    /** Its days, or some days together in a long period, oldest first. */
    steps: {
        from: number;
        to: number;
        n: number;
    }[];
    machines: {
        id: string;
        name: string;
        count: number;
    }[];
}
/** Fault sunburst: areas inside, their machines outside in the colour of
 *  their risk, each with its fault written beside it; so where the trouble
 *  sits and what it is read at a glance. Where the names have no room (a
 *  phone, a large plant) a list below has them. */
export declare class FaultSunburstWidgetComponent extends FleetWidgetBase {
    totals: {
        machines: number;
        faulty: number;
    };
    /** Sunburst (area → machine), faults per machine, or machines per fault. */
    view: FaultView;
    /** Faults raised over a period, the most frequent first; null before the first answer. */
    readonly counts: import("@angular/core").WritableSignal<FaultCountRow[]>;
    readonly countsError: import("@angular/core").WritableSignal<string>;
    readonly periods: number[];
    /** Chosen period, days; 0 = `ownDays`. */
    readonly period: import("@angular/core").WritableSignal<number>;
    readonly ownDays: import("@angular/core").WritableSignal<number>;
    readonly days: import("@angular/core").Signal<number>;
    readonly raised: import("@angular/core").Signal<number>;
    /** Faults whose machines are listed. */
    readonly opened: import("@angular/core").WritableSignal<ReadonlySet<string>>;
    private readonly count$;
    sun: SunLayout | null;
    legend: {
        label: string;
        color: string;
    }[];
    lines: FaultLine[];
    all: boolean;
    readonly few = 8;
    private byId;
    /** The card can be taller than its content (it ends with the card beside it): the chart moves to its middle. */
    shift: number;
    private width;
    private gone;
    private widthObserver;
    private readonly pen;
    ngOnInit(): void;
    setPeriod(days: number): void;
    setOwnDays(text: string): void;
    toggleFault(key: string): void;
    /** Bar of the small daily chart, 24 px high at the most of all faults. */
    dayHeight(n: number): number;
    setView(v: FaultView): void;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    protected onFleet(): void;
    openById(id: string): void;
    get shownLines(): FaultLine[];
    showAll(): void;
    protected render(): void;
    private stateText;
    /** What is wrong with a machine, in short: "Outer race defect +1". */
    private fault;
    private draw;
    private faultsByMachine;
    private machinesByFault;
    static ɵfac: i0.ɵɵFactoryDeclaration<FaultSunburstWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FaultSunburstWidgetComponent, "st-fault-sunburst-widget", never, {}, {}, never, never, false, never>;
}
/** Sensor states counted per machine by the health monitor. */
export declare const SENSOR_STATES: readonly ["CRITICAL", "WARNING", "OPERATIONAL", "IDLE", "DISCONNECTED"];
export type SensorStateCode = typeof SENSOR_STATES[number];
export declare const sensorStateColor: (s: SensorStateCode, dark: boolean) => string;
interface Ring {
    title: string;
    total: number;
    /** In the middle, when it is not the count. */
    middle?: string;
    slices: {
        key: string;
        label: string;
        value: number;
        machines: FleetMachine[];
        always?: boolean;
    }[];
    /** Slice colour in the current theme. */
    color: (key: string, dark: boolean) => string;
}
/** Fleet summary: two rings, machines by risk and sensors by state, with the
 *  count in the middle; a slice lists its machines. */
export declare class FleetSummaryWidgetComponent extends FleetWidgetBase {
    protected redrawOnResize: boolean;
    rings: Ring[];
    /** Machines of the picked slice. */
    picked: {
        label: string;
        machines: FleetMachine[];
    } | null;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    private sensorCount;
    protected uptimeDays(): number | null;
    protected onFleet(): void;
    /** Labelled bars instead of rings. */
    get bars(): boolean;
    /** The parts of a ring of radius 62, a 2 px gap between them. */
    arcs(i: number): {
        key: string;
        label: string;
        value: number;
        color: string;
        dash: string;
        offset: number;
    }[];
    barColor(ring: number, key: string): string;
    barLabel(r: Ring): string;
    pick(ring: number, key: string, label: string): void;
    /** Back to the legend. */
    clearPick(): void;
    sliceColor(ring: number, key: string): string;
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetSummaryWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FleetSummaryWidgetComponent, "st-fleet-summary-widget", never, {}, {}, never, never, false, never>;
}
/** One line of the attention card. */
interface AttentionItem {
    level: 'bad' | 'warn' | 'info';
    title: string;
    detail: string;
    machine?: FleetMachine;
    action?: string;
    /** The action opens the machine's setup, not the machine. */
    setup?: boolean;
    /** The finding has no work order yet: offer to raise one. */
    finding?: FleetFinding;
}
/** Needs attention: the few things that need someone now, each with what,
 *  where, since when and the next click; quiet one-line "all fine" otherwise.
 *  Machines at medium risk or worse, offline sensors, overdue work orders,
 *  and machines that cannot be diagnosed yet (setup unfinished). */
export declare class AttentionWidgetComponent extends FleetWidgetBase implements OnInit {
    items: AttentionItem[];
    /** Machines with nothing to report. */
    fine: number;
    private overdue;
    private api2;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    protected onFleet(): void;
    creating: Set<string>;
    /** Raises a work order for the item's finding; the line then names it. */
    createWorkOrder(it: AttentionItem): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AttentionWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AttentionWidgetComponent, "st-attention-widget", never, {}, {}, never, never, false, never>;
}
export {};
