/** Shared models and REST calls of the condition-monitoring widgets
 *  (spectrum chart, zone bar, score card, diagnosis panel, machine setup,
 *  limits editor). The backend lives in `api/src/controllers/machine.rs`
 *  and `analytics_waveform.rs`. */
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Observable, OperatorFunction, Subject } from 'rxjs';
import { EntityId } from '@shared/models/id/entity-id';
import { WidgetContext } from '@home/models/widget-component.models';
import { RepairCheck, RootCause, Watcher } from './work-order.models';
export declare const MACHINE_MODEL_ATTRIBUTE = "machineModel";
/** The setup of a machine taken out of monitoring. */
export declare const REMOVED_MODEL_ATTRIBUTE = "machineModelRemoved";
export declare const LIMITS_ATTRIBUTE = "limits";
/** Photos of the machine: `[{link, title, caption, ts}]`, images in the image library. */
export declare const MACHINE_PHOTOS_ATTRIBUTE = "machinePhotos";
/** A person's comment on a finding. */
export interface FindingComment {
    id: string;
    ts: number;
    text: string;
    author: string;
    /** Id of the comment this one answers (one level: replies hang off a top-level comment). */
    replyTo?: string;
    /** Answers to this comment, oldest first (filled for top-level comments). */
    replies?: FindingComment[];
}
export interface MachinePhoto {
    link: string;
    title?: string;
    caption?: string;
    ts: number;
}
/** What the measurement points are shown on: {@link MachinePointImage}. */
export declare const MACHINE_POINT_IMAGE_ATTRIBUTE = "machinePointImage";
/** The image behind the measurement points of a machine. */
export interface MachinePointImage {
    mode: 'drawing' | 'photo';
    /** Link of the photo in use, one of the machine's photos. */
    photo?: string;
    /** Per photo: location (mount point id or its own name) to [x, y] as fractions of the image. */
    positions?: {
        [photo: string]: {
            [location: string]: [number, number];
        };
    };
}
/** Device attribute: `{[spectrumKey]: ts}` of the spectrum kept as the baseline. */
export declare const SPECTRUM_BASELINE_ATTRIBUTE = "spectrumBaseline";
/** Device attribute: `{[soundKey]: blockId}` of the clip marked as the baseline. */
export declare const SOUND_BASELINE_ATTRIBUTE = "soundBaseline";
export type Axis = 'HORIZONTAL' | 'VERTICAL' | 'AXIAL';
export interface BearingGeometry {
    rollingElements: number;
    elementDiameter: number;
    pitchDiameter: number;
    contactAngleDeg?: number;
}
export interface BearingMultipliers {
    bpfo: number;
    bpfi: number;
    bsf: number;
    ftf: number;
}
export interface BearingRef {
    name?: string;
    designation?: string;
    geometry?: BearingGeometry;
    multipliers?: BearingMultipliers;
    /** Shaft of the machine train the bearing carries (absent: the input shaft). */
    shaft?: string;
    /** Counted (or maker's) rolling elements, replacing the catalogue's estimate. */
    rollingElements?: number;
    /** "friction": plain (journal) bearing, no defect frequencies. Absent: anti-friction. */
    kind?: 'friction';
}
export interface GearStage {
    name?: string;
    teeth: number;
    matingTeeth?: number;
    /** Shaft the driving gear sits on (absent: the input shaft). */
    shaft?: string;
}
/** A counted part whose pass frequency is count × its shaft's speed. */
export interface PassElement {
    kind: 'blades' | 'lobes' | 'screws' | 'pistons' | 'sprocket' | 'bolts' | 'jaws' | string;
    count: number;
    shaft?: string;
}
/** A shaft of the machine train other than the input shaft. */
export interface Shaft {
    name: string;
    /** Input rpm divided by this shaft's rpm (35 for a 1:35 gearbox output). */
    ratio: number;
    vanes?: number;
}
/** The web a roll carries (paper, film, textile, strip) and what touches the roll. */
export interface RollWeb {
    diameterMm?: number;
    /** Usual speed of the web, m/min. */
    speed?: number;
    /** Telemetry key with its measured speed, m/min, on the roll or on what it is part of. */
    speedKey?: string;
    loops?: {
        name?: string;
        lengthM?: number;
    }[];
    nips?: {
        name?: string;
        diameterMm?: number;
    }[];
}
/** Turns per minute of a roll at a speed of the web (m/min). */
export declare const rollRpm: (diameterMm: number, speed: number) => number | null;
export interface Belt {
    driverPulleyMm: number;
    drivenPulleyMm: number;
    lengthMm: number;
}
export type AxialDirection = 'TO_DRIVEN' | 'TO_DRIVE';
export interface MeasurementPoint {
    name: string;
    mountPoint?: string;
    axis?: Axis;
    deviceId?: string;
    /** Sensor by name, used until a device is picked (Solution hub templates). */
    deviceName?: string;
    spectrumKey?: string;
    envelopeKey?: string;
    overallKey?: string;
    /** Sound channel of the sensor (clips from `/api/v1/{token}/sound`). */
    soundKey?: string;
    /** Shaft of the machine train the sensor measures (absent: the input shaft). */
    shaft?: string;
    /** Names of the machine's bearings this sensor sits on (up to three). */
    bearings?: string[];
    /** An axial point on a thrust bearing: its level is judged like a radial one. */
    thrustBearing?: boolean;
    /** Which way an axial point's sensor axis points, along the drive train. */
    axialDirection?: AxialDirection;
    /** Part of a piston compressor it sits on. */
    part?: string;
}
export type FlowUnit = 'm3/h' | 'l/s' | 'gpm';
export type PressureUnit = 'bar' | 'kpa' | 'psi' | 'm';
export type PowerUnit = 'kw' | 'w' | 'hp';
export declare const FLOW_UNITS: FlowUnit[];
export declare const PRESSURE_UNITS: PressureUnit[];
export declare const POWER_UNITS: PowerUnit[];
/** To m³/h, the unit the performance figures use. */
export declare const flowToM3h: (unit: FlowUnit | undefined, v: number) => number;
export interface CurvePoint {
    flow: number;
    /** m */
    head: number;
    /** % */
    efficiency?: number;
}
/** The pump section of a machine setup. */
export interface PumpSetup {
    flowKey?: string;
    flowUnit?: FlowUnit;
    headKey?: string;
    suctionPressureKey?: string;
    dischargePressureKey?: string;
    pressureUnit?: PressureUnit;
    powerKey?: string;
    powerUnit?: PowerUnit;
    /** kg/m³, default water 998. */
    density?: number;
    bepFlow?: number;
    bepHead?: number;
    bepEfficiency?: number;
    /** %, default 92. */
    motorEfficiency?: number;
    curve?: CurvePoint[];
    energyPrice?: number;
    currency?: string;
    /** kWh/m³ when the pump was known good, to compare against. */
    baselineSpecificEnergy?: number;
}
export type PumpState = 'NO_DATA' | 'STOPPED' | 'LOW_FLOW' | 'NEAR_BEP' | 'HIGH_FLOW' | 'RUNNING';
export interface PumpPerformance {
    state: PumpState;
    ts?: number;
    flowM3h?: number;
    headM?: number;
    powerKw?: number;
    hydraulicKw?: number;
    efficiency?: number;
    expectedEfficiency?: number;
    specificEnergy?: number;
    bepRatio?: number;
    expectedHead?: number;
    headDeviation?: number;
    costPerHour?: number;
    lossCostPerDay?: number;
    /** Specific energy against the baseline, %, and what the extra costs per day. */
    baselineDeviation?: number;
    baselineCostPerDay?: number;
    currency?: string;
    /** What the datasheet gives at this flow, kW. */
    expectedHydraulicKw?: number;
    expectedPowerKw?: number;
    bepFlowM3h?: number;
    bepHeadM?: number;
    /** Flow range without a finding, % of the best efficiency flow. */
    recommendedFlow?: [number, number];
    /** The datasheet curve: m³/h, m, and % with the motor's efficiency included. */
    curve?: CurvePoint[];
    findings: Finding[];
}
/** Efficiency of a pump over time, and where it ran in the last 24 hours. */
export interface PumpHistory {
    days: number;
    /** No efficiency where the pump stood: the line breaks there. */
    trend: {
        ts: number;
        efficiency: number | null;
    }[];
    points: {
        ts: number;
        flowM3h: number;
        headM?: number;
        efficiency?: number;
    }[];
}
export type ElectricalUnit = 'A' | 'kA' | 'V' | 'kV' | 'W' | 'kW' | 'MW' | '%';
/** Where one electrical reading comes from. */
export interface ElectricalReading {
    deviceId?: string;
    deviceName?: string;
    key?: string;
    unit?: ElectricalUnit;
}
export interface ElectricalLimit {
    warning: number;
    critical: number;
}
export interface ElectricalLimits {
    load: ElectricalLimit;
    currentUnbalance: ElectricalLimit;
    voltageUnbalance: ElectricalLimit;
    voltageDifference: ElectricalLimit;
}
export type ElectricalReadingName = 'currentL1' | 'currentL2' | 'currentL3' | 'voltage1' | 'voltage2' | 'voltage3' | 'power' | 'powerFactor';
/** The electrical section of a machine setup: nameplate, readings, limits. */
export interface ElectricalSetup {
    ratedVoltage?: number;
    ratedCurrent?: number;
    ratedPowerFactor?: number;
    /** % */
    efficiency?: number;
    ratedSpeed?: number;
    energyPrice?: number;
    currency?: string;
    supply?: 'direct' | 'drive';
    voltageBetween?: 'phases' | 'phaseAndNeutral';
    readings?: {
        [k in ElectricalReadingName]?: ElectricalReading;
    };
    limits?: ElectricalLimits;
}
export type ElectricalState = 'NO_DATA' | 'STOPPED' | 'STARTING' | 'RUNNING';
export type ElectricalCheckState = 'NORMAL' | 'WARNING' | 'CRITICAL' | 'NOT_JUDGED' | 'NOT_MONITORED';
/** What the diagnosis says about a machine's motor. */
export interface ElectricalStatus {
    state: ElectricalState;
    ts?: number;
    current: (number | null)[];
    voltage: (number | null)[];
    voltageBetween: 'phases' | 'phaseAndNeutral';
    supply: 'direct' | 'drive';
    load?: number;
    loadEstimated: boolean;
    currentAverage?: number;
    currentUnbalance?: number;
    /** Between phases. */
    voltageAverage?: number;
    voltageUnbalance?: number;
    voltageDifference?: number;
    powerFactor?: number;
    powerKw?: number;
    powerCalculated: boolean;
    ratedPowerKw?: number;
    ratedCurrent?: number;
    ratedVoltage?: number;
    ratedPowerFactor?: number;
    limits: ElectricalLimits;
    lostPhases?: number[];
    checks: {
        id: string;
        state: ElectricalCheckState;
        why?: string;
    }[];
    /** Vibration at load x: intercept + slope · x, give or take band. */
    usualVibration?: {
        intercept: number;
        slope: number;
        band: number;
        minLoad: number;
        maxLoad: number;
        count: number;
    };
    vibration?: {
        load: number;
        vibration: number;
        usual: number;
        ts: number;
    };
    /** Over the last 30 days. */
    runningHours?: number;
    energyKwh?: number;
    energyCost?: number;
    energyPrice?: number;
    currency?: string;
    findings: Finding[];
    sources: {
        entityType: string;
        id: string;
        key: string;
    }[];
}
/** The motor's readings over a period; null where nothing came. */
export interface ElectricalHistory {
    days: number;
    ts: number[];
    current: (number | null)[][];
    voltage: (number | null)[][];
    power: (number | null)[];
    powerFactor: (number | null)[];
    /** Vibration over the load in the last 30 days. */
    vibration: {
        ts: number;
        load: number;
        vibration: number;
    }[];
}
/** Dashboard page with a machine's electrical data. */
export declare const ELECTRICAL_STATE = "machine_electrical";
/** Colours of the three phases, in every electrical chart and table. */
export declare const phaseColors: (dark: boolean) => string[];
/** Status colour of a pump state. */
export declare const pumpStateColor: (s?: PumpState) => string;
export interface MachineModel {
    machineType?: string;
    /** Design of the type, for example "centrifugal". */
    subtype?: string;
    /** Rated power (kW), for the ISO class. */
    powerKw?: number;
    /** How it is watched: sensors (also when absent), route or breakdown. */
    monitoring?: string;
    /** What its failure means for the plant: A, B or C. */
    criticality?: string;
    role?: string;
    /** rigid | flexible (ISO 20816-3 support class). */
    foundation?: string;
    mounting?: string;
    orientation?: string;
    /** between-bearings, overhung (cantilever) or direct-coupled. */
    rotorSupport?: string;
    /** single or multi. */
    stageType?: string;
    /** direct, gearbox, belt, chain, variable-speed. */
    trainType?: string;
    /** Tailors the bearing advice. */
    lubrication?: string;
    /** Tailors the misalignment advice. */
    coupling?: string;
    /** Shaft height of the motor or generator, mm. */
    shaftHeightMm?: number;
    /** What drives a generator: engine, turbine or other. */
    drivenBy?: string;
    /** ISO 20816-9 class of the gearbox beside the machine. */
    gearboxClass?: string;
    rpm?: number;
    rpmKey?: string;
    lineFrequencyHz?: number;
    bearings?: BearingRef[];
    gears?: GearStage[];
    vanes?: number;
    /** Other counted parts (blades, lobes, screws, pistons, sprocket teeth, coupling bolts or jaws). */
    passElements?: PassElement[];
    belt?: Belt;
    web?: RollWeb;
    shaftHarmonics?: number;
    /** Further shafts of the machine train, each with its speed ratio. */
    shafts?: Shaft[];
    zonePreset?: string;
    /** Own limits A/B, B/C and C/D, mm/s, of a class without limits (ISO 2372 V and VI). */
    zoneLimits?: number[];
    idleBelow?: number;
    points?: MeasurementPoint[];
    customFeatures?: CustomFeature[];
    pump?: PumpSetup;
    electrical?: ElectricalSetup;
}
/** A user-defined band of the velocity or envelope spectrum with limits. */
export interface CustomFeature {
    name: string;
    bandHz?: [number, number];
    /** In orders of running speed; wins over bandHz. */
    bandOrders?: [number, number];
    spectrum?: 'velocity' | 'envelope';
    measure?: 'rms' | 'peak';
    /** Lowest of the three levels: above it the value is watched. */
    operational?: number;
    warning?: number;
    critical?: number;
    /** Unit of the value and limits, for the messages. */
    unit?: string;
    /** Axis it applies to; absent = every axis. */
    axis?: Axis;
    recommendation?: string;
    /** Point indexes; empty = every point. */
    points?: number[];
}
export interface CatalogueBearing {
    designation: string;
    manufacturer?: string;
    type?: string;
    rollingElements: number;
    elementDiameter: number;
    pitchDiameter: number;
    contactAngleDeg?: number;
    boreMm?: number;
    outsideDiameterMm?: number;
    widthMm?: number;
    /** Rolling elements estimated from the ISO size, not taken from a maker. */
    estimated?: boolean;
    source?: string;
}
export interface BearingSearchRow {
    bearing: CatalogueBearing;
    multipliers?: BearingMultipliers;
    /** Tenant library (maker data), published geometry, or estimated from the ISO size. */
    origin?: 'TENANT' | 'PUBLISHED' | 'ESTIMATED';
}
/** One bearing of the tenant's own library (from the maker's data sheet). */
export interface LibraryBearing {
    designation: string;
    manufacturer?: string;
    multipliers?: BearingMultipliers;
    geometry?: BearingGeometry;
    boreMm?: number;
    outsideDiameterMm?: number;
    source?: string;
}
/** Columns of the bearing library CSV. */
export declare const BEARING_LIBRARY_CSV_COLUMNS: string[];
export type BearingOrigin = 'TENANT' | 'PUBLISHED' | 'ESTIMATED';
export type BearingLibraryView = 'all' | 'own' | 'catalogue';
export declare const BEARING_TYPES: string[];
/** One line of the bearing library: an own bearing or one of the built-in catalogue. */
export interface BearingLibraryRow {
    designation: string;
    /** Absent for a size every maker has. */
    manufacturer?: string;
    type?: string;
    geometry?: BearingGeometry;
    boreMm?: number;
    outsideDiameterMm?: number;
    widthMm?: number;
    source?: string;
    multipliers?: BearingMultipliers;
    origin: BearingOrigin;
    /** The catalogue has figures for this number. */
    builtIn: boolean;
}
export interface BearingLibraryPage {
    data: BearingLibraryRow[];
    totalElements: number;
    /** Bearings per view, without search and filters. */
    counts: {
        all: number;
        own: number;
        catalogue: number;
    };
}
export type MarkerFamily = 'shaft' | 'bearing' | 'gear' | 'vane' | 'belt' | 'web' | 'electrical';
export interface FrequencyMarker {
    id: string;
    family: MarkerFamily;
    label: string;
    hz: number;
    order: number;
}
export interface KinematicsResult {
    shaftHz: number;
    markers: FrequencyMarker[];
    bearings: (BearingMultipliers | null)[];
    warnings: string[];
    /** Rolling elements behind each bearing's frequencies (null: given as multipliers). */
    ballSets?: ({
        rollingElements: number;
        estimated: boolean;
    } | null)[];
}
/** What a level is measured in. */
export type LevelQuantity = 'velocity' | 'displacement' | 'acceleration' | 'displacementPeakToPeak';
/** Zone boundaries of a quantity judged beside the velocity. */
export interface QuantityLimits {
    quantity: LevelQuantity;
    boundaries: (number | null)[];
    /** Judged only on a shaft below 600 rpm. */
    slowOnly: boolean;
}
export interface ZonePreset {
    id: string;
    name: string;
    standard: string;
    quantity: string;
    unit: string;
    /** Where zones B, C and D begin; empty for a `custom` class, null where the standard gives no limit. */
    boundaries: (number | null)[];
    /** Limits of the other quantities the standard judges. */
    more?: QuantityLimits[];
    zones: string[];
    description: string;
    /** The standard gives this class no limits: the machine setup brings its own. */
    custom?: boolean;
}
/** Limits of a part of the machine, or of what stands beside it. */
export interface PartLimits {
    part: string;
    zones: ZonePreset;
}
/** `POST /api/machine/limits`: what a setup, saved or not, is judged by. */
export interface SetupLimits {
    /** The class a new machine with this setup starts with. */
    startClass?: string | null;
    zones?: ZonePreset | null;
    /** Why its standard does not cover the machine (`condition-monitoring.outside-iso-reason`). */
    outsideIso?: string | null;
    /** Classes made for this kind of machine, while it is judged by another. */
    suggested: string[];
    /** The subtype these classes need, while the setup names none. */
    suggestedSubtype?: string;
    /** Each part of a piston compressor. */
    parts: PartLimits[];
    /** motor, gearbox or generator, judged by limits of their own. */
    beside: PartLimits[];
    points: {
        zones?: ZonePreset | null;
        levelJudged: boolean;
        everyAxis: boolean;
        outsideIso?: string;
    }[];
}
export interface LimitPair {
    warning: number;
    critical: number;
}
export interface LimitSuggestion {
    samples: number;
    spanMs: number;
    min?: number;
    max?: number;
    median?: number;
    p95?: number;
    robustSpread?: number;
    statistical?: LimitPair;
    zonePreset?: LimitPair;
    suggested?: LimitPair;
    reason?: string;
}
export interface LimitSuggestionResponse {
    startTs: number;
    endTs: number;
    zonePreset?: string;
    keys: {
        [key: string]: LimitSuggestion;
    };
}
/** Stored limits per key: `{ key: { warning, critical, operational } }`.
 *  Below the operational level the machine counts as idle. */
