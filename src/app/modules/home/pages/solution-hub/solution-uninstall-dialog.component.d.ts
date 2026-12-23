import { DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { AppState } from '@core/core.state';
import { SolutionService } from '@core/http/solution.service';
import { InstalledSolution, SolutionAdded } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** Uninstall a solution (or several, one after another), optionally keeping their devices and assets. */
export declare class SolutionUninstallDialogComponent extends DialogComponent<SolutionUninstallDialogComponent> {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<SolutionUninstallDialogComponent>;
    data: {
        solution?: InstalledSolution;
        solutions?: InstalledSolution[];
    };
    private translate;
    private solutionService;
    private destroyRef;
    keepData: boolean;
    busy: boolean;
    error: string;
    result: {
        removed: string[];
        kept?: string[];
        keptShared?: string[];
        couldNotRemove: any[];
        keptInUse?: {
            section: string;
            name: string;
            count: number;
        }[];
    };
    /** Added to the solutions since their install (null until the list is in). */
    readonly added: import("@angular/core").WritableSignal<SolutionAdded>;
    /** The list could not be loaded. */
    readonly addedFailed: import("@angular/core").WritableSignal<boolean>;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<SolutionUninstallDialogComponent>, data: {
        solution?: InstalledSolution;
        solutions?: InstalledSolution[];
    }, translate: TranslateService, solutionService: SolutionService, destroyRef: DestroyRef);
    /** Asks what was added since the install: the uninstall deletes it too, so it has to be named first. */
    loadAdded(): void;
    /** Nothing is deleted that the window has not named: without the list, only
     *  an uninstall that keeps the devices and assets may run. */
    get canUninstall(): boolean;
    /** The first names and how many more: "Fan 1, Fan 2, Fan 3 and 4 more". */
    names(list: string[]): string;
    /** "Device profile "Vibration sensor" was kept: 9 devices still use it." */
    inUseText(k: {
        section: string;
        name: string;
        count: number;
    }): string;
    readonly solutions: InstalledSolution[];
    get title(): string;
    get contents(): string;
    uninstall(): void;
    /** Names of the solutions that were uninstalled. */
    uninstalled: string[];
    close(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionUninstallDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionUninstallDialogComponent, "st-solution-uninstall-dialog", never, {}, {}, never, never, false, never>;
}
