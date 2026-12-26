import { HttpClient } from '@angular/common/http';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { BearingLibraryPage, BearingLibraryRow, BearingLibraryView, BearingMultipliers, BearingOrigin, LibraryBearing } from './condition-monitoring.models';
import { FullscreenDialog } from './fullscreen-dialog';
import * as i0 from "@angular/core";
/** The tenant's own bearings with the maker's data and the built-in catalogue,
 *  in one list. Each change is saved at once; closing asks only for a form
 *  that was filled in but not saved. */
export declare class BearingLibraryDialogComponent extends FullscreenDialog<BearingLibraryDialogComponent> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<BearingLibraryDialogComponent>;
    private translate;
    readonly factors: readonly ["bpfo", "bpfi", "bsf", "ftf"];
    readonly types: string[];
    readonly origins: BearingOrigin[];
    readonly pageSize = 10;
    readonly geometryFields: readonly [{
        readonly name: "rollingElements";
        readonly text: "library-elements";
        readonly unit: "";
        readonly required: true;
    }, {
        readonly name: "elementDiameter";
        readonly text: "library-element-diameter";
        readonly unit: "mm";
        readonly required: true;
    }, {
        readonly name: "pitchDiameter";
        readonly text: "library-pitch-diameter";
        readonly unit: "mm";
        readonly required: true;
    }, {
        readonly name: "contactAngleDeg";
        readonly text: "library-contact-angle";
        readonly unit: "°";
        readonly required: false;
    }];
    readonly view: import("@angular/core").WritableSignal<BearingLibraryView>;
    readonly text: import("@angular/core").WritableSignal<string>;
    readonly type: import("@angular/core").WritableSignal<string>;
    readonly origin: import("@angular/core").WritableSignal<"" | BearingOrigin>;
    readonly page: import("@angular/core").WritableSignal<number>;
    /** Null until it is loaded. */
    readonly list: import("@angular/core").WritableSignal<BearingLibraryPage>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly failed: import("@angular/core").WritableSignal<boolean>;
    /** The row that is open. */
    readonly open: import("@angular/core").WritableSignal<string>;
    readonly narrow: import("@angular/core").Signal<boolean>;
    readonly views: import("@angular/core").Signal<{
        id: "own" | "all" | "catalogue";
        text: string;
    }[]>;
    private readonly load$;
    readonly formOpen: import("@angular/core").WritableSignal<boolean>;
    /** The built-in bearing the maker data is entered for: its values show grey. */
    readonly like: import("@angular/core").WritableSignal<BearingLibraryRow>;
    /** The own bearing that is edited. */
    readonly edited: import("@angular/core").WritableSignal<LibraryBearing>;
    readonly mode: import("@angular/core").WritableSignal<"factors" | "geometry">;
    /** The factors the server works out from the geometry. */
    readonly worked: import("@angular/core").WritableSignal<BearingMultipliers>;
    /** Why there are no factors for the geometry. */
    readonly refused: import("@angular/core").WritableSignal<string>;
    readonly form: FormGroup;
    readonly importOpen: import("@angular/core").WritableSignal<boolean>;
    /** The CSV replaces the own bearings instead of adding to them. */
    readonly replace: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    private readonly api;
    private readonly destroyRef;
    private readonly dialogs;
    private readonly host;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<BearingLibraryDialogComponent>, translate: TranslateService, fb: FormBuilder, http: HttpClient);
    ngOnInit(): void;
    hasUnsavedChanges(): boolean;
    /** Tenant administrators keep the library. */
    get canEdit(): boolean;
    reload(wait?: number): void;
    /** The search, a filter or the view changed: back to the first page. */
    changed(wait?: number): void;
    toPage(page: number): void;
    paged(e: PageEvent): void;
    key(r: BearingLibraryRow): string;
    maker(r: BearingLibraryRow): string;
    size(r: BearingLibraryRow, withWidth?: boolean): string;
    /** What one rolling element less or more would make of an estimated BPFO. */
    estimate(r: BearingLibraryRow): {
        [k: string]: string | number;
    };
    setMode(mode: 'factors' | 'geometry'): void;
    addNew(): void;
    /** Maker data for a built-in bearing: its number, and nothing else, is filled in. */
    enterFor(r: BearingLibraryRow): void;
    edit(r: BearingLibraryRow): void;
    private fill;
    closeForm(): void;
    save(): void;
    private write;
    remove(r: BearingLibraryRow): void;
    private ask;
    private removeNow;
    /** Reads a CSV of the maker's bearings into the own ones. */
    import(input: HTMLInputElement): void;
    template(): void;
    export(): void;
    private run;
    /** Bearings as CSV; without any it is the template to fill in. */
    private download;
    static ɵfac: i0.ɵɵFactoryDeclaration<BearingLibraryDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BearingLibraryDialogComponent, "st-bearing-library-dialog", never, {}, {}, never, never, false, never>;
}