export type KeyLimits = {
    [key: string]: {
        warning?: number;
        critical?: number;
        operational?: number;
    };
};
export type Risk = 'LOW' | 'MEDIUM' | 'HIGH' | 'HIGHEST';
export type StateCode = 'NOT_OPERATIONAL' | 'NOT_CONFIGURED' | 'NO_SPECTRUM' | 'LOW_RISK' | 'MEDIUM_RISK' | 'HIGH_RISK' | 'HIGHEST_RISK';
export interface DiagnosisState {
    code: StateCode;
    label: string;
    reason: string;
    field?: string;
}
export interface Evidence {
    markerId: string;
    label: string;
    expectedHz: number;
    hz: number;
    amplitude: number;
    aboveFloor: number;
    /** true: envelope spectrum (g); false: velocity spectrum (mm/s); absent on evidence stored before the flag. */
    envelope?: boolean;
}
/** A level that jumped between two readings and stayed there. */
export interface LevelStep {
    /** First reading of the new level, last one of the old. */
    ts: number;
    lastBefore: number;
    before: number;
    after: number;
    /** The change that counts: a quarter of the limit of zone C. */
    limit: number;
    direction: 'up' | 'down';
    /** One line made it, all of them by the same share, or several. */
    mover?: {
        kind: 'line' | 'all' | 'several';
        markerId?: string;
        label?: string;
        hz?: number;
    };
}
export interface SuddenChange extends LevelStep {
    rpm?: number;
    /** Work order finished at that time. */
    workOrder?: {
        id: string;
        code: string;
        title: string;
        ts: number;
    };
}
/** The level a person took as the usual one after a sudden change. */
export interface AcceptedLevel {
    point: string;
    deviceId: string;
    key: string;
    stepTs: number;
    before: number;
    level: number;
    ts: number;
    userName: string;
    reason: string;
}
/** How far a bearing's damage has gone. */
export interface DamageStage {
    /** 1 to 4; none: see `unknown`. */
    stage?: number;
    unknown?: 'no-envelope' | 'uncertain-bearing';
    /** Each stage and when it was first seen. */
    reached?: {
        stage: number;
        ts: number;
    }[];
    /** Acceleration against that of the healthy bearing. */
    levelRatio?: number;
}
/** Phase between the two sides of the coupling at running speed. */
export interface CouplingPhase {
    between: [string, string];
    axis: Axis;
    /** 0..180. */
    diffDeg: number;
    captureTs: number;
    captures: number;
}
export interface Finding {
    /** Only heard here: the place where it is stronger. */
    strongestAt?: string;
    damage?: DamageStage;
    couplingPhase?: CouplingPhase;
    /** Both sides of the coupling: recorded together, they tell unbalance from misalignment. */
    recordTogether?: [string, string];
    change?: SuddenChange;
    /** Not judged now, but its alarm stands: the reading it was last seen in. */
    lastSeen?: number;
    fault: string;
    label: string;
    confidence: number;
    risk: Risk;
    evidence: Evidence[];
    recommendation: string;
}
export interface ScoreDeduction {
    reason: string;
    points: number;
}
export interface DiagnosisResult {
    state: DiagnosisState;
    risk?: Risk;
    zone?: string;
    /** The overall level the zone and score were taken from. */
    overall?: number;
    /** The levels judged beside it: µm RMS, m/s² RMS, µm peak to peak. */
    displacement?: number;
    acceleration?: number;
    displacementPeakToPeak?: number;
    /** Which of them the zone comes from, when more than one was judged. */
    zoneBy?: LevelQuantity;
    /** Name of the class the zone comes from. */
    zoneClass?: string;
    /** false: the level is shown, but counts for no zone, score or level alarm. */
    levelJudged?: boolean;
    /** The recording is too short for the slow vibration that counts here. */
    recordingTooShort?: boolean;
    recordingSeconds?: number;
    score?: {
        score: number;
        deductions: ScoreDeduction[];
    };
    findings: Finding[];
    markers: FrequencyMarker[];
    warnings: string[];
}
export interface MissingField {
    field: string;
    message: string;
    blocking: boolean;
}
export interface PointTrend {
    index: number;
    point: string;
    key: string;
    trend?: {
        min: number;
        max: number;
        avg: number;
        start: number;
        end: number;
        changePct?: number;
        slopePerDay: number;
        direction: 'RISING' | 'FALLING' | 'STEADY';
        samples: number;
    } | null;
}
export interface MachineDiagnosis {
    machine: DiagnosisResult;
    points: {
        index: number;
        point: MeasurementPoint;
        result: DiagnosisResult;
        /** Its limits, where they are not the machine's. */
        zones?: ZonePreset;
        outsideIso?: string;
        acceptedLevel?: AcceptedLevel;
    }[];
    /** Steps of the level that stand, one per measurement point. */
    suddenChanges?: (LevelStep & {
        point: string;
        deviceId: string;
        key: string;
    })[];
    missing: MissingField[];
    /** The setup's zone preset id. */
    zonePreset?: string;
    /** The zones the machine is judged by, with its own limits where the standard has none. */
    zones?: ZonePreset;
    /** Why its standard does not cover the machine: the limits are a guide then. */
    outsideIso?: string;
    /** Overall levels below this mean the machine is standing. */
    idleBelow?: number;
    /** Pump energy and efficiency, when the setup has a pump section. */
    pump?: PumpPerformance;
    /** The machine's motor, when the setup has its electrical readings. */
    electrical?: ElectricalStatus;
    /** 0–100 per bearing of the setup, from its defect findings. */
    bearingHealth?: {
        name: string;
        score: number;
        defects: string[];
    }[];
    /** Since when (ms) each active finding stands, by its label. */
    findingSince?: {
        [label: string]: number;
    };
    /** 1X phase between channels captured together. */
    phase?: PhaseAnalysis;
}
/** 1X phase of one capture taken on several channels at once. */
export interface PhaseAnalysis {
    captureTs: number;
    readings: {
        point: number;
        name: string;
        location: string;
        axis?: string;
        hz: number;
        amplitude: number;
        phaseDeg: number;
        reliable: boolean;
    }[];
    pairs: {
        a: number;
        b: number;
        label: string;
        diffDeg: number;
    }[];
    notes: {
        fault: string;
        supports: boolean;
        text: string;
        locations: string[];
    }[];
}
/** Index of the point to show first: where the machine's top finding is, else the highest level. */
export declare const topPointIndex: (d: MachineDiagnosis | null) => number;
export type SensorHealthState = 'OK' | 'ATTENTION' | 'OFFLINE' | 'UNKNOWN';
/** `GET /api/sensor/{deviceId}/health`: what the sensor reports about itself. */
export interface SensorHealth {
    state: SensorHealthState;
    issues: string[];
    /** Housekeeping worth a look but not a problem with the data (restarts). */
    notes?: string[];
    active: boolean | null;
    lastActivityTs: number | null;
    lastConnectTs: number | null;
    rssi: {
        value: number;
        ts: number;
        level: 'GOOD' | 'FAIR' | 'POOR';
    } | null;
    /** Wi-Fi and Bluetooth signal, when the sensor reports both. */
    wifiRssi?: {
        value: number;
        ts: number;
        level: 'GOOD' | 'FAIR' | 'POOR';
    } | null;
    bleRssi?: {
        value: number;
        ts: number;
        level: 'GOOD' | 'FAIR' | 'POOR';
    } | null;
    snr: {
        value: number;
        ts: number;
    } | null;
    battery: {
        value: number;
        unit: '%' | 'V';
        ts: number;
        low: boolean;
    } | null;
    reboots: {
        count: number;
        days: number;
    } | null;
    firmware: {
        version: any;
        ts: number;
    } | null;
    lastCaptureTs: number | null;
    settings: {
        state: string;
        pending: boolean;
        mismatches: number;
    };
    /** What the sensor says about itself: hardware version, network, MAC addresses. */
    device?: {
        [field: string]: any;
    };
    /** The sensor's own offline timeout (server attribute inactivityTimeout), ms. */
    inactivityTimeoutMs?: number | null;
    /** Bluetooth on or off and the status LED's code, as the sensor reports them. */
    bluetooth?: {
        on: boolean;
        ts: number;
    } | null;
    led?: {
        value: number;
        ts: number;
    } | null;
    /** Link to the maker's datasheet (server attribute datasheetUrl). */
    datasheetUrl?: string | null;
    /** The sensor reports a supply (high-voltage) fault. */
    hvFault?: boolean | null;
    /** The sensor's own rating of its readings against the limits it holds (iVibe Detail). */
    sensorVerdict?: {
        items: SensorVerdictItem[];
        ts: number;
    } | null;
}
export interface SensorVerdictItem {
    key: string;
    value: number | null;
    state: 'NORMAL' | 'CAUTION' | 'WARNING';
    limit: number | null;
}
export interface SpectrumRow {
    id: string;
    pipelineId: string;
    entityId: string;
    key: string;
    ts: number;
    freqStartHz: number;
    freqStepHz: number;
    binCount: number;
    bins: number[];
}
/** Amplitudes of a stored spectrum: pipeline FFTs store power, sensors
 *  upload amplitudes (the same rule the diagnosis applies). */
