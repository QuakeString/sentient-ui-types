/**
 * Recipe elements shown as tables: each element may sit in a cell (table,
 * material row, property column) or with the totals under the tables. The
 * order of tables, rows and columns is the order in which they first appear
 * in the element list, so reordering is reordering elements.
 */
import { RecipeElement, RecipeElementLayout } from './recipe.models';
export interface RecipeLayoutColumn {
    name: string;
    /** The unit of the column's cells, when they all have the same one. */
    unit?: string;
}
export interface RecipeLayoutTable {
    name: string;
    columns: RecipeLayoutColumn[];
    rows: string[];
    /** cells[row][column], absent where the table has no element. */
    cells: RecipeElement[][];
    /** Elements with this table but no row or column: fields shown in the table's header line. */
    fields: RecipeElement[];
    /** Header of the first column (the row names), e.g. Step; absent = the table's name is shown there. */
    rowsTitle?: string;
}
export interface RecipeLayout {
    tables: RecipeLayoutTable[];
    /** Shown under the tables, e.g. totals. */
    footer: RecipeElement[];
    /** Not placed: shown as the plain list. */
    other: RecipeElement[];
}
/** Whether an element has a cell (table, row and column all named). */
export declare const inTable: (el: RecipeElement) => boolean;
export declare const inFooter: (el: RecipeElement) => boolean;
/** A table named, no row and no column: a field of that table, in its header line. */
export declare const isTableField: (el: RecipeElement) => boolean;
/** A table and only one of row and column: no place yet. */
export declare const placeIncomplete: (el: RecipeElement) => boolean;
/** Whether the recipe uses tables at all (otherwise it shows as before). */
export declare const hasRecipeLayout: (elements: RecipeElement[] | null | undefined) => boolean;
/** Tables, footer and the rest, in element order. Two elements in one cell: the first wins, the other goes to the rest. */
export declare const buildRecipeLayout: (elements: RecipeElement[] | null | undefined) => RecipeLayout;
/** The label of a table field or footer element: its row name, else its column name, else a readable form of its key. */
export declare const footerLabel: (el: RecipeElement) => string;
/**
 * The elements reordered to follow a layout: table by table, row by row,
 * column by column, then the footer, then the rest. Elements of a table,
 * row or column missing from the lists keep their relative order at the end
 * of their group.
 */
export declare const orderElementsByLayout: (elements: RecipeElement[], layout: RecipeLayout) => RecipeElement[];
/** Moves an item of a list (for drag and drop on the layout lists). */
export declare const moveItem: <T>(list: T[], from: number, to: number) => T[];
/** Reorders a table's rows or columns (cells move with them). */
export declare const reorderTable: (table: RecipeLayoutTable, what: "rows" | "columns", from: number, to: number) => RecipeLayoutTable;
/** A readable label from a key part: `charcoal_1` → `Charcoal-1`, `qtz` → `QTZ`. */
export declare const humanizeKey: (key: string) => string;
export interface AutoArrangeResult {
    /** The new layout per element key (only for elements that had none). */
    layouts: Map<string, RecipeElementLayout>;
    tables: {
        name: string;
        rows: number;
        columns: number;
    }[];
    footer: number;
    other: number;
}
/**
 * Fills the layout of elements that have none from their names: the last
 * part of a name is a property (column) when two or more materials share
 * it, the rest is the material (row): `charcoal_1_moisture` → row
 * `Charcoal-1`, column `Moisture`. Materials with the same properties make
 * one table. Calculated elements left over go to the footer; the rest stay
 * in the plain list. Elements that already have a layout are kept.
 */
export declare const autoArrange: (elements: RecipeElement[]) => AutoArrangeResult;
