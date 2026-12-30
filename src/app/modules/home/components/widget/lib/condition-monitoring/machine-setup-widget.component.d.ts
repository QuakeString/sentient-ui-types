import { ChangeDetectorRef, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityType } from '@shared/models/entity-type.models';
import { EntityId } from '@shared/models/id/entity-id';
import { SensorPlace } from './sensor-places.component';
import { Axis, BearingSearchRow, FrequencyMarker, KinematicsResult, MachinePhoto, CustomFeature, MachineModel, MeasurementPoint, MissingField, PassElement, SetupLimits, ZonePreset } from './condition-monitoring.models';
import { MachineTypeInfo } from './machine-types';
import { ZoneLimits } from './zone-limits.component';
import * as i0 from "@angular/core";
type Section = 'machine' | 'components' | 'sensors' | 'frequencies' | 'features' | 'electrical' | 'pump' | 'photos';
type StepKey = 'type' | 'speed' | 'class' | 'bearings' | 'sensors';
/** An essential of the setup, with where it is filled in. */
interface SetupStep {
    key: StepKey;
    done: boolean;
    section: Section;
}
/** A place with its sensor: the points of its directions. */
interface SetupPosition {
    points: FormGroup[];
}
/** How a sensor is doing. */
interface PositionConnection {
    state: 'online' | 'offline' | 'waiting' | 'none' | 'unsaved';
    text: string;
}
/** Machine setup form: what the machine is (type, speed, class), its
 *  moving parts (bearings, gears, vanes, belt) and where its sensors sit.
 *  Saves the `machineModel` server attribute that the diagnosis reads. What is
 *  still open is listed on top; while there is something open, a button leads
 *  from step to step up to the first readings of the sensors. */