export declare const spectrumAmplitudes: (row: SpectrumRow) => number[];
/** Velocity (mm/s), acceleration derived from it (g), or envelope (g). */
export type SpectrumView = 'velocity' | 'acceleration' | 'envelope';
/** The acceleration spectrum, g, of a stored velocity spectrum (mm/s): times 2πf. */
export declare const accelerationAmplitudes: (row: SpectrumRow) => number[];
/** CSS colour per state or risk, for dots and status labels. */
export declare const stateColor: (code?: StateCode | Risk) => string;
/** Where a bearing lies on the severity chart of ISO 13373-3. */
export type BearingSeverity = 'below-range' | 'not-judged' | 'normal' | 'warning' | 'alarm';
/** Newest peak and RMS acceleration (m/s², 10 Hz to 10 kHz) of a place, in its worst direction. */
export interface BearingReading {
    axis?: 'HORIZONTAL' | 'VERTICAL' | 'AXIAL';
    ts: number;
    rms: number;
    peak: number;
    /** Where the measured band ends, Hz. */
    bandHz?: number;
    severity: BearingSeverity;
    trail: {
        ts: number;
        rms: number;
        peak: number;
    }[];
}
export interface BearingSeverities {
    days: number;
    notUsed?: 'gearbox' | 'noise' | 'plain-bearings';
    bearings: {
        place: string;
        points: number[];
        reading?: BearingReading;
    }[];
}
export type AnomalyState = 'no-readings' | 'learning' | 'waiting' | 'normal' | 'anomaly' | 'sensor-fault';
export type AnomalyKind = 'sudden-change' | 'speed-and-load' | 'combination' | 'slow-drift' | 'unstable' | 'sensor-fault' | 'new-pattern' | 'sound' | 'similar' | 'running';
export type AnomalyQuantity = 'velocity' | 'acceleration' | 'peak' | 'kurtosis' | 'bearing-rms' | 'bearing-peak' | 'temperature' | 'current' | 'voltage' | 'power-factor';
/** A reading that differs from what is expected at this speed and load. */
export interface ReadingAnomaly {
    place: string;
    quantity: AnomalyQuantity;
    axis?: 'HORIZONTAL' | 'VERTICAL' | 'AXIAL';
    phase?: number;
    /** The most specific first. */
    kinds: AnomalyKind[];
    since: number;
    expected?: number;
    measured?: number;
    /** The fault the diagnosis names at this place. */
    fault?: string;
}
/** A line in the spectrum or the sound that was not there, or has grown. */
export interface LineAnomaly {
    place: string;
    axis?: 'HORIZONTAL' | 'VERTICAL' | 'AXIAL';
    view: 'spectrum' | 'envelope' | 'sound';
    hz: number;
    /** Over the running speed, where that is known. */
    order?: number;
    /** How many times its usual height. */
    times: number;
    new: boolean;
    since: number;
    /** What the machine has at this frequency. */
    name?: string;
    fault?: string;
}
/** A machine held against its own learned normal behaviour. */
export interface MachineAnomalies {
    state: AnomalyState;
    since?: number;
    days: number;
    limit: number;
    ts?: number;
    score?: number;
    noScore?: 'outside-speed' | 'outside-load' | 'incomplete';
    scores: {
        ts: number;
        score: number;
    }[];
    progress?: {
        days: number;
        recordings: number;
        ofDays: number;
        ofRecordings: number;
    };
    waitingFor?: string;
    /** Speed in rpm, load in %. */
    learned?: {
        recordings: number;
        from: number;
        to: number;
        speed?: [number, number];
        load?: [number, number];
    };
    readings: ReadingAnomaly[];
    more: number;
    lines: LineAnomaly[];
    moreLines: number;
    /** Levels above those of the similar machines; how many these are, with this one. */
    above: {
        quantity: AnomalyQuantity;
        usual: number;
        measured: number;
        since: number;
    }[];
    similar: number;
    /** Hours or starts per day unlike the usual ones. */
    running?: {
        hours: boolean;
        usual: number;
        now: number;
        since: number;
    };
    sensors: {
        place: string;
        axis?: 'HORIZONTAL' | 'VERTICAL' | 'AXIAL';
        fault: 'frozen' | 'impossible' | 'missing' | 'dead-axis' | 'weak';
        since: number;
    }[];
    checks: {
        kind: AnomalyKind;
        state: 'normal' | 'anomaly' | 'not-checked';
        reason?: string;
    }[];
}
/** Zone colours A..D (green, yellow, orange, red); extra zones reuse red. */
export declare const ZONE_COLORS: string[];
export declare const zoneColor: (index: number) => string;
export interface WaveformMeta {
    id: string;
    entityId: string;
    key: string;
    captureTs: number;
    sampleRateHz: number;
    sampleCount: number;
    metadata?: any;
}
export type RulState = 'INSUFFICIENT_DATA' | 'NO_LIMITS' | 'STABLE' | 'DEGRADING' | 'BEYOND_WARNING' | 'BEYOND_CRITICAL';
/** Remaining life of one key (`GET /api/machine/rul/...`). */
export interface KeyRul {
    point?: string;
    key: string;
    state: RulState;
    reason: string;
    timeToWarningMs?: number;
    timeToCriticalMs?: number;
    confidence: number;
    /** The latest level and the limits it is held against. */
    current?: number;
    warning?: number;
    critical?: number;
    model?: 'linear' | 'exponential';
    /** With 80 % probability the critical limit is reached between these times from now. */
    outlook?: {
        fromMs: number;
        toMs: number;
        chances: {
            days: number;
            probability: number;
        }[];
    };
    /** A damaged bearing: its high-frequency level against the healthy one, until stage 4. */
    damage?: {
        label: string;
        fault: string;
        stage: number;
    };
    /** Means of the readings behind the estimate, oldest first. */
    trail?: [number, number][];
}
export interface SoundUploadResult {
    blockId: string;
    key: string;
    ts: number;
    durationS?: number;
    levelDb?: number;
    peakDb?: number;
    crest?: number;
}
export interface WaveformBlock extends WaveformMeta {
    samples: number[];
}
export type CaptureState = 'NONE' | 'SENT' | 'RECEIVED' | 'PARTLY_RECEIVED' | 'TIMEOUT';
export interface CaptureRequest {
    state: CaptureState;
    requestId?: string;
    ts?: number;
    timeoutTs?: number;
    keys?: string[];
    received?: {
        key: string;
        captureTs: number;
        sampleRateHz: number;
        samples: number;
    }[];
}
export interface SensorSettingsCheck {
    state: 'IN_SYNC' | 'MISMATCH' | 'NOT_REPORTED' | 'NOTHING_SENT';
    pending: boolean;
    sent?: any;
    sentTs?: number;
    reported?: any;
    reportedTs?: number;
    lastWaveform?: {
        sampleRateHz: number;
        samples: number;
        key: string;
        captureTs: number;
    };
    mismatches: {
        key: string;
        sent: any;
        reported: any;
        source: 'reported' | 'waveform';
    }[];
    /** The sensor reports its settings under its own names (Fmax, LOR…). */
    standardNames?: boolean;
}
export interface FleetFinding {
    alarmId: string;
    type: string;
    label: string;
    severity: 'CRITICAL' | 'MAJOR' | 'MINOR' | 'WARNING' | 'INDETERMINATE';
    acknowledged: boolean;
    startTs: number;
    fault?: string;
    risk?: Risk;
    confidence?: number;
    point?: string;
    points?: string[];
    recommendation?: string;
    /** The one thing to do next, out of the recommendation. */
    nextStep?: string;
    evidence?: Evidence[];
    details?: any;
    workOrder?: {
        id: string;
        code: string;
        status: WorkOrderStatus;
        team?: string;
    } | null;
}
/** Steps of a machine setup, in the Setup page's order. */
export type SetupStep = 'type' | 'speed' | 'class' | 'bearings' | 'sensors';
export interface SetupStatus {
    configured: boolean;
    done: number;
    total: number;
    /** Steps still open. */
    missing: SetupStep[];
    /** Positions that wait for their sensor ("Motor DE"). */
    openPositions: string[];
}
export interface FleetMachine {
    entityType: 'ASSET' | 'DEVICE';
    id: string;
    name: string;
    label?: string;
    /** Kind of machine in its setup ("pump"). */
    machineType?: string;
    /** How it is watched when not by sensors. */
    monitoring?: 'route' | 'breakdown';
    /** Permanent sensors are its chosen method, also while none is set up yet. */
    sensorsChosen?: boolean;
    /** The web a roll carries, from its setup. */
    web?: RollWeb;
    /** Criticality class: A, B or C. */
    criticality?: string;
    path: {
        entityType: string;
        id: string;
        name: string;
    }[];
    /** How far the machine's setup is. */
    setup?: SetupStatus;
    /** Vibration limit to repair at: where the last zone of its class begins, mm/s. */
    repairLimit?: number;
    health: {
        [key: string]: any;
    };
    healthTs?: number;
    findings: FleetFinding[];
    /** Share of the asked period the machine ran, % (fleet summary). */
    uptimePct?: number;
    /** Health score over the asked period, oldest first (fleet tiles). */
    scoreTrend?: number[];
}
/** A machine of the overview page: the fleet machine plus, over the period
 *  (rolling days, oldest first), its mean health score, findings opened and
 *  closed per day, its open work orders and how many were closed. */
