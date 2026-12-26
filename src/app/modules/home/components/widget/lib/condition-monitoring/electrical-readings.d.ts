import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { DeviceService } from '@core/http/device.service';
import { EntityType } from '@shared/models/entity-type.models';
import { ElectricalReadingName, ElectricalUnit } from './condition-monitoring.models';
import { ElectricalReadingField, ElectricalTexts } from './electrical.models';
import * as i0 from "@angular/core";
/** Where the electrical readings of a motor come from, with their values now:
 *  shared by the Electrical tab of the setup and the step of the Add machine window. */
export declare abstract class ElectricalReadings implements OnInit, OnDestroy {
    readonly fields: ElectricalReadingField[];
    readonly deviceType = EntityType.DEVICE;
    /** Keys and last values of each device that was picked. */
    readonly known: import("@angular/core").WritableSignal<{
        [deviceId: string]: {
            [key: string]: number;
        };
    }>;
    /** Devices whose readings could not be loaded. */
    readonly failed: import("@angular/core").WritableSignal<string[]>;
    protected readonly cd: ChangeDetectorRef;
    protected readonly http: HttpClient;
    protected readonly deviceService: DeviceService;
    protected readonly destroy$: Subject<void>;
    protected readonly texts: ElectricalTexts;
    private readonly live;
    private readonly asked;
    /** The form of the electrical section. */
    abstract get group(): FormGroup;
    protected abstract get ratedKw(): number;
    /** Something was changed by the user. */
    protected abstract changed(): void;
    /** The keys of a device are there. */
    protected abstract arrived(id: string): void;
    reading(name: ElectricalReadingName): FormGroup;
    ngOnInit(): void;
    ngOnDestroy(): void;
    deviceOf(g: AbstractControl): string;
    label(f: ElectricalReadingField): string;
    setKey(f: ElectricalReadingField, key: string): void;
    /** The keys of a row's device; the stored one also when it has not sent it lately. */
    keysOf(f: ElectricalReadingField): string[];
    unitOf(f: ElectricalReadingField): ElectricalUnit | '';
    /** The last value of a row, in the unit it comes in. */
    now(f: ElectricalReadingField): string;
    protected valueOf(g: AbstractControl, key: string): number | undefined;
    /** Fills the rows without a key by the usual names of the keys; how many it found. */
    protected matchKeys(id: string): number;
    /** Loads the keys of new devices and listens to the ones in use. */
    protected watch(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalReadings, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ElectricalReadings, never, never, {}, {}, never, never, true, never>;
}
