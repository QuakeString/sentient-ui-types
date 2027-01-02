import { OnInit } from '@angular/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { InstalledSolution, SolutionRelease } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
export interface SolutionUpdateDialogData {
    solution: InstalledSolution;
}
/**
 * What an update of an installed solution brings: the changes of its template
 * since the installed version. Going on makes the draft to review (its id is the result).
 */
export declare class SolutionUpdateDialogComponent extends DialogComponent<SolutionUpdateDialogComponent, string> implements OnInit {
    stSkipUnsavedChangesCheck: boolean;
    readonly solution: InstalledSolution;
    private readonly solutionService;
    readonly installed: string;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly version: import("@angular/core").WritableSignal<string>;
    readonly templateName: import("@angular/core").WritableSignal<string>;
    private readonly changelog;
    readonly changes: import("@angular/core").Signal<SolutionRelease[]>;
    constructor();
    ngOnInit(): void;
    review(): void;
    close(): void;
    private failed;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionUpdateDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionUpdateDialogComponent, "st-solution-update-dialog", never, {}, {}, never, never, false, never>;
}