export interface OverviewMachine extends FleetMachine {
    dailyScore: (number | null)[];
    opened: number[];
    closed: number[];
    openWorkOrders: {
        id: string;
        code: string;
        title: string;
        status: WorkOrderStatus;
        priority: string;
        team?: string;
        dueTime?: number | null;
        createdTime: number;
    }[];
    workOrdersClosed: number;
}
/** `GET /api/machine/hierarchy`: one plant, area, system or machine, parents first. */
export interface HierarchyNode {
    entityType: 'ASSET' | 'DEVICE';
    id: string;
    name: string;
    /** Asset (or device) type, as the tenant named it. */
    type: string;
    parentId: string | null;
    machine: boolean;
    sensors?: HierarchySensor[];
}
export interface HierarchySensor {
    id: string;
    name: string;
    label?: string;
    /** Names of the measurement points it serves. */
    points: string[];
}
/** `GET /api/machine/faultCounts`: how often each fault was raised. */
export interface FaultCounts {
    days: number;
    fromTs: number;
    ts: number;
    faults: {
        fault: string;
        label: string;
        count: number;
        /** One entry per rolling day, oldest first; the last ends at `ts`. */
        daily: number[];
        machines: {
            entityType: string;
            id: string;
            name: string;
            count: number;
        }[];
    }[];
}
export interface MachineSensorPoint {
    point: string;
    axis?: Axis;
    key?: string | null;
    value: number | null;
    ts: number | null;
    /** The confirmed state. */
    state: MachineSensorState;
    /** A new state that has not lasted through the state change delay yet, and since when. */
    pendingState?: MachineSensorState;
    pendingSince?: number;
    limits: {
        warning?: number | null;
        critical?: number | null;
        operational?: number | null;
    };
}
export type MachineSensorState = 'CRITICAL' | 'WARNING' | 'OPERATIONAL' | 'IDLE' | 'DISCONNECTED';
/** `GET /api/machine/sensors/{entityType}/{entityId}`: a sensor with its latest readings. */
export interface MachineSensor {
    deviceId: string | null;
    deviceName: string | null;
    state: MachineSensorState;
    lastSeen: number | null;
    battery: number | null;
    temperature?: number;
    points: MachineSensorPoint[];
}
/** A machine whose setup is not finished and that has no health yet: it shows
 *  as "Not configured" and stays out of the fleet figures. */
