/**
 * Recipe data as a spreadsheet laid out like the recipe's View: one sheet per
 * record with its sections, tables (title, row names, column headers with
 * units, the summary row) and field lists, and a "Fields" sheet listing every
 * element (label, key, type, kind, unit, formula, source, limits).
 *
 * Calculated cells are real spreadsheet formulas over the cells of the
 * elements they use, with the value the server worked out cached (so the file
 * opens showing the same numbers) and the recipe's own formula in the cell's
 * note. The formula syntax (`rule-engine/src/nodes/math/expression.rs`) maps
 * one to one: `%` becomes a truncating remainder, `^` POWER, `log` LN, and so
 * on, with the element's rounding (decimals, whole numbers) as ROUND.
 */
import * as XLSX from 'xlsx';
import { Recipe, RecipeData } from '@shared/models/recipe.models';
import { RecipeSummaryFn } from '@shared/models/recipe-view';
export interface RecipeExportItem {
    recipe: Recipe;
    data: RecipeData;
    /** Worked-out values (calculated, live, fixed) from the recipe preview. */
    worked: Record<string, unknown>;
}
/** The words the sheets use (translated by the caller). */
export interface RecipeExportText {
    recipe: string;
    id: string;
    name: string;
    description: string;
    updated: string;
    summary: string;
    summaryFn: Record<RecipeSummaryFn, string>;
    otherFields: string;
    fieldsSheet: string;
    label: string;
    key: string;
    type: string;
    kind: string;
    kinds: Record<string, string>;
    unit: string;
    formula: string;
    source: string;
    min: string;
    max: string;
    decimals: string;
    defaultValue: string;
}
/**
 * The spreadsheet formula (without `=`) for a recipe formula, with each
 * element named through `ref` (its cell); null when it can't be written
 * (a name with no cell, or text the formula syntax refuses).
 */
export declare const recipeFormulaToSheet: (src: string, ref: (name: string) => string | null) => string | null;
/** The workbook: a sheet per record (in the given order), then the fields. */
export declare const recipeDataWorkbook: (items: RecipeExportItem[], text: RecipeExportText) => XLSX.WorkBook;
