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
import { ImportCorrection, ImportMachine } from './condition-monitoring.models';
import * as i0 from "@angular/core";
export interface ImportMachinesDialogData {
    /** Plant the machines go under; asked for when absent. */
    plant?: {
        id: string;
        name: string;
    };
}
/** Cells that can be corrected here. */
type Editable = 'machineType' | 'rpm' | 'powerKw' | 'sensor';
type Outcome = 'waiting' | 'adding' | 'added' | 'failed';
type Filter = 'all' | 'fix' | 'ready' | 'exists' | 'added';
/** What a machine is now: from its check, or from adding it. */
type RowState = 'ready' | 'exists' | 'error' | 'pick-type' | 'adding' | 'added' | 'failed';
/** A machine of the file and what became of it. */
interface ImportRow {
    source: ImportMachine;
    outcome: Outcome;
    /** Why the server did not add it. */
    error?: string;
}
/** The same as the list shows it. */
interface ImportView {
    /** First row in the file: stays the same through every check. */
    line: number;
    name: string;
    lines: string;
    area: string;
    newArea: boolean;
    type: string;
    typeOptions: string[] | null;
    typeText: string;
    rpm: string | null;
    /** Text of a field that is open for a correction; null when it is not. */
    rpmEdit: string | null;
    powerEdit: string | null;
    rpmWrong: boolean;
    powerWrong: boolean;
    sensors: string;
    bearing: string;
    places: {
        position: string;
        name: string;
        axes: string;
    }[];
    state: RowState;
    issues: {
        text: string;
        css: string;
        icon: string;
        later: number | null;
        inFile: boolean;
    }[];
    error?: string;
}
/** Import machines in three steps: choose a CSV (one row per sensor), check
 *  and correct what each machine becomes, see what was added. The server
 *  checks the file with every correction; nothing is created before "Add". */
export declare class ImportMachinesDialogComponent extends DialogComponent<ImportMachinesDialogComponent, number> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: ImportMachinesDialogData;
    dialogRef: MatDialogRef<ImportMachinesDialogComponent, number>;
    private translate;
    private destroyRef;
    readonly assetType = EntityType.ASSET;
    readonly columns: {
        name: string;
        required: boolean;
    }[];
    readonly steps: string[];
    readonly step: import("@angular/core").WritableSignal<number>;
    readonly columnsOpen: import("@angular/core").WritableSignal<boolean>;
    readonly plantId: import("@angular/core").WritableSignal<string>;
    readonly fileName: import("@angular/core").WritableSignal<string>;
    readonly over: import("@angular/core").WritableSignal<boolean>;
    readonly checking: import("@angular/core").WritableSignal<boolean>;
    readonly adding: import("@angular/core").WritableSignal<boolean>;
    readonly stopping: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly rowCount: import("@angular/core").WritableSignal<number>;
    readonly rows: import("@angular/core").WritableSignal<ImportRow[]>;
    readonly corrections: import("@angular/core").WritableSignal<ReadonlyMap<string, ImportCorrection>>;
    /** Lines of the machines in the order shown: those with a problem at the first look come first and stay there. */
    private readonly order;
    /** Machine whose sensors are shown. */
    readonly open: import("@angular/core").WritableSignal<number>;
    readonly filter: import("@angular/core").WritableSignal<Filter>;
    /** Lines the filter took when it was chosen: a machine does not vanish while it is being corrected. */
    private readonly kept;
    /** Machines being added in this run: how many, and how many are through. */
    readonly run: import("@angular/core").WritableSignal<{
        total: number;
        done: number;
    }>;
    /** Names of columns about the machine class, which the import does not read. */
    readonly classColumns: import("@angular/core").WritableSignal<string[]>;
    readonly views: import("@angular/core").Signal<ImportView[]>;
    readonly counts: import("@angular/core").Signal<{
        added: number;
        all: number;
        ready: number;
        fix: number;
        exists: number;
    }>;
    readonly filters: import("@angular/core").Signal<Filter[]>;
    readonly shown: import("@angular/core").Signal<ImportView[]>;
    /** Machines the button adds: those that are ready, and those the server refused before. */
    readonly ready: import("@angular/core").Signal<ImportRow[]>;
    readonly notAdded: import("@angular/core").Signal<ImportRow[]>;
    /** What the result lists: not added first, then added, then skipped. */
    readonly results: import("@angular/core").Signal<{
        why: string;
        /** First row in the file: stays the same through every check. */
        line: number;
        name: string;
        lines: string;
        area: string;
        newArea: boolean;
        type: string;
        typeOptions: string[] | null;
        typeText: string;
        rpm: string | null;
        /** Text of a field that is open for a correction; null when it is not. */
        rpmEdit: string | null;
        powerEdit: string | null;
        rpmWrong: boolean;
        powerWrong: boolean;
        sensors: string;
        bearing: string;
        places: {
            position: string;
            name: string;
            axes: string;
        }[];
        state: RowState;
        issues: {
            text: string;
            css: string;
            icon: string;
            later: number | null;
            inFile: boolean;
        }[];
        error?: string;
    }[]>;
    private csv;
    private readonly check$;
    private readonly api;
    private readonly host;
    private readonly dialogs;
    constructor(store: Store<AppState>, router: Router, data: ImportMachinesDialogData, dialogRef: MatDialogRef<ImportMachinesDialogComponent, number>, translate: TranslateService, destroyRef: DestroyRef, http: HttpClient);
    ngOnInit(): void;
    hasUnsavedChanges(): boolean;
    setPlant(value: string | EntityId | null): void;
    pick(input: HTMLInputElement): void;
    drop(event: DragEvent): void;
    dragOver(event: DragEvent): void;
    template(): void;
    /** Back to the first step; corrections of this file are given up. */
    otherFile(): void;
    setFilter(f: Filter): void;
    toggle(line: number): void;
    /** A new text for a cell; the whole file is checked again with it. */
    correct(line: number, column: Editable, value: string): void;
    typeLabel(type: string): string;
    /** Adds the ready machines one after the other; a refused one says why and
     *  the rest go on. */
    add(): Promise<void>;
    stop(): void;
    /** Back to the machines that are not in yet. */
    correctNow(): void;
    downloadRest(): void;
    close(): void;
    private read;
    /** The first check of a file. */
    private start;
    private recheck;
    private take;
    private arrange;
    private fits;
    private state;
    private view;
    private issue;
    private sensorText;
    /** What the result says beside a machine. */
    private why;
    private go;
    private change;
    private t;
    private message;
    static ɵfac: i0.ɵɵFactoryDeclaration<ImportMachinesDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ImportMachinesDialogComponent, "st-import-machines-dialog", never, {}, {}, never, never, false, never>;
}
export {};
