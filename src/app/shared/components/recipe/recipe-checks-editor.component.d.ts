import { EventEmitter, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { RecipeElement } from '@shared/models/recipe.models';
import { ActionPasswordService } from '@core/http/action-password.service';
import { RecipeBuiltinSetting, RecipeCheck, RecipeCheckLevel, RecipeCheckWhen, RecipeView } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
interface Suggestion {
    /** What goes into the condition. */
    text: string;
    /** column · 3 cells · % */
    hint: string;
}
/**
 * The recipe's checks: conditions in the formula language (with
 * sum/min/max/avg/count over Table.Column or Table.Row, and between), a
 * level (Info, Warning, Block), when they apply (editing, save, send) and a
 * message; checkpoints that need a person (confirm, or a password
 * approval); built-ins that can be switched off. The server checks the
 * conditions when the recipe is saved and enforces them.
 */
export declare class RecipeChecksEditorComponent implements OnInit, OnChanges {
    private translate;
    private actionPasswordService;
    view: RecipeView;
    elements: RecipeElement[];
    editable: boolean;
    viewChange: EventEmitter<RecipeView>;
    checks: RecipeCheck[];
    /** The check being edited (a copy) and the id it replaces (null = new). */
    draft: RecipeCheck | null;
    draftOf: string | null;
    /** Named passwords of the tenant, as `${Name}` references. */
    passwords: string[];
    suggestions: Suggestion[];
    private caret;
    readonly LEVELS: RecipeCheckLevel[];
    readonly WHEN: RecipeCheckWhen[];
    constructor(translate: TranslateService, actionPasswordService: ActionPasswordService);
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    get deviceOffline(): RecipeBuiltinSetting;
    private emit;
    setDeviceOffline(change: Partial<RecipeBuiltinSetting>): void;
    whenText(c: RecipeCheck): string;
    detailText(c: RecipeCheck): string;
    toggle(c: RecipeCheck, on: boolean): void;
    remove(c: RecipeCheck): void;
    newCheck(): void;
    newCheckpoint(): void;
    edit(c: RecipeCheck): void;
    cancel(): void;
    hasWhen(w: RecipeCheckWhen): boolean;
    setWhen(w: RecipeCheckWhen, on: boolean): void;
    get draftValid(): boolean;
    apply(): void;
    /** Table columns and rows (Table.Column), then elements, matching the word at the caret. */
    onCondition(input: HTMLInputElement): void;
    /** Replaces the word at the caret with the chosen suggestion. */
    pick(input: HTMLInputElement, text: string): void;
    /** `[Table name]` when the name has characters a plain reference can't hold. */
    private ref;
    /** The name being typed at the caret (letters, digits, `_`, `.`, and a `[...]` reference). */
    private wordAt;
    private unitOf;
    passwordLabel(ref: string): string;
    readonly label: (el: RecipeElement | null | undefined) => string;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeChecksEditorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeChecksEditorComponent, "st-recipe-checks-editor", never, { "view": { "alias": "view"; "required": false; }; "elements": { "alias": "elements"; "required": false; }; "editable": { "alias": "editable"; "required": false; }; }, { "viewChange": "viewChange"; }, never, never, false, never>;
}
export {};