export declare class MachineSetupWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private fb;
    private store;
    private cd;
    ctx: WidgetContext;
    readonly roles: string[];
    readonly foundations: string[];
    readonly monitorings: string[];
    readonly criticalityClasses: string[];
    readonly mountings: string[];
    readonly orientations: string[];
    readonly rotorSupports: string[];
    readonly stageTypes: string[];
    readonly trainTypes: string[];
    readonly passKinds: string[];
    readonly lubrications: string[];
    readonly couplings: string[];
    readonly mountPoints: string[];
    readonly axes: Axis[];
    readonly deviceType = EntityType.DEVICE;
    readonly frequencyColumns: string[];
    readonly keyFields: {
        ctrl: string;
        label: string;
        placeholder: string;
    }[];
    readonly flowUnits: import("./condition-monitoring.models").FlowUnit[];
    readonly pressureUnits: import("./condition-monitoring.models").PressureUnit[];
    readonly powerUnits: import("./condition-monitoring.models").PowerUnit[];
    form: FormGroup;
    /** The stored setup as this page last loaded or saved it (stable JSON): a
     *  save first checks the store still holds exactly that. */
    private baseline;
    entity: EntityId | null;
    zonePresets: ZonePreset[];
    preview: KinematicsResult | null;
    previewError: string;
    missing: MissingField[];
    bearingOptions: Observable<BearingSearchRow[]>[];
    section: Section;
    /** The setup had open steps on this visit: a button leads through them. */
    guided: boolean;
    unit: 'hz' | 'orders';
    keysOpen: boolean;
    /** The area or plant the machine is in. */
    readonly area: import("@angular/core").WritableSignal<string>;
    positions: SetupPosition[];
    places: SensorPlace[];
    /** The first point of the position being edited. */
    private editing;
    /** The machine's sensors as the server has them, by id. */
    private sensors;
    private offlineAfterMs;
    private live;
    private shown;
    private stopAsking;
    photos: MachinePhoto[];
    photoBusy: boolean;
    saving: boolean;
    loaded: boolean;
    /** The machine is listed on the Overview, so it can be taken out. */
    readonly monitored: import("@angular/core").WritableSignal<boolean>;
    readonly canSetUp: import("@angular/core").WritableSignal<boolean>;
    readonly canDelete: import("@angular/core").WritableSignal<boolean>;
    private readonly host;
    private readonly dialog;
    private readonly permissions;
    private api;
    /** The stored setup, so fields this form does not edit survive a save. */
    private original;
    private destroy$;
    constructor(widgetComponent: WidgetComponent, fb: FormBuilder, store: Store<AppState>, cd: ChangeDetectorRef);
    ngOnInit(): void;
    get machineName(): string;
    /** The machine is a device: it is its own sensor. */
    get isDevice(): boolean;
    get openSteps(): SetupStep[];
    /** What the server still misses beyond the steps (as last saved). */
    get otherGaps(): MissingField[];
    get essentials(): string;
    isOpen(section: Section): boolean;
    /** What is missing without it. */
    stepText(s: SetupStep): string;
    /** Opens a step's tab and marks what to fill in. */
    goToStep(s: SetupStep): void;
    goToGap(m: MissingField): void;
    private mark;
    /** A button leads on from here. */
    get guiding(): boolean;
    /** The button beside the tabs is on screen; else the one at the end shows. */
    readonly nextInView: import("@angular/core").WritableSignal<boolean>;
    private nextObserver;
    set next(el: ElementRef<HTMLElement> | undefined);
    /** Where the button leads: the next tab with something open, then
     *  the sensors with their first readings, then the machine's page. */
    get nextUp(): StepKey | 'machine-page' | null;
    /** Saves what was changed and goes on. */
    goOn(): void;
    /** The dashboard has a page for the machine. */
    get hasMachinePage(): boolean;
    private get machineState();
    openMachinePage(): void;
    /** Sensors of the stored setup, each once. */
    private get storedSensors();
    /** Adds sensors, at `mountPoint` when one was picked. The dialog saves them
     *  at once, so changes made here are saved first. */
    addSensors(mountPoint?: string): void;
    /** A place on the drawing: its sensor is edited, or one is added there. */
    pickPlace(mount: string): void;
    removeFromMonitoring(): void;
    /** Reads the stored setup (and photos) into the form. */
    load(): void;
    /** Puts a stored setup into the form. */
    private show;
    /** Without the right to change the setup the form is read only. */
    private applyAccess;
    /** Puts the points of one sensor at one place together. */
    private arrange;
    /** The drawing, after a change of a position. */
    private updatePlaces;
    positionLabel(p: SetupPosition): string;
    mountOf(p: SetupPosition): string;
    /** Id of the position's sensor; its name for one given by name. */
    private deviceOf;
    hasDirection(p: SetupPosition, axis: Axis): boolean;
    isEditing(p: SetupPosition): boolean;
    editPosition(p: SetupPosition): void;
    /** Changes a position: all its directions together. */
    setPosition(p: SetupPosition, field: 'name' | 'deviceId' | 'mountPoint' | 'shaft' | 'bearings' | 'part', value: any): void;
    toggleDirection(p: SetupPosition, axis: Axis): void;
    removePosition(p: SetupPosition): void;
    /** Takes a point out. Frequency bands name their points by number: the
     *  numbers after it move up. */
    private dropPoint;
    /** A machine that is a device: another point of its own. */
    addOwnPoint(): void;
    private loadSensors;
    /** Names of sensors picked here that the server's list does not have yet. */
    private readonly names;
    private nameSensors;
    sensorName(p: SetupPosition): string;
    connection(p: SetupPosition): PositionConnection;
    private ago;
    /** Without bearings the table starts with a line per sensor position to
     *  type the number in; lines left empty are not saved. */
    private proposeBearings;
    /** Positions on a bearing that no bearing is named after. */
    private unnamedPositions;
    newBearing(): any;
    get estimatedBearings(): number;
    /** What the server says about the parts; estimated bearings have a note of their own. */
    get warningTexts(): string[];
    /** The tenant's own bearings. A change there can change the frequencies here. */
    openLibrary(): void;
    /** Fault frequencies per bearing, as the last answer has them. */
    frequencyRows: {
        index: number;
        name: string;
        number: string;
        markers: {
            [part: string]: FrequencyMarker;
        };
    }[];
    machineMarkers: FrequencyMarker[];
    private arrangeFrequencies;
    frequency(m?: FrequencyMarker): string;
    markerLabel(m: FrequencyMarker): string;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    get shafts(): FormArray;
    get bearings(): FormArray;
    get gears(): FormArray;
    get points(): FormArray;
    get features(): FormArray;
    get curve(): FormArray;
    /** The Pump tab shows for pumps, or when a pump section is already stored. */
    get showPump(): boolean;
    addCurvePoint(c?: any): void;
    removeCurvePoint(i: number): void;
    /** A unit as people write it (m³/h, kW, bar…). */
    unitLabel(kind: 'flow' | 'pressure' | 'power', u: string): string;
    /** A standard mount point by its name ("Motor DE"), a custom one as typed. */
    mountPointLabel: (v: string) => string;
    /** The ISO class last filled in from power and support (replaced while the user has not picked another). */
    private autoZone;
    /** All additional details shown. */
    moreOpen: boolean;
    /** The essentials of a setup, each with where it is filled in. */
    get setupSteps(): SetupStep[];
    get typeInfo(): MachineTypeInfo | undefined;
    readonly limits: import("@angular/core").WritableSignal<SetupLimits>;
    readonly drivers: string[];
    readonly gearboxClasses: string[];
    readonly compressorParts: string[];
    readonly arrangements: string[];
    readonly maxShaftHeight = 3000;
    /** Another machine type was picked: its class follows once the server answered. */
    private typeChanged;
    /** An answer to the latest change is on its way. */
    private limitsPending;
    private readonly limitsIn$;
    private limitsOf;
    get shaftHeight(): boolean;
    get pistonCompressor(): boolean;
    /** A gearbox stands beside the machine, or it has a class for one. */
    get besideGearbox(): boolean;
    className(id: string): string;
    useClass({ id, subtype }: {
        id: string;
        subtype?: string;
    }): void;
    /** Asks the server what the setup is judged by, after each change of it. */
    private watchLimits;
    /** The class follows power, support and design while the user has picked none,
     *  and another machine type where the old class does not fit the new one. */
    private followClass;
    /** Where the vibration limits of a position begin zone C, for its machine part. */
    partLimits(p: SetupPosition): string;
    /** The axial point of a position. */
    axialPoint(p: SetupPosition): FormGroup | undefined;
    /** The axial point of a position whose level counts only on a thrust bearing. */
    axialOf(p: SetupPosition): FormGroup | undefined;
    /** What to know about the type while it is judged without vibration limits, or turns slowly. */
    get typeNote(): string;
    /** Another type: a design it does not have goes, and the class follows where
     *  the ISO limits do not cover the new one, or did not cover the old one. */
    setType(type: string, subtype?: string): void;
    /** Turns per minute of the roll at the usual speed of the web. */
    get webRpm(): number | null;
    /** What is filled in about the web; nothing when the roll has no diameter. */
    private webOf;
    /** The class has no limits of its own: the setup asks for them. */
    ownLimits(preset: string): boolean;
    setZoneLimits(limits: ZoneLimits): void;
    get setupDone(): number;
    /** Names of the machine's bearings, for the "bearings at this point" picker. */
    get bearingNames(): string[];
    /** Names of the train's shafts, for the "on shaft" pickers. */
    get shaftNames(): string[];
    /** Speed of a train shaft in rpm, from the input speed and its ratio. */
    shaftRpm(i: number): number | null;
    addShaft(sh?: any): void;
    removeShaft(i: number): void;
    addBearing(b?: any, stored?: any): void;
    removeBearing(i: number): void;
    addGear(g?: any): void;
    removeGear(i: number): void;
    get loops(): FormArray;
    get nips(): FormArray;
    /** A roll that can carry a web; also another type that has one stored. */
    get webRoll(): boolean;
    addLoop(l?: {
        name?: string;
        lengthM?: number;
    }): void;
    addNip(n?: {
        name?: string;
        diameterMm?: number;
    }): void;
    removeRow(rows: FormArray, i: number): void;
    addPoint(p?: Partial<MeasurementPoint>): void;
    addFeature(f?: Partial<CustomFeature>): void;
    get passElements(): FormArray;
    addPassElement(e?: Partial<PassElement>): void;
    removePassElement(i: number): void;
    removeFeature(i: number): void;
    /** A shaft below 600 rpm: the capture length (s) the sensors need so the
     *  spectrum resolves its running speed (4 bins per 1x), else null. */
    get slowCaptureSeconds(): number | null;
    /** The bearing is saved. A stored one without its number stays until someone
     *  takes it out; a line that was added here and left empty is not. */
    private keepsBearing;
    private ownBalls;
    /** Rolling elements the diagnosis uses for bearing i, and whether that count is estimated. */
    ballSet(i: number): {
        rollingElements: number;
        estimated: boolean;
    } | null;
    pickBearing(i: number, row: BearingSearchRow): void;
    /** Uploads the picked pictures to the image library and lists them on the machine. */
    addPhotos(input: HTMLInputElement): void;
    removePhoto(i: number): void;
    setCaption(i: number, caption: string): void;
    private savePhotos;
    /** Saves the setup, then does `then`. */
    save(then?: () => void): void;
    private write;
    /** The form as the stored setup (empty values left out). */
    toModel(): MachineModel;
    private pumpModel;
    private parse;
    private buildForm;
    /** One energy price: the Pump and the Electrical tab show and change the same. */
    private samePrice;
    private watchPreview;
    private refreshMissing;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineSetupWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineSetupWidgetComponent, "st-machine-setup-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