export declare const notConfigured: (m: FleetMachine) => boolean;
/** Watched by inspection rounds or repaired when it fails: it never has a health score. */
export declare const withoutSensors: (m: FleetMachine) => boolean;
/** Set up, but no health came in yet. */
export declare const awaitingData: (m: FleetMachine) => boolean;
/** Machines the fleet figures count: those that have had data. */
export declare const withHealth: <T extends FleetMachine>(machines: T[]) => T[];
/** Below this confidence a rising trend's days to critical are not shown. */
export declare const MIN_RUL_CONFIDENCE = 0.2;
/** Days to the critical limit, only while the machine is on a rising trend
 *  (a stable machine keeps its last estimate as telemetry, which no longer
 *  holds) and the estimate is worth showing: a day of readings stretched
 *  into "critical in 51 d" at 1 % confidence is a guess, not a date. */
export declare const criticalDays: (m: FleetMachine) => number | null;
/** How soon a machine needs someone. */
export type MachineUrgency = 'act' | 'plan' | 'fine' | 'route' | 'breakdown' | 'none';
export declare const machineUrgencies: MachineUrgency[];
/** Critical within this many days: act now. */
export declare const ACT_WITHIN_DAYS = 14;
/** The one rule behind the plant's counts and the groups of its machine list:
 *  - route, breakdown: watched by inspection rounds, or not at all, and without an open work order (with one: plan);
 *  - none: standing, no data yet, or its setup is not finished;
 *  - act: highest risk, high risk with the level in zone C or D, or critical
 *    within {@link ACT_WITHIN_DAYS} days;
 *  - plan: any other finding of medium risk or worse, or an early bearing or
 *    gear finding;
 *  - fine: running without any of these. */
