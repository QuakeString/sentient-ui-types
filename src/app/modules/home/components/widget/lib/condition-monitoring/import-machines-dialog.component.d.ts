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
import { ImportIssue, ImportMachine } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export interface ImportMachinesDialogData {
    /** Plant the machines go under; asked for when absent. */
    plant?: {
        id: string;
        name: string;
    };
}
/** A machine of the file and what became of it. */
interface ImportRow {
    source: ImportMachine;
    /** Type picked for one the file names differently. */
    type: string;
    state: 'waiting' | 'adding' | 'added' | 'failed';
    error?: string;
}
/** Import machines: reads a CSV with the installer's columns (one row per
 *  sensor), shows what each machine becomes, and adds them when asked. The
 *  server checks the rows; nothing is created before "Add". */
export declare class ImportMachinesDialogComponent extends DialogComponent<ImportMachinesDialogComponent, number> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: ImportMachinesDialogData;
    dialogRef: MatDialogRef<ImportMachinesDialogComponent, number>;
    private translate;
    private destroyRef;
    readonly machineTypes: string[];
    readonly assetType = EntityType.ASSET;
    readonly plantId: import("@angular/core").WritableSignal<string>;
    readonly fileName: import("@angular/core").WritableSignal<string>;
    readonly over: import("@angular/core").WritableSignal<boolean>;
    readonly checking: import("@angular/core").WritableSignal<boolean>;
    readonly adding: import("@angular/core").WritableSignal<boolean>;
    readonly stopping: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly rowCount: import("@angular/core").WritableSignal<number>;
    readonly rows: import("@angular/core").WritableSignal<ImportRow[]>;
    /** Machines the button adds. */
    readonly ready: import("@angular/core").Signal<ImportRow[]>;
    readonly added: import("@angular/core").Signal<number>;
    readonly failed: import("@angular/core").Signal<number>;
    readonly existing: import("@angular/core").Signal<number>;
    readonly toFix: import("@angular/core").Signal<number>;
    private csv;
    private readonly api;
    constructor(store: Store<AppState>, router: Router, data: ImportMachinesDialogData, dialogRef: MatDialogRef<ImportMachinesDialogComponent, number>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    ngOnInit(): void;
    /** Rows with a picked type are work worth keeping. */
    hasUnsavedChanges(): boolean;
    setPlant(value: string | EntityId | null): void;
    pick(input: HTMLInputElement): void;
    drop(event: DragEvent): void;
    dragOver(event: DragEvent): void;
    template(): void;
    setType(row: ImportRow, type: string): void;
    /** What the file calls the type, with its suggestions first in the list. */
    typeOptions(row: ImportRow): string[];
    typeLabel(type: string): string;
    issueText(i: ImportIssue): string;
    sensorText(m: ImportMachine): string;
    /** Adds the ready machines one after the other; a failed one says why and
     *  the rest go on. */
    add(): Promise<void>;
    stop(): void;
    close(): void;
    private read;
    private check;
    private change;
    private message;
    static ɵfac: i0.ɵɵFactoryDeclaration<ImportMachinesDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ImportMachinesDialogComponent, "st-import-machines-dialog", never, {}, {}, never, never, false, never>;
}
export {};
