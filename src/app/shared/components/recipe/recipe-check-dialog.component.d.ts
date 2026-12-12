import { OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSelect } from '@angular/material/select';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { ActionPasswordService } from '@core/http/action-password.service';
import { ActionPasswordsManagerService } from '@core/services/action-passwords-manager.service';
import { RecipeElement } from '@shared/models/recipe.models';
import { RecipeCheck, RecipeCheckLevel, RecipeCheckWhen, RecipeView } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
export interface RecipeCheckDialogData {
    /** The check or checkpoint to edit (a copy is edited). */
    check: RecipeCheck;
    /** Adding (Add) or changing (Save). */
    isNew: boolean;
    /** The recipe's view: its tables, for the condition suggestions. */
    view: RecipeView | null;
    elements: RecipeElement[];
}
interface Suggestion {
    /** What goes into the condition. */
    text: string;
    /** column · 3 cells · % */
    hint: string;
}
/**
 * Adds or changes one check (a condition with a level, when it applies and a
 * message) or one checkpoint (someone confirms, or approves with a password,
 * before a send). The standard SENTIENT dialog; it returns the check.
 */
export declare class RecipeCheckDialogComponent extends DialogComponent<RecipeCheckDialogComponent, RecipeCheck> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<RecipeCheckDialogComponent, RecipeCheck>;
    data: RecipeCheckDialogData;
    private translate;
    private actionPasswordService;
    private passwordsManager;
    readonly LEVELS: RecipeCheckLevel[];
    readonly WHEN: RecipeCheckWhen[];
    /** The "Create password…" option of the password list. */
    readonly CREATE_PASSWORD = "\0create";
    draft: RecipeCheck;
    /** Named passwords of the tenant, as `${Name}` references. */
    passwords: string[];
    suggestions: Suggestion[];
    private readonly original;
    private caret;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<RecipeCheckDialogComponent, RecipeCheck>, data: RecipeCheckDialogData, translate: TranslateService, actionPasswordService: ActionPasswordService, passwordsManager: ActionPasswordsManagerService);
    ngOnInit(): void;
    get isCheckpoint(): boolean;
    /** Closing without saving asks first when something was changed. */
    hasUnsavedChanges(): boolean;
    hasWhen(w: RecipeCheckWhen): boolean;
    setWhen(w: RecipeCheckWhen, on: boolean): void;
    setMode(mode: 'confirm' | 'password'): void;
    private loadPasswords;
    /** A password from the list, or "Create password…": the Action passwords dialog, then the new one. */
    pickPassword(value: string, select: MatSelect): void;
    passwordLabel(ref: string): string;
    get valid(): boolean;
    cancel(): void;
    save(): void;
    /** Table columns and rows (Table.Column), then elements, matching the word at the caret. */
    onCondition(input: HTMLInputElement): void;
    /** Replaces the word at the caret with the chosen suggestion. */
    pick(input: HTMLInputElement, text: string): void;
    /** `[Table name]` when the name has characters a plain reference can't hold. */
    private ref;
    /** The name being typed at the caret (letters, digits, `_`, `.`, and a `[...]` reference). */
    private wordAt;
    private unitOf;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeCheckDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeCheckDialogComponent, "st-recipe-check-dialog", never, {}, {}, never, never, false, never>;
}
export {};