export declare const machineUrgency: (m: FleetMachine) => MachineUrgency;
/** Measured, but without vibration limits: its health score says nothing about its level. */
export declare const withoutLimits: (m: FleetMachine) => boolean;
/** All open work orders of these machines: the one count every card shows. */
export declare const openOrderCount: (machines: OverviewMachine[]) => number;
/** What a setup still needs, in words: "Machine class, Bearings, Sensor at Motor DE". */
export declare const setupMissingText: (translate: TranslateService, setup?: SetupStatus) => string;
/** One sensor to put on a machine: a device that exists, a new one, or
 *  neither (the position waits for its sensor). */
export interface MachineSensorInput {
    deviceId?: string;
    newDeviceName?: string;
    /** Device profile of a new sensor (default "Vibration sensor"). */
    deviceType?: string;
    /** Standard mount point id or a custom location. */
    mountPoint?: string;
    /** Name of the position. */
    name?: string;
    /** Machine axes the sensor's X, Y and Z face, e.g. "VHA". */
    axisOrientation?: string;
    /** The one axis of a single-axis sensor. */
    axis?: Axis;
    /** Sound channel of the sensor, when a recording comes with it. */
    soundKey?: string;
}
export interface NewMachine {
    /** Design of the type, for example "screw". */
    subtype?: string;
    vanes?: number;
    passElements?: PassElement[];
    gears?: GearStage[];
    shafts?: Shaft[];
    belt?: Belt;
    name: string;
    areaId?: string;
    /** Created under the plant when it has no area of this name. */
    areaName?: string;
    machineType: string;
    rpm: number;
    powerKw?: number;
    shaftHeightMm?: number;
    foundation?: string;
    orientation?: string;
    drivenBy?: string;
    /** Designation of the drive-end bearing. */
    bearing?: string;
    zonePreset?: string;
    zoneLimits?: number[];
    /** Supply frequency, Hz. */
    lineFrequencyHz?: number;
    /** Nameplate and energy meter of the electric motor. */
    electrical?: ElectricalSetup;
    sensors: MachineSensorInput[];
}
export interface PlacedSensor {
    deviceId?: string | null;
    deviceName?: string | null;
    created: boolean;
    mountPoint: string;
    position: string;
}
export interface MachineArea {
    id: string;
    name: string;
    /** Names from the plant's child down, "Line 2 / Screening". */
    path: string;
}
export interface CreatedMachine {
    entityType: 'ASSET';
    id: string;
    name: string;
    area?: MachineArea | null;
    areaCreated: boolean;
    /** The machine was taken out before and is monitored again. */
    restored: boolean;
    sensors: PlacedSensor[];
    setup: SetupStatus;
}
/** A sensor that sits on no machine. */
export interface FreeSensor {
    id: string;
    name: string;
    label?: string | null;
    type: string;
    active: boolean;
    lastActivityTs?: number | null;
    axisOrientation?: string | null;
}
/** A machine sensors can go on. */
export interface PlacementMachine {
    entityType: string;
    id: string;
    name: string;
    machineType?: string | null;
    usedMountPoints: string[];
}
/** Where sensors sit, and what one can be put on. */
export interface SensorPlacements {
    sensors: (FreeSensor & {
        machine?: PlacementMachine | null;
        position?: string | null;
    })[];
    /** Empty while Asset Health is not installed. */
    plants: MachineArea[];
    machines: PlacementMachine[];
}
export type ImportStatus = 'READY' | 'EXISTS' | 'PICK_TYPE' | 'ERROR';
export interface ImportIssue {
    line: number;
    /** Text under condition-monitoring.import-issue. */
    code: string;
    value: string;
    other?: string;
    blocking: boolean;
}
export interface ImportMachine {
    lines: number[];
    status: ImportStatus;
    machine: NewMachine;
    typeText: string;
    typeSuggestions: string[];
    newArea: boolean;
    restored: boolean;
    issues: ImportIssue[];
    /** Name of each sensor of `machine`; none for one that comes later. */
    sensorNames?: (string | null)[];
}
/** A new text for one cell of the file. */
export interface ImportCorrection {
    /** Row, as the issues name it. */
    line: number;
    /** Column by its name in the template. */
    column: string;
    value: string;
}
export interface ImportCheck {
    rows: number;
    machines: ImportMachine[];
}
export interface FleetOverview {
    days: number;
    fromTs: number;
    ts: number;
    machines: OverviewMachine[];
}
export type WorkOrderStatus = 'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'DONE' | 'CANCELLED';
export type WorkOrderPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export declare const WORK_ORDER_STATUSES: WorkOrderStatus[];
export declare const WORK_ORDER_PRIORITIES: WorkOrderPriority[];
export declare const ACTION_OUTCOMES: string[];
export interface WorkOrderActivity {
    ts: number;
    userId?: string;
    userName?: string;
    kind: 'CREATED' | 'STATUS' | 'ASSIGN' | 'COMMENT' | 'ACTION' | 'EDIT' | 'FILE' | 'SYSTEM';
    text?: string;
    from?: WorkOrderStatus;
    to?: WorkOrderStatus;
    team?: string;
    assigneeId?: string;
    parts?: string;
    downtimeMinutes?: number;
    outcome?: string;
    /** Repairs done, by the names they had then. */
    repairs?: {
        id: string;
        name: string;
    }[];
}
export interface WorkOrder {
    id: string;
    code: string;
    number: number;
    title: string;
    description: string;
    entityType: string;
    entityId: string;
    entityName: string;
    alarmId?: string;
    priority: WorkOrderPriority;
    status: WorkOrderStatus;
    assigneeId?: string;
    assigneeName?: string;
    team?: string;
    dueTime?: number;
    source: string;
    evidence: any;
    activity: WorkOrderActivity[];
    createdBy?: string;
    createdByName?: string;
    createdTime: number;
    updatedTime: number;
    closedTime?: number;
    repairCheck?: RepairCheck | null;
    watchers?: Watcher[];
    rootCause?: RootCause | null;
}
/** One entry of a machine's history. */
export interface MachineEvent {
    ts: number;
    /** FINDING, CLEARED, ACKNOWLEDGED or WORK_ORDER_<activity>. */
    kind: string;
    title: string;
    text?: string | null;
    severity?: string;
    point?: string | null;
    workOrderId?: string;
    outcome?: string | null;
    downtimeMinutes?: number | null;
}
export interface WorkOrderPage {
    data: WorkOrder[];
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
}
/** Alarm severity colour, as in the alarms table. */
export declare const severityColor: (s?: string) => string;
/** Risk 0..3 as a colour for canvas charts (CSS variables do not reach them). */
export declare const riskHex: (risk: number | null | undefined, dark: boolean) => string;
/** Health score 0..100 as a risk colour. */
export declare const scoreHex: (score: number | null | undefined, dark: boolean) => string;
/** The platform's default series colours (the ones new data keys get). */
export declare const seriesColor: (i: number) => string;
/** Efficiency of a pump: apart from the green of the recommended range. */
export declare const efficiencyColor: (dark: boolean) => string;
/** The theme's primary colour as canvas charts can read it. */
export declare const primaryColor: () => string;
/** Tooltip look of the platform's time-series chart. */
export declare const chartTooltip: (dark: boolean) => {
    confine: boolean;
    backgroundColor: string;
    borderWidth: number;
    padding: number[];
    extraCssText: string;
    textStyle: {
        color: string;
        fontSize: number;
    };
};
/** The waveform key behind a point: its axis, or its spectrum key without the suffix. */
export declare const waveformKeyOf: (p?: MeasurementPoint, fallback?: string) => string;
export declare const downloadText: (name: string, text: string, type?: string) => void;
export declare const downloadBlob: (name: string, blob: Blob) => void;
export declare class ConditionMonitoringApi {
    private http;
    constructor(http: HttpClient);
    zonePresets(): Observable<ZonePreset[]>;
    /** Takes the level after the sudden change of `ts` as the usual one. */
    acceptLevel(machine: EntityId, ts: number, reason: string): Observable<{
        accepted: AcceptedLevel[];
    }>;
    setupLimits(model: MachineModel): Observable<SetupLimits>;
    searchBearings(text: string, limit?: number): Observable<BearingSearchRow[]>;
    sensorCommand(deviceId: string, command: 'reboot' | 'syncTime'): Observable<{
        command: string;
        rpcRequestId: string;
        rpcStatus: string;
    }>;
    /** Writes the limits to the sensor under its own threshold names. */
    pushLimits(deviceId: string, limits: any): Observable<{
        orientation: string;
        sent: {
            [name: string]: number;
        };
    }>;
    bearingLibrary(): Observable<{
        bearing: LibraryBearing;
        multipliers?: BearingMultipliers;
    }[]>;
    browseBearingLibrary(q: {
        view: BearingLibraryView;
        textSearch: string;
        kind: string;
        origin: string;
        page: number;
        pageSize: number;
    }): Observable<BearingLibraryPage>;
    /** The defect factors of a geometry (its frequencies at one turn per second),
     *  or why there are none; an empty reason when the server did not answer. */
    bearingFactors(geometry: BearingGeometry): Observable<{
        factors?: BearingMultipliers;
        reason?: string;
    }>;
    saveLibraryBearing(b: LibraryBearing): Observable<{
        count: number;
    }>;
    deleteLibraryBearing(designation: string): Observable<{
        count: number;
    }>;
    importBearingLibrary(csv: string, replace: boolean): Observable<{
        added: number;
        updated: number;
        errors: string[];
        count: number;
    }>;
    frequencies(model: MachineModel): Observable<KinematicsResult>;
    sensorHealth(deviceId: string): Observable<SensorHealth | null>;
    diagnosis(entityId: EntityId): Observable<MachineDiagnosis>;
    /** The frequency lines of a measurement point with the speed at the time of a recording. */
    markersAt(entityId: EntityId, point: number, ts: number): Observable<FrequencyMarker[]>;
    /** The same, shared by the cards of one page: they ask once, not once each. */
    diagnosisShared(entityId: EntityId, maxAgeMs?: number): Observable<MachineDiagnosis>;
    suggestLimits(entityId: EntityId, keys: string[], zonePreset?: string, days?: number, zoneLimits?: number[]): Observable<LimitSuggestionResponse>;
    latestSpectrum(entityId: string, key: string): Observable<SpectrumRow | null>;
    /** The spectrum stored at exactly `ts`. */
    spectrumAt(entityId: string, key: string, ts: number): Observable<SpectrumRow | null>;
    /** Numeric history of one key, oldest first. */
    history(entityType: string, entityId: string, key: string, startTs: number, endTs: number, limit?: number): Observable<{
        ts: number;
        value: number;
    }[]>;
    /** Means of one key over equal steps, oldest first. */
    historyMeans(entityType: string, entityId: string, key: string, startTs: number, endTs: number, steps?: number): Observable<{
        ts: number;
        value: number;
    }[]>;
    /** Lowest and highest reading of a period; null without readings. */
    historyRange(entityType: string, entityId: string, key: string, startTs: number, endTs: number): Observable<{
        min: number;
        max: number;
    } | null>;
    /** Names of the readings a sensor has sent. */
    readingKeys(deviceId: string): Observable<string[]>;
    /** Faults raised on the machines under `root` (the whole tenant: null) over the last days. */
    faultCounts(root: EntityId | null, days: number): Observable<FaultCounts>;
    /** Text history of one key, oldest first (e.g. the machine's health_state_code). */
    textHistory(entityType: string, entityId: string, key: string, startTs: number, endTs: number, limit?: number): Observable<{
        ts: number;
        value: string;
    }[]>;
    /** Times of the spectra in a range, newest first (no bins: a long timeline stays light). */
    spectrumTimes(entityId: string, key: string, fromTs: number, toTs: number | null, limit: number): Observable<number[]>;
    spectra(entityId: string, key: string, limit?: number): Observable<SpectrumRow[]>;
    /** The spectra stored at these times (only those that are there), a few at a time. */
    spectraAt(entityId: string, key: string, times: number[]): Observable<SpectrumRow[]>;
    waveforms(deviceId: string, key: string, fromTs: number): Observable<WaveformMeta[]>;
    waveformBlock(id: string): Observable<WaveformBlock>;
    captureNow(deviceId: string, keys: string[]): Observable<CaptureRequest>;
    captureStatus(deviceId: string): Observable<CaptureRequest>;
    sensorSettings(deviceId: string): Observable<SensorSettingsCheck>;
    fleet(root?: EntityId | null, uptimeDays?: number | null, trendDays?: number | null): Observable<{
        machines: FleetMachine[];
        ts: number;
    }>;
    /** The fleet under `root` with what the overview page shows per machine. */
    overview(root?: EntityId | null, days?: number): Observable<FleetOverview>;
    /** Every level under `root` down to the machines and their sensors. */
    hierarchy(root?: EntityId | null): Observable<{
        nodes: HierarchyNode[];
        truncated: boolean;
    }>;
    /** A machine's sensors with their state and latest readings. */
    machineSensors(machine: EntityId): Observable<{
        ts: number;
        offlineAfterMs: number;
        sensors: MachineSensor[];
    }>;
    /** The same, shared by the widgets of one page: the KPI cards, the trend
     *  and the open work orders ask once per refresh, not once each. */
    overviewShared(root?: EntityId | null, days?: number, maxAgeMs?: number): Observable<FleetOverview>;
    /** Adds a machine with its sensors under a plant. */
    createMachine(plantId: string, machine: NewMachine): Observable<CreatedMachine>;
    /** Puts sensors on a machine that exists. */
    addMachineSensors(machine: EntityId, sensors: MachineSensorInput[]): Observable<{
        sensors: PlacedSensor[];
        setup: SetupStatus;
    }>;
    /** Takes a machine out of monitoring; its sensors become free. */
    removeMachine(machine: EntityId, deleteAsset: boolean): Observable<{
        freeSensors: string[];
    }>;
    machineAreas(plantId: string): Observable<MachineArea[]>;
    freeSensors(textSearch?: string): Observable<FreeSensor[]>;
    /** Where the sensors with these names sit. */
    sensorPlacements(sensors: string[]): Observable<SensorPlacements>;
    /** Reads a CSV of machines and checks every row; creates nothing. */
    checkMachineImport(plantId: string, file: string, corrections: ImportCorrection[]): Observable<ImportCheck>;
    /** These rows of a file with their corrections, as a file that can be imported again. */
    machineImportRows(file: string, corrections: ImportCorrection[], lines: number[]): Observable<Blob>;
    machineImportTemplate(): Observable<string>;
    /** What happened to a machine: findings, acknowledgements, work orders, oldest first. */
    machineHistory(entity: EntityId, fromTs: number, toTs: number): Observable<{
        events: MachineEvent[];
    }>;
    historyCsv(entity: EntityId, fromTs: number, toTs: number): Observable<string>;
    historyFile(entity: EntityId, fromTs: number, toTs: number, format: 'pdf' | 'xlsx'): Observable<Blob>;
    workOrders(params: {
        entity?: EntityId;
        includeChildren?: boolean;
        status?: string;
        textSearch?: string;
        page?: number;
        pageSize?: number;
    }): Observable<WorkOrderPage>;
    createWorkOrder(body: {
        alarmId?: string;
        entityId?: EntityId;
        title?: string;
        description?: string;
        priority?: WorkOrderPriority;
        team?: string;
        assigneeId?: string;
        dueTime?: number;
    }): Observable<WorkOrder>;
    workOrderStatus(id: string, status: WorkOrderStatus, note?: string): Observable<WorkOrder>;
    workOrderAssign(id: string, team: string, assigneeId?: string): Observable<WorkOrder>;
    workOrderActivity(id: string, body: {
        kind: 'COMMENT' | 'ACTION';
        text: string;
        parts?: string;
        downtimeMinutes?: number;
        outcome?: string;
    }): Observable<WorkOrder>;
    /** Each point's overall level over `days`: range, average, change, direction. */
    trends(entityId: EntityId, days?: number): Observable<{
        days: number;
        points: PointTrend[];
    }>;
    rul(entityId: EntityId, days?: number): Observable<{
        points: KeyRul[];
        soonest?: KeyRul;
    }>;
    pumpHistory(entityId: EntityId, days: number): Observable<PumpHistory>;
    anomalies(entityId: EntityId, days: number): Observable<MachineAnomalies>;
    learnAnomalies(entityId: EntityId): Observable<MachineAnomalies>;
    bearingSeverity(entityId: EntityId, days: number): Observable<BearingSeverities>;
    electricalHistory(entityId: EntityId, days: number): Observable<ElectricalHistory>;
    /** A sound clip as a 16-bit WAV blob (the auth header comes from the interceptor). */
    soundWav(deviceId: string, blockId: string): Observable<Blob>;
    /** Upload a WAV clip to a sensor's sound channel. */
    uploadSound(deviceId: string, wav: Blob, key: string): Observable<SoundUploadResult>;
    ackAlarm(alarmId: string): Observable<any>;
    /** People's comments on a finding's alarm, newest first (system notes left out). */
    alarmComments(alarmId: string): Observable<FindingComment[]>;
    commentAlarm(alarmId: string, text: string, replyTo?: string): Observable<any>;
}
/** The entity a condition-monitoring widget works on: the first datasource
 *  entity (an alias, or the dashboard state entity). */
