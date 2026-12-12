import { EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { RecipeElement } from '@shared/models/recipe.models';
import { RecipeBuiltinSetting, RecipeCheck, RecipeCheckWhen, RecipeView } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
/**
 * The recipe's checks, in three tables on one grid (number, name, level,
 * when, condition, on, actions): checks (a condition in the formula language,
 * with a level, when it applies and a message), checkpoints (someone confirms,
 * or approves with a password, before a send) and the built-in checks. Adding
 * and changing open the standard dialog. The server evaluates the conditions
 * and enforces them.
 */
export declare class RecipeChecksEditorComponent implements OnChanges {
    private translate;
    private dialog;
    view: RecipeView;
    elements: RecipeElement[];
    editable: boolean;
    viewChange: EventEmitter<RecipeView>;
    checks: RecipeCheck[];
    readonly WHEN: RecipeCheckWhen[];
    readonly label: (el: RecipeElement | null | undefined) => string;
    constructor(translate: TranslateService, dialog: MatDialog);
    ngOnChanges(changes: SimpleChanges): void;
    get conditions(): RecipeCheck[];
    get checkpoints(): RecipeCheck[];
    get deviceOffline(): RecipeBuiltinSetting;
    private emit;
    setDeviceOffline(change: Partial<RecipeBuiltinSetting>): void;
    whenText(c: RecipeCheck): string;
    /** Checkpoint: who approves (Operator, or the password's name). */
    whoText(c: RecipeCheck): string;
    toggle(c: RecipeCheck, on: boolean): void;
    remove(c: RecipeCheck): void;
    newCheck(): void;
    newCheckpoint(): void;
    edit(c: RecipeCheck): void;
    private open;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeChecksEditorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeChecksEditorComponent, "st-recipe-checks-editor", never, { "view": { "alias": "view"; "required": false; }; "elements": { "alias": "elements"; "required": false; }; "editable": { "alias": "editable"; "required": false; }; }, { "viewChange": "viewChange"; }, never, never, false, never>;
}
