import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { EntityId } from '@shared/models/id/entity-id';
import { LifeRow } from './remaining-life.component';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { ConditionMonitoringApi, CouplingPhase, DiagnosisResult, Evidence, Finding, KeyRul, MachineDiagnosis, MeasurementPoint, PointTrend, FleetFinding, ZonePreset } from './condition-monitoring.models';
import { JudgedLevel } from './zone-levels';
import * as i0 from "@angular/core";
export interface ScoreCardWidgetSettings {
    kind: 'scoreCard' | 'diagnosisPanel';
    /** Dashboard state opened from "Not configured: X" (empty = none). */
    setupState: string;
    /** Refresh period, seconds (0 = only on load). */
    refreshSeconds: number;
    /** Diagnosis panel: also list the points without a finding. */
    showAllPoints: boolean;
    /** Score card: the classic card, or the machine summary (one sentence and the next step). */
    layout?: 'card' | 'summary';
    /** Diagnosis panel: a table of the bearings, H/V/A side by side, with the point cards on demand. */
    bearingsTable?: boolean;
    /** Diagnosis panel: only these parts of it, each part a card of its own (empty = everything in one card). */
    part?: '' | 'bearings' | 'severity' | 'life' | 'phase' | 'anomaly';
    /** Pages of the dashboard with the vibration charts, the bearings and the work orders, when they are not on this one. */
    chartState?: string;
    bearingState?: string;
    workState?: string;
}
export declare const scoreCardDefaultSettings: ScoreCardWidgetSettings;
/** Shared loading and navigation of the score card and diagnosis panel. */
export declare abstract class DiagnosisWidgetBase implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    protected cd: ChangeDetectorRef;
    ctx: WidgetContext;
    settings: ScoreCardWidgetSettings;
    diagnosis: MachineDiagnosis | null;
    loading: boolean;
    error: string;
    protected destroy$: Subject<void>;
    protected api: ConditionMonitoringApi;
    protected entity: EntityId | null;
    private live;
    protected readonly host: HTMLElement;
    protected constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected abstract scopeName(): string;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    protected onDiagnosis(_d: MachineDiagnosis): void;
    color(code?: string): string;
    scoreColor(score: number): string;
    /** How long a finding has stood ("3 d", "today"), from its alarm. */
    since(label: string): string;
    /** Where a point sits, without its axis: "Motor DE". */
    locationOf(p: MeasurementPoint): string;
    /** The place as the user named it ("Fan DE"), else its standard name. */
    placeName(p: MeasurementPoint): string;
    /** The place's own fault, or one that is only noticed there ("strongest at …", "heard from …"). */
    secondary(label: string): boolean;
    canOpenSetup(r?: DiagnosisResult): boolean;
    openSetup(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DiagnosisWidgetBase, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<DiagnosisWidgetBase, never, never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, true, never>;
}
/** Score card: the machine's health score, state with its reason, the top
 *  finding with its recommendation, and what lowers the score. */
