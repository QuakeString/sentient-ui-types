import { DestroyRef, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { EntityType } from '@shared/models/entity-type.models';
import { EntityId } from '@shared/models/id/entity-id';
import { MachineFieldValues } from './machine-type-fields.component';
import { Axis, BearingSearchRow, CreatedMachine, FreeSensor, MachineArea, PlacementMachine, SetupLimits, ZonePreset } from './condition-monitoring.models';
import { SensorPlace } from './sensor-places.component';
import { ZoneLimits } from './zone-limits.component';
import * as i0 from "@angular/core";
/** A sensor the caller already knows (a sensor wizard that just made it). */
export interface AddMachineSensor {
    sensor?: FreeSensor;
    mountPoint?: string;
    axisOrientation?: string;
    axis?: Axis;
}
export interface AddMachineDialogData {
    /** Plant the machine goes under; asked for when absent. */
    plant?: {
        id: string;
        name: string;
    };
    /** Put sensors on this machine instead of adding a new one. */
    machine?: {
        entityType: EntityType;
        id: string;
        name: string;
        machineType?: string;
        usedMountPoints?: string[];
        /** Places that wait for their sensor. */
        openMountPoints?: string[];
    };
    /** The place the first sensor sits on (picked on the drawing). */
    mountPoint?: string;
    /** Sensors to start with. */
    sensors?: AddMachineSensor[];
    /** For sensor wizards: the user picks one of these machines or adds a new one. */
    machines?: PlacementMachine[];
}
/** The machine the sensors go on, when it exists already. */
interface TargetMachine {
    entityType: string;
    id: string;
    name: string;
    machineType?: string | null;
    usedMountPoints?: string[];
    openMountPoints?: string[];
}
export interface AddMachineDialogResult {
    /** The new machine; absent when sensors were added to an existing one. */
    machine?: CreatedMachine;
    /** The user wants to go on with the setup. */
    finishSetup: boolean;
}
type SensorKind = 'existing' | 'new' | 'later';
/** One row of the Sensors section. */
declare class SensorRow {
    readonly kind: import("@angular/core").WritableSignal<SensorKind>;
    /** The picked sensor, or what is typed while searching for one. */
    readonly sensor: import("@angular/core").WritableSignal<string | FreeSensor>;
    readonly newName: import("@angular/core").WritableSignal<string>;
    readonly mount: import("@angular/core").WritableSignal<string>;
    /** Location name when the mount point is "others". */
    readonly custom: import("@angular/core").WritableSignal<string>;
    /** '' (sends H/V/A), an orientation ("VHA"), or one axis ("HORIZONTAL"). */
    readonly axes: import("@angular/core").WritableSignal<string>;
    /** How the machine sounds with this sensor fitted: its healthy baseline. */
    readonly sound: import("@angular/core").WritableSignal<Blob>;
    kindTouched: boolean;
    nameTouched: boolean;
    mountTouched: boolean;
    axesTouched: boolean;
    readonly picked: import("@angular/core").Signal<FreeSensor>;
    /** Nobody chose anything here yet. */
    get untouched(): boolean;
    readonly location: import("@angular/core").Signal<string>;
    readonly valid: import("@angular/core").Signal<boolean>;
}
/** Add machine: the few things the diagnosis needs to start, and as many
 *  sensors as the machine has. Opened from the Machines card, and by sensor
 *  wizards with the sensor they made. With `data.machine` it adds sensors to
 *  that machine. A motor, and another machine on request, has a second step for
 *  nameplate and energy meter. The server does the work (POST /api/machine). */
export declare class AddMachineDialogComponent extends DialogComponent<AddMachineDialogComponent, AddMachineDialogResult> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddMachineDialogData;
    dialogRef: MatDialogRef<AddMachineDialogComponent, AddMachineDialogResult>;
    private translate;
    private destroyRef;
    readonly mountPoints: string[];
    readonly orientations: string[];
    readonly singleAxes: Axis[];
    readonly assetType = EntityType.ASSET;
    /** The machine that gets the sensors; null while a new one is added. */
    readonly target: import("@angular/core").WritableSignal<TargetMachine>;
    /** A sensor goes on a machine that exists, instead of a new one. */
    readonly toExisting: import("@angular/core").WritableSignal<boolean>;
    readonly plantId: import("@angular/core").WritableSignal<string>;
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly areas: import("@angular/core").WritableSignal<MachineArea[]>;
    readonly areasLoading: import("@angular/core").WritableSignal<boolean>;
    /** An area's id, '' (right under the plant) or 'new'. */
    readonly area: import("@angular/core").WritableSignal<string>;
    readonly newArea: import("@angular/core").WritableSignal<string>;
    readonly machineType: import("@angular/core").WritableSignal<string>;
    readonly subtype: import("@angular/core").WritableSignal<string>;
    readonly typeInfo: import("@angular/core").Signal<import("./machine-types").MachineTypeInfo>;
    /** Blades, teeth, gear ratio…; they stay when the type changes and count where it has them. */
    readonly typeValues: import("@angular/core").WritableSignal<MachineFieldValues>;
    readonly hasTypeFields: import("@angular/core").Signal<boolean>;
    /** The ISO limits do not cover it: it starts without vibration limits. */
    readonly noIso: import("@angular/core").Signal<boolean>;
    readonly shaftHeightMm: import("@angular/core").WritableSignal<number>;
    readonly foundation: import("@angular/core").WritableSignal<string>;
    readonly orientation: import("@angular/core").WritableSignal<string>;
    readonly drivenBy: import("@angular/core").WritableSignal<string>;
    readonly drivers: string[];
    readonly foundations: string[];
    readonly arrangements: string[];
    readonly maxShaftHeight = 3000;
    readonly shaftHeight: import("@angular/core").Signal<boolean>;
    readonly pistonCompressor: import("@angular/core").Signal<boolean>;
    /** The support decides between two standards for a fan. */
    readonly fan: import("@angular/core").Signal<boolean>;
    /** What the server says about the class and its limits; null while it is asked. */
    readonly limitsNow: import("@angular/core").WritableSignal<SetupLimits>;
    /** The class it starts with when none is picked. */
    readonly startClass: import("@angular/core").Signal<string>;
    /** What to know about the type: a key of condition-monitoring.type-notes. */
    readonly typeNote: import("@angular/core").Signal<"" | "slow" | "vibrates" | "own-limits" | "too-large">;
    readonly rpm: import("@angular/core").WritableSignal<number>;
    readonly powerKw: import("@angular/core").WritableSignal<number>;
    readonly bearing: import("@angular/core").WritableSignal<string>;
    readonly classes: import("@angular/core").WritableSignal<ZonePreset[]>;
    /** '' = picked from the rated power. */
    readonly machineClass: import("@angular/core").WritableSignal<string>;
    readonly limits: import("@angular/core").WritableSignal<ZoneLimits>;
    readonly ownLimits: import("@angular/core").Signal<boolean>;
    readonly rows: import("@angular/core").WritableSignal<SensorRow[]>;
    readonly free: import("@angular/core").WritableSignal<FreeSensor[]>;
    readonly freeLoading: import("@angular/core").WritableSignal<boolean>;
    readonly bearings: import("@angular/core").WritableSignal<BearingSearchRow[]>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly machineValid: import("@angular/core").Signal<boolean>;
    /** Only a new machine added from a card has the electrical step. */
    readonly canElectrical: boolean;
    /** 1: machine and sensors, 2: electrical. */
    readonly step: import("@angular/core").WritableSignal<1 | 2>;
    readonly step2Opened: import("@angular/core").WritableSignal<boolean>;
    /** The switch of a machine that is not a motor. */
    readonly electricalOn: import("@angular/core").WritableSignal<boolean>;
    readonly electrical: import("@angular/core").Signal<boolean>;
    readonly electricalForm: import("@angular/forms").FormGroup<any>;
    readonly electricalValid: import("@angular/core").WritableSignal<boolean>;
    readonly valid: import("@angular/core").Signal<boolean>;
    /** The readings of the chosen meter are being looked up. */
    private matching;
    /** Add was pressed meanwhile: it goes on when they are there. */
    private saveAfter;
    /** The drawing: places with a sensor, and the rows of this dialog by their number. */
    readonly places: import("@angular/core").Signal<SensorPlace[]>;
    /** At the machine with a phone: how it sounds today goes with the sensor. */
    readonly canRecord: boolean;
    readonly soundSeconds = 10;
    private readonly attributes;
    private readonly injector;
    private readonly host;
    private touched;
    private readonly api;
    private readonly sensorSearch$;
    private readonly bearingSearch$;
    constructor(store: Store<AppState>, router: Router, data: AddMachineDialogData, dialogRef: MatDialogRef<AddMachineDialogComponent, AddMachineDialogResult>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    ngOnInit(): void;
    hasUnsavedChanges(): boolean;
    /** Any edit: closing asks first, and an old error goes away. */
    edited(): void;
    /** One value in both steps. */
    setPower(kw: number | null): void;
    go(step: number): void;
    setMatching(on: boolean): void;
    setPlant(value: string | EntityId | null): void;
    setExisting(existing: boolean): void;
    setTarget(id: string): void;
    setName(name: string): void;
    useClass({ id, subtype }: {
        id: string;
        subtype?: string;
    }): void;
    setType(type: string, subtype?: string): void;
    addRow(): void;
    /** A place on the drawing: the row nobody filled in yet moves there, else
     *  another sensor is added there. */
    pickPlace(mount: string): void;
    removeRow(row: SensorRow): void;
    setKind(row: SensorRow, kind: SensorKind): void;
    typeSensor(row: SensorRow, value: FreeSensor | string): void;
    pickSensor(row: SensorRow, sensor: FreeSensor): void;
    sensorName: (s: FreeSensor | string) => string;
    /** Free sensors that match what is typed and are not in another row. */
    sensorOptions(row: SensorRow): FreeSensor[];
    setMount(row: SensorRow, mount: string): void;
    setCustom(row: SensorRow, name: string): void;
    setAxes(row: SensorRow, axes: string): void;
    setNewName(row: SensorRow, name: string): void;
    typeBearing(value: string | BearingSearchRow): void;
    openBearings(): void;
    save(finishSetup: boolean): void;
    private send;
    cancel(): void;
    /** The recordings go to their sensors, as the healthy baseline to compare with. */
    private saveSounds;
    /** What picks the class beside type and power. */
    private classFields;
    /** The setup it would start with, as far as its limits go. */
    private readonly forLimits;
    /** The limits of the class picked, else of the one it starts with. */
    private watchLimits;
    private toMachine;
    private toInput;
    private locationLabel;
    private newRow;
    /** The machine type's first position no sensor has yet. */
    private nextMount;
    /** New sensors are named after the machine and their position until someone names them. */
    private refreshNames;
    private addFree;
    static ɵfac: i0.ɵɵFactoryDeclaration<AddMachineDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AddMachineDialogComponent, "st-add-machine-dialog", never, {}, {}, never, never, false, never>;
}
export {};
