import { AfterViewInit, OnDestroy } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { FleetMachine } from './condition-monitoring.models';
import { EntityRef } from './inspection.models';
import * as i0 from "@angular/core";
export interface AddInspectionMachinesDialogData {
    machines: FleetMachine[];
    area: EntityRef | null;
    areas: (EntityRef & {
        name: string;
    })[];
    /** Machines the route has already. */
    taken: string[];
}
/** Picks machines for a route, several at once. */
export declare class AddInspectionMachinesDialogComponent extends DialogComponent<AddInspectionMachinesDialogComponent, FleetMachine[]> {
    protected store: Store<AppState>;
    protected router: Router;
    data: AddInspectionMachinesDialogData;
    dialogRef: MatDialogRef<AddInspectionMachinesDialogComponent, FleetMachine[]>;
    readonly search: import("@angular/core").WritableSignal<string>;
    readonly area: import("@angular/core").WritableSignal<string>;
    readonly picked: import("@angular/core").WritableSignal<string[]>;
    readonly free: FleetMachine[];
    readonly shown: import("@angular/core").Signal<FleetMachine[]>;
    constructor(store: Store<AppState>, router: Router, data: AddInspectionMachinesDialogData, dialogRef: MatDialogRef<AddInspectionMachinesDialogComponent, FleetMachine[]>);
    toggle(id: string): void;
    add(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AddInspectionMachinesDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AddInspectionMachinesDialogComponent, "st-inspection-machines-dialog", never, {}, {}, never, never, false, never>;
}
/** Why a machine is skipped. */
export declare class InspectionSkipDialogComponent extends DialogComponent<InspectionSkipDialogComponent, string> {
    protected store: Store<AppState>;
    protected router: Router;
    data: {
        name: string;
    };
    dialogRef: MatDialogRef<InspectionSkipDialogComponent, string>;
    readonly reasons: string[];
    readonly reason: import("@angular/core").WritableSignal<string>;
    readonly translate: TranslateService;
    constructor(store: Store<AppState>, router: Router, data: {
        name: string;
    }, dialogRef: MatDialogRef<InspectionSkipDialogComponent, string>);
    skip(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionSkipDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionSkipDialogComponent, "st-inspection-skip-dialog", never, {}, {}, never, never, false, never>;
}
/** Reads the QR code of a machine's label: with the live camera where the
 *  browser allows it (https), else from a photo. Closes with the machine's id. */
export declare class InspectionScanDialogComponent extends DialogComponent<InspectionScanDialogComponent, string> implements AfterViewInit, OnDestroy {
    protected store: Store<AppState>;
    protected router: Router;
    data: {
        machines: string[];
    };
    dialogRef: MatDialogRef<InspectionScanDialogComponent, string>;
    readonly live: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    private readonly video;
    private stream;
    private closed;
    constructor(store: Store<AppState>, router: Router, data: {
        machines: string[];
    }, dialogRef: MatDialogRef<InspectionScanDialogComponent, string>);
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    photo(field: HTMLInputElement): Promise<void>;
    private watch;
    /** The text of a QR code in a picture, '' when none is found. */
    private read;
    /** Closes with the machine when the label is one of this round. */
    private take;
    private stop;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionScanDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionScanDialogComponent, "st-inspection-scan-dialog", never, {}, {}, never, never, false, never>;
}
