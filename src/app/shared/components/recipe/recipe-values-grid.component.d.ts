import { ElementRef, OnChanges, SimpleChanges } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { RecipeElement } from '@shared/models/recipe.models';
import { RecipeLayoutTable } from '@shared/models/recipe-layout';
import { RecipeCheckLevel, RecipeCheckResult, RecipeView, RecipeSummaryFn } from '@shared/models/recipe-view';
import { recipeInputKind } from '@shared/models/recipe-element-type.spec';
import * as i0 from "@angular/core";
/** A table of the view, ready to show. */
interface GridTable {
    /** Index among the view's tables (keyboard moves, cell ids). */
    idx: number;
    table: RecipeLayoutTable;
    /** The summary row and what it shows per column index (absent = nothing). */
    summaryRow: boolean;
    summary: (RecipeSummaryFn | undefined)[];
    /** Indexes into the table's rows / columns that the filter keeps. */
    rows: number[];
    columns: number[];
}
type GridPart = {
    kind: 'table';
    t: GridTable;
} | {
    kind: 'fields';
    title?: string;
    items: RecipeElement[];
} | {
    kind: 'section';
    s: GridSection;
};
interface GridSection {
    id: string;
    title: string;
    /** Fields shown in the section's header line (untitled field lists before its first table). */
    head: RecipeElement[];
    parts: GridPart[];
}
/**
 * A recipe's values as the recipe's view lays them out: sections (cards)
 * with their fields in the header line, tables (rows × columns, an optional
 * Σ row) and field lists. With `form` the input cells are editable (Tab
 * moves along a row, Enter down a column); calculated and live values come
 * from `worked` and are read-only. Cells used by a failing check are marked
 * (Block red, Warning amber). Elements the view doesn't show are left to the
 * host's plain list (`elementsOutsideView`).
 */
export declare class RecipeValuesGridComponent implements OnChanges {
    private host;
    elements: RecipeElement[];
    /** The recipe's view; absent = from the elements' old table places. */
    view: RecipeView | null;
    /** Check results (from the recipe preview), for marking cells. */
    checks: RecipeCheckResult[] | null;
    /** The values form (controls named by element key); cells are editable while it is enabled. */
    form: UntypedFormGroup | null;
    /** Saved values, shown when there is no form. */
    values: Record<string, unknown> | null;
    /** Worked-out values (calculated, live, fixed), e.g. from the recipe preview. */
    worked: Record<string, unknown> | null;
    /** Why values could not be worked out (from the preview), per element key. */
    problems: {
        key: string;
        message: string;
    }[] | null;
    /** Smaller cells, for the widget. */
    compact: boolean;
    /** The filter box (for recipes with many rows). */
    showFilter: boolean;
    sections: GridSection[];
    shown: GridSection[];
    tableCount: number;
    filter: string;
    marks: Map<string, RecipeCheckLevel>;
    readonly inputKind: typeof recipeInputKind;
    readonly label: (el: RecipeElement | null | undefined) => string;
    private byKey;
    private tables;
    constructor(host: ElementRef<HTMLElement>);
    ngOnChanges(changes: SimpleChanges): void;
    private build;
    private items;
    private table;
    applyFilter(): void;
    get filterHidesAll(): boolean;
    cell(table: RecipeLayoutTable, r: number, c: number): RecipeElement | undefined;
    /** An input the operator can change here. */
    editable(el: RecipeElement): boolean;
    isWorked(el: RecipeElement): boolean;
    value(el: RecipeElement): unknown;
    display(el: RecipeElement): string;
    /** Why a calculated or live value is missing, when the preview says. */
    problem(el: RecipeElement): string | null;
    invalid(el: RecipeElement): boolean;
    /** The failing check level that marks this element, if any. */
    mark(el: RecipeElement): RecipeCheckLevel | undefined;
    /** The most serious failing check over any value of the section (outlines the card). */
    sectionMarked(s: GridSection): RecipeCheckLevel | undefined;
    /** Hover text: label (key), limits, other unit, failing checks. */
    tip(el: RecipeElement, unit: string | null): string;
    limits(el: RecipeElement): string;
    private columnElements;
    /** The column's summary (sum, average, min or max of its numbers), or null when it shows none. */
    summaryValue(t: GridTable, c: number): string | null;
    /** A failing check over exactly this column's cells marks its Σ. */
    sumCheck(t: GridTable, c: number): RecipeCheckResult | undefined;
    /** Enter moves to the same column in the next row (Shift+Enter: up). */
    onKeydown(event: KeyboardEvent, t: number, r: number, c: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeValuesGridComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeValuesGridComponent, "st-recipe-values-grid", never, { "elements": { "alias": "elements"; "required": false; }; "view": { "alias": "view"; "required": false; }; "checks": { "alias": "checks"; "required": false; }; "form": { "alias": "form"; "required": false; }; "values": { "alias": "values"; "required": false; }; "worked": { "alias": "worked"; "required": false; }; "problems": { "alias": "problems"; "required": false; }; "compact": { "alias": "compact"; "required": false; }; "showFilter": { "alias": "showFilter"; "required": false; }; }, {}, never, never, true, never>;
}
export {};