export declare const widgetEntityId: (ctx: WidgetContext) => EntityId | null;
/** Ticks for a category axis whose categories are numbers (a heatmap's bins):
 *  about `target` round values (1, 2, 2.5, 5 × 10ⁿ), each placed on the
 *  nearest category. Returns category index → label. */
export declare const roundCategoryTicks: (values: number[], format: (v: number) => string, target?: number) => Map<number, string>;
/** Watches body.tb-dark so charts can re-theme. */
export declare const isDarkMode: () => boolean;
/** The machine setup stored on the entity (empty when there is none). */
export declare const loadMachineModel: (ctx: WidgetContext, entity: EntityId) => Observable<MachineModel>;
/** A finding's peak to show: the diagnosis panel asks the spectrum chart of
 *  the same machine to zoom to it. */
export interface SpectrumFocus {
    entityId: string;
    pointIndex: number;
    /** Name of the measurement point, for a card that does not know its place in the list. */
    point?: string;
    hz: number;
    label: string;
    envelope: boolean;
}
/** A request from one card to another. The other card may be on a page of the
 *  dashboard that is only being opened: it gets the request once it is there. */
export declare class FocusChannel<T> {
    private readonly requests;
    private waiting;
    /** Asks the card on this page, or on the page `state`: a tab of the same
     *  machine, or the page of `machine`, opened on top of this one. */
    ask(value: T, ctx?: WidgetContext, state?: string, machine?: {
        entityType: string;
        id: string;
        name: string;
    }): void;
    /** Requests for a card, `host`, while it is on screen. */
    listen(host: HTMLElement): Observable<T>;
}
export declare const spectrumFocus$: FocusChannel<SpectrumFocus>;
/** Ask the work orders card on the page to show a work order. */
export declare const workOrderFocus$: FocusChannel<string>;
/** Ask the bearings card on the page to open a location (its name). */
export declare const bearingFocus$: FocusChannel<string>;
/** Ask the Analysis card on the page to open one of its tabs. */
export declare const analysisFocus$: FocusChannel<string>;
/** Ask the machine setup to open one of its sections. */
export declare const setupFocus$: FocusChannel<string>;
/** Machines were added or taken out: the fleet widgets on the page load again. */
export declare const fleetChanged$: Subject<void>;
/** A machine's setup was saved by one of the cards on the page: the others
 *  that hold a copy of it take this one (attributes are written in batches,
 *  so reading back at once can still give the old setup). */
export declare const machineModelSaved$: Subject<{
    entityId: string;
    by: object;
    model: MachineModel;
}>;
/** A sensor's limits were saved (its id): the trend on the page draws them. */
export declare const limitsSaved$: Subject<string>;
export declare const notifyFleetChanged: () => void;
/** Runs `load` for every trigger, one at a time: a trigger while it runs makes
 *  it run once more afterwards. (Starting over instead would never finish on a
 *  plant that reports faster than its answer takes.) */
export declare const oneAtATime: <T, R>(load: (trigger: T) => Observable<R>) => OperatorFunction<T, R>;
/** Loads the fleet cards again when a machine's health arrives over the
 *  websocket. The cards of one plant share one subscription. */
export declare class FleetLive {
    private ctx;
    private fleet;
    private readonly key;
    constructor(ctx: WidgetContext, root: EntityId | null);
    /** The machines to listen to; called with every load. */
    watch(machines: {
        id: string;
        entityType: string;
    }[]): void;
    stop(): void;
}
