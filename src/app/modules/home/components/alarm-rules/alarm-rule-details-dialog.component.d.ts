import { ElementRef } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogComponent } from '@app/shared/components/dialog.component';
import { TemplateProblem } from '@home/components/alarm-rules/alarm-details-template';
import * as i0 from "@angular/core";
export interface AlarmRuleDetailsDialogData {
    alarmDetails: string;
    readonly: boolean;
    /** The rule's argument names: `${name}` of these is replaced in the alarm details. */
    argumentNames?: string[];
}
interface ProblemView extends TemplateProblem {
    /** The placeholder to write instead (did you mean / write). */
    fix?: string;
}
export declare class AlarmRuleDetailsDialogComponent extends DialogComponent<AlarmRuleDetailsDialogComponent, string> {
    protected store: Store<AppState>;
    protected router: Router;
    data: AlarmRuleDetailsDialogData;
    dialogRef: MatDialogRef<AlarmRuleDetailsDialogComponent, string>;
    private fb;
    templateInput: ElementRef<HTMLTextAreaElement>;
    backdrop: ElementRef<HTMLElement>;
    alarmDetailsControl: FormControl<string>;
    readonly argumentNames: string[];
    private readonly text;
    private readonly caret;
    readonly activeSuggestion: import("@angular/core").WritableSignal<number>;
    readonly suggestPos: import("@angular/core").WritableSignal<{
        left: number;
        top: number;
    }>;
    private readonly suggestClosed;
    readonly parsed: import("@angular/core").Signal<import("@home/components/alarm-rules/alarm-details-template").ParsedTemplate>;
    readonly problems: import("@angular/core").Signal<ProblemView[]>;
    /** Arguments matching the `${…` being typed at the caret. */
    readonly suggestions: import("@angular/core").Signal<string[]>;
    constructor(store: Store<AppState>, router: Router, data: AlarmRuleDetailsDialogData, dialogRef: MatDialogRef<AlarmRuleDetailsDialogComponent, string>, fb: FormBuilder);
    placeholder(name: string): string;
    /** After typing, a click or a caret move: re-check, and place the argument list at the caret. */
    onEdit(): void;
    onKeyup(event: KeyboardEvent): void;
    onKeydown(event: KeyboardEvent): void;
    closeSuggestions(): void;
    /** Puts `${name}` at the caret, completing the `${…` being typed. */
    insertArgument(name: string): void;
    syncScroll(): void;
    private placeSuggestions;
    cancel(): void;
    save(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AlarmRuleDetailsDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AlarmRuleDetailsDialogComponent, "tb-edit-alarm-details-dialog", never, {}, {}, never, never, false, never>;
}
export {};
