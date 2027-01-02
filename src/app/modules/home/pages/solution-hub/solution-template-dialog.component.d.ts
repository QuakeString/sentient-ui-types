import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { AppState } from '@core/core.state';
import { SolutionService } from '@core/http/solution.service';
import { SolutionDetail, SolutionDetails, SolutionHighlights, SolutionParameter, SolutionRelease, SolutionScreenshot, SolutionTemplateSummary } from '@shared/models/solution.models';
import { DialogService } from '@core/services/dialog.service';
import * as i0 from "@angular/core";
export interface SolutionTemplateDialogData {
    summary: SolutionTemplateSummary;
}
/** Whether it was installed or deleted. */
export type SolutionTemplateDialogResult = boolean | 'deleted';
interface PageRow {
    title: string;
    text: string;
}
interface AlarmRow {
    name: string;
    severity: string;
    text: string;
}
/**
 * A template's details, after the platform's IoT Hub item dialog: the
 * dashboards' screenshots, its description in sections, its changelog, then
 * Install (the parameters in a dialog of their own) or Customize (the creator).
 */
export declare class SolutionTemplateDialogComponent extends DialogComponent<SolutionTemplateDialogComponent, SolutionTemplateDialogResult> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    dialogRef: MatDialogRef<SolutionTemplateDialogComponent, SolutionTemplateDialogResult>;
    data: SolutionTemplateDialogData;
    private dialog;
    private dialogService;
    private translate;
    private solutionService;
    summary: SolutionTemplateSummary;
    slide: number;
    readonly template: import("@angular/core").WritableSignal<any>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly tab: import("@angular/core").WritableSignal<"description" | "changelog">;
    /** Lists shown in full. */
    readonly opened: import("@angular/core").WritableSignal<{
        [list: string]: boolean;
    }>;
    readonly details: import("@angular/core").Signal<SolutionDetails>;
    readonly highlights: import("@angular/core").Signal<SolutionHighlights>;
    readonly changelog: import("@angular/core").Signal<SolutionRelease[]>;
    /** The day of the version: the card's, else the changelog's. */
    readonly versionDate: import("@angular/core").Signal<string>;
    readonly overview: import("@angular/core").Signal<string[]>;
    readonly dashboards: import("@angular/core").Signal<{
        title: string;
        pages: PageRow[];
    }[]>;
    /** One row for each severity of an alarm. */
    readonly alarms: import("@angular/core").Signal<AlarmRow[]>;
    readonly dataKeys: import("@angular/core").Signal<import("@shared/models/solution.models").SolutionDataKey[]>;
    readonly emulator: import("@angular/core").Signal<any>;
    readonly notifications: import("@angular/core").Signal<string>;
    private readonly theme;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<SolutionTemplateDialogComponent, SolutionTemplateDialogResult>, data: SolutionTemplateDialogData, dialog: MatDialog, dialogService: DialogService, translate: TranslateService, solutionService: SolutionService);
    ngOnInit(): void;
    /** The rows of a list: the first few until all are asked for. */
    rows<T>(list: string, all: T[]): T[];
    folds(all: any[]): boolean;
    toggle(list: string): void;
    setTab(tab: 'description' | 'changelog', body: HTMLElement, bar: HTMLElement): void;
    /** A link of the description, when it is one to a web page. */
    link(c: SolutionDetail): string | null;
    /** A setting's default as text: the names of a list, yes or no, or the value. */
    defaultText(p: SolutionParameter): string;
    get screenshots(): SolutionScreenshot[];
    imageUrl(s: SolutionScreenshot): string;
    get whatItCreates(): string;
    prev(): void;
    next(): void;
    install(): void;
    /** A draft with the defaults, opened in the creator to change anything before installing. */
    customize(): void;
    /** The template as a package file, for another SENTIENT to import. */
    exportFile(): void;
    delete(): void;
    close(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionTemplateDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionTemplateDialogComponent, "st-solution-template-dialog", never, {}, {}, never, never, false, never>;
}
export {};
