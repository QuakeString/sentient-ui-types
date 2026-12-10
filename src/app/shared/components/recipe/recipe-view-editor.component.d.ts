import { EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { TranslateService } from '@ngx-translate/core';
import { RecipeElement } from '@shared/models/recipe.models';
import { RecipeView, RecipeViewBlock, RecipeViewBlockType, RecipeSummaryFn } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
/**
 * Builds a recipe's view: an ordered list of sections, tables and field
 * lists that refer to elements by key (drag to order). Auto-arrange is only
 * a helper: it adds tables for elements not in the view yet, from their
 * names. Emits a new view object on every change.
 */
export declare class RecipeViewEditorComponent implements OnChanges {
    private translate;
    view: RecipeView;
    elements: RecipeElement[];
    editable: boolean;
    /** Number of checks that use each table (shown on its card). */
    checksPerTable: Record<string, number>;
    viewChange: EventEmitter<RecipeView>;
    blocks: RecipeViewBlock[];
    note: string | null;
    /** The block or row/column name being renamed: `${blockId}|title`, `${blockId}|row|i`, `${blockId}|col|i`. */
    renaming: string | null;
    readonly label: (el: RecipeElement | null | undefined) => string;
    private byKey;
    constructor(translate: TranslateService);
    ngOnChanges(changes: SimpleChanges): void;
    element(key: string | undefined): RecipeElement | undefined;
    /** Elements not shown anywhere in the view. */
    get outside(): RecipeElement[];
    private emit;
    add(type: RecipeViewBlockType, into?: RecipeViewBlock): void;
    remove(block: RecipeViewBlock, list: RecipeViewBlock[]): void;
    /** Moves a section's blocks out to where the section was, then removes the section. */
    unwrap(block: RecipeViewBlock, list: RecipeViewBlock[]): void;
    drop(list: RecipeViewBlock[], event: CdkDragDrop<unknown>): void;
    startRename(id: string): void;
    commitTitle(block: RecipeViewBlock, value: string): void;
    commitRowName(block: RecipeViewBlock, r: number, value: string): void;
    commitColumnName(block: RecipeViewBlock, c: number, value: string): void;
    setRowsTitle(block: RecipeViewBlock, value: string): void;
    addRow(block: RecipeViewBlock): void;
    addColumn(block: RecipeViewBlock): void;
    removeRow(block: RecipeViewBlock, r: number): void;
    removeColumn(block: RecipeViewBlock, c: number): void;
    moveColumn(block: RecipeViewBlock, c: number, by: number): void;
    dropRow(block: RecipeViewBlock, event: CdkDragDrop<unknown>): void;
    setCell(block: RecipeViewBlock, r: number, column: string, key: string | null): void;
    /** Adds the summary row (every column None until chosen) or removes it. */
    toggleSummary(block: RecipeViewBlock): void;
    setSummary(block: RecipeViewBlock, column: string, fn: RecipeSummaryFn | null): void;
    readonly SUMMARY_FNS: RecipeSummaryFn[];
    addItem(block: RecipeViewBlock, key: string): void;
    removeItem(block: RecipeViewBlock, i: number): void;
    dropItem(block: RecipeViewBlock, event: CdkDragDrop<unknown>): void;
    /** "3 rows × 2 columns", "1 field". */
    size(block: RecipeViewBlock): string;
    /**
     * Adds tables for the elements not in the view yet, from their names
     * (charcoal_1_moisture → row Charcoal-1, column Moisture); calculated
     * leftovers go to a Totals field list. The rest stays outside the view.
     */
    autoArrange(): void;
    trackBlock: (_: number, b: RecipeViewBlock) => string;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeViewEditorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeViewEditorComponent, "st-recipe-view-editor", never, { "view": { "alias": "view"; "required": false; }; "elements": { "alias": "elements"; "required": false; }; "editable": { "alias": "editable"; "required": false; }; "checksPerTable": { "alias": "checksPerTable"; "required": false; }; }, { "viewChange": "viewChange"; }, never, never, false, never>;
}