export declare class ScoreCardWidgetComponent extends DiagnosisWidgetBase {
    topFinding: Finding | null;
    rul: KeyRul | null;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    protected onDiagnosis(d: MachineDiagnosis): void;
    private presets;
    /** The machine's active finding as the fleet knows it (alarm id, work order). */
    alarmFinding: FleetFinding | null;
    trendText: string;
    creatingWo: boolean;
    summaryOpen: boolean;
    /** The machine's state over the last 30 days, as bar segments (percent of the span). */
    stateSegments: {
        code: string;
        left: number;
        width: number;
        tip: string;
    }[];
    /** The latest state changes in words ("High risk since 21 Oct 09:00 · before: Medium risk"). */
    stateChanges: string;
    /** What the bar spans ("Last 30 days", or "Since 21 Oct" with less history). */
    stateSpan: string;
    private loadStateTimeline;
    private loadSummary;
    /** The point the top finding was found at. */
    private findingPoint;
    /** "the motor drive end" for the top finding's point. */
    get findingWhere(): string;
    private get preset();
    /** The limits the machine's zone comes from. */
    private get deciding();
    /** "Outside ISO 20816-3, limits are a guide only". */
    get outside(): {
        text: string;
        reason: string;
    } | null;
    /** Recordings that leave out the slow vibration which counts at this speed. */
    get tooShort(): string;
    get levels(): JudgedLevel[];
    get levelsClass(): string;
    /** The highest level that is only shown: an axial one that is not on a thrust bearing. */
    get notJudged(): {
        label: string;
        text: string;
    } | null;
    /** The one sentence: what, where, since when, how serious. */
    get story(): string;
    /** The facts under the sentence. */
    get facts(): {
        label: string;
        value: string;
    }[];
    /** The first sentence of the top finding's recommendation. */
    get nextStep(): string;
    showWorkOrder(): void;
    private goToOrder;
    createWorkOrder(): void;
    /** Days until a limit, rounded; null when not estimated. */
    days(ms?: number): number | null;
    get rulColor(): string;
    get score(): number | null;
    /** Ring arc length for the score (0..100) on a circle of radius 42. */
    get dash(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ScoreCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ScoreCardWidgetComponent, "st-score-card-widget", never, {}, {}, never, never, false, never>;
}
/** Diagnosis panel: every measurement point with its state, findings,
 *  evidence peaks and recommended actions. */
export declare class DiagnosisPanelWidgetComponent extends DiagnosisWidgetBase {
    readonly evidenceColumns: string[];
    readonly phaseColumns: string[];
    /** Phase as a card of its own: the differences behind the sentences. */
    pairsOpen: boolean;
    expanded: Set<string>;
    /** Name of every measurement point's place, for the severity chart. */
    placeNames: string[];
    /** Trend of each point's overall level over the last 30 days, by point index. */
    trends: Map<number, PointTrend>;
    readonly trendDays = 30;
    /** Remaining life and trend of every feature: overall levels, the sensors'
     *  other readings (acceleration, temperature, sound) and custom features. */
    featureRows: {
        label: string;
        measure: string;
        rul?: KeyRul;
        trend?: PointTrend['trend'];
    }[];
    /** What the remaining life card dates; null while it loads. */
    readonly lifeRows: import("@angular/core").WritableSignal<LifeRow[]>;
    readonly featureColumns: string[];
    /** Remaining life as a card of its own: one kind of reading at a time. */
    measure: string;
    private measurePicked;
    private rulRows;
    private trendRows;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    /** The card shows this part of the diagnosis. */
    shows(part: 'bearings' | 'life' | 'phase'): boolean;
    protected onDiagnosis(d: MachineDiagnosis): void;
    /** A remaining-life cell: "12 d", "now" past the limit, a word when it cannot be told. */
    rulCell(r: KeyRul | undefined, level: 'warning' | 'critical'): string;
    /** "Motor DE · Temperature": where, then what. */
    featureLabel(point: string | undefined, key: string): string;
    private buildFeatureRows;
    /** The latest reading with its unit. */
    nowCell(r: {
        measure: string;
        rul?: KeyRul;
        trend?: PointTrend['trend'];
    }): string;
    /** Kinds of readings there are rows for, in a fixed order. */
    get measures(): string[];
    get shownFeatures(): {
        label: string;
        measure: string;
        rul?: KeyRul;
        trend?: PointTrend["trend"];
    }[];
    setMeasure(m: string): void;
    /** Days until a limit, rounded; null when not estimated. */
    days(ms?: number): number | null;
    trendIcon(dir: string): string;
    private get ownFindings();
    /** What the phase across the coupling says, where a finding goes by it. */
    get couplingPhase(): CouplingPhase | undefined;
    /** A finding waits for a recording of both sides of the coupling. */
    get recordTogether(): boolean;
    /** The dashboard has the machine's Sensors page. */
    get sensorsPage(): boolean;
    openSensors(): void;
    /** Bearing locations whose point cards are open under the bearings table. */
    openGroups: Set<string>;
    /** Changes when a location is opened or closed. */
    get openedGroups(): string;
    /** One row per bearing location: H, V and A side by side, the trend of the
     *  worst axis and the findings there. */
    get bearingRows(): {
        key: string;
        label: string;
        cells: {
            [a: string]: {
                value: number | null;
                zone: string | null;
                index: number;
            } | undefined;
        };
        findings: {
            label: string;
            risk: string;
            secondary: boolean;
            stage?: number;
        }[];
        trend: number | null;
        state: string;
        worst: number;
        health: number | null;
    }[];
    toggleGroup(key: string): void;
    zoneOf(z: string | null): string;
    get visiblePoints(): {
        index: number;
        point: MeasurementPoint;
        result: DiagnosisResult;
        zones?: ZonePreset;
        outsideIso?: string;
        acceptedLevel?: import("./condition-monitoring.models").AcceptedLevel;
    }[];
    toggle(key: string): void;
    percent(v: number): string;
    /** Show this evidence peak on the spectrum widget of the same dashboard. */
    showPeak(pointIndex: number, fault: string, e: Evidence): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DiagnosisPanelWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DiagnosisPanelWidgetComponent, "st-diagnosis-panel-widget", never, {}, {}, never, never, false, never>;
}
