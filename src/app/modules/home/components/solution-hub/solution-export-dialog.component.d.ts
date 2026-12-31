import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DialogComponent } from '@shared/components/dialog.component';
import { AppState } from '@core/core.state';
import { PackageCodeCheck, PackageSource, PreparedPackage } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
export interface SolutionExportDialogData {
    /** Makes the package when the dialog opens … */
    source?: PackageSource;
    /** … or exports one the server has made already. */
    prepared?: PreparedPackage;
}
/**
 * Export package: as it is, or signed as an official package after a check of
 * its code; with a password if wanted. Closes with the name of the file.
 */
export declare class SolutionExportDialogComponent extends DialogComponent<SolutionExportDialogComponent, string> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<SolutionExportDialogComponent, string>;
    readonly data: SolutionExportDialogData;
    private readonly solutionService;
    private readonly translate;
    readonly minPassword = 8;
    readonly prepared: import("@angular/core").WritableSignal<PreparedPackage>;
    readonly mayBeOfficial: import("@angular/core").WritableSignal<boolean>;
    readonly official: import("@angular/core").WritableSignal<boolean>;
    readonly encrypt: import("@angular/core").WritableSignal<boolean>;
    readonly password: import("@angular/core").WritableSignal<string>;
    readonly confirmation: import("@angular/core").WritableSignal<string>;
    readonly check: import("@angular/core").WritableSignal<PackageCodeCheck>;
    readonly reviewed: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly creates: import("@angular/core").Signal<string>;
    readonly passwordError: import("@angular/core").Signal<any>;
    readonly valid: import("@angular/core").Signal<boolean>;
    readonly canSign: import("@angular/core").Signal<boolean>;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<SolutionExportDialogComponent, string>);
    ngOnInit(): void;
    next(): void;
    back(): void;
    private export;
    private failed;
    close(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionExportDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionExportDialogComponent, "st-solution-export-dialog", never, {}, {}, never, never, false, never>;
}
/** Opens the Export package dialog; the name of the file when it was exported. */
export declare function openPackageExport(dialog: MatDialog, data: SolutionExportDialogData): import("rxjs").Observable<string>;
