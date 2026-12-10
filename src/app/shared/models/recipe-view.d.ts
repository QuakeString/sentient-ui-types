/**
 * A recipe's view (how its values show) and checks (conditions with a level
 * and a message), stored together on the recipe (`recipe.view`), apart from
 * the elements, which they refer to by key. The server evaluates the checks
 * (`api/src/services/recipe_checks.rs`) and refuses a save or send that a
 * Block check stops; this file only shapes and shows them.
 *
 * Unknown fields are kept as stored, so later additions (a repeating row
 * template, shared blocks) fit without a migration.
 */
import { RecipeElement } from './recipe.models';
export type RecipeViewBlockType = 'section' | 'table' | 'fields';
export interface RecipeViewColumn {
    name: string;
    unit?: string;
}
export interface RecipeViewRow {
    name: string;
    /** Column name → element key. */
    cells: Record<string, string>;
}
export interface RecipeViewItem {
    key: string;
}
export interface RecipeViewBlock {
    id: string;
    type: RecipeViewBlockType;
    title?: string;
    /** section: the blocks inside it. */
    children?: RecipeViewBlock[];
    /** table */
    columns?: RecipeViewColumn[];
    rows?: RecipeViewRow[];
    /** table: header of the first column (the row names), e.g. Material. */
    rowsTitle?: string;
    /** table: a summary row under the rows (off unless added). */
    summaryRow?: boolean;
    /** table: what the summary row shows per column (absent = nothing for that column). */
    summary?: Record<string, RecipeSummaryFn>;
    /** fields */
    items?: RecipeViewItem[];
    [extra: string]: unknown;
}
export type RecipeSummaryFn = 'sum' | 'avg' | 'min' | 'max';
export declare const RECIPE_SUMMARY_FNS: RecipeSummaryFn[];
export type RecipeCheckLevel = 'info' | 'warning' | 'block';
export type RecipeCheckWhen = 'editing' | 'save' | 'send';
export interface RecipeCheckpoint {
    mode: 'confirm' | 'password';
    /** mode password: `${Name}` or `pw:<id>`. */
    passwordRef?: string;
}
export interface RecipeCheck {
    id: string;
    name: string;
    level: RecipeCheckLevel;
    /** Empty = always. */
    when: RecipeCheckWhen[];
    condition?: string;
    message?: string;
    enabled: boolean;
    kind?: 'checkpoint';
    checkpoint?: RecipeCheckpoint;
}
export interface RecipeBuiltinSetting {
    enabled: boolean;
    level: RecipeCheckLevel;
}
export interface RecipeView {
    version: number;
    blocks: RecipeViewBlock[];
    checks: RecipeCheck[];
    builtins?: {
        deviceOffline?: RecipeBuiltinSetting;
    };
    [extra: string]: unknown;
}
/** One check's outcome, from the server (preview and send). */
export interface RecipeCheckResult {
    id: string;
    name: string;
    level: RecipeCheckLevel;
    /** condition, checkpoint or builtin. */
    kind: string;
    when: string[];
    ok: boolean;
    message: string;
    keys: string[];
    value?: number;
    checkpoint?: RecipeCheckpoint;
    /** A value it needs is missing: it can't tell yet. */
    unknown?: boolean;
}
export declare const emptyRecipeView: () => RecipeView;
/** A short id for a block or check, unique within the recipe. */
export declare const newViewId: (prefix: string) => string;
/**
 * The name people see: the element's label, else (before labels existed)
 * the name its old table place gave it, else its key made readable.
 */
export declare const elementLabel: (el: RecipeElement | null | undefined) => string;
/**
 * A key from a label: lower case, words joined by `_`, only letters, digits
 * and `_`, not starting with a digit, unique among `taken`.
 */
export declare const keyFromLabel: (label: string, taken?: Iterable<string>) => string;
/** Every block of the view, depth first. */
export declare const allBlocks: (blocks: RecipeViewBlock[] | undefined) => RecipeViewBlock[];
/** Element keys the view shows. */
export declare const viewKeys: (view: RecipeView | null | undefined) => Set<string>;
export interface ViewTableRef {
    /** The name checks use: the table's title, else its section's. */
    name: string;
    block: RecipeViewBlock;
}
/** Tables with the names checks refer to them by (`Quartz.Distribution`). */
export declare const viewTables: (view: RecipeView | null | undefined) => ViewTableRef[];
/**
 * The view from the per-element table places used before views existed
 * (`element.layout`): each table becomes a section with its fields and its
 * table, the totals a Totals section. Elements without a place stay out
 * (shown as the plain list).
 */
export declare const viewFromLayout: (elements: RecipeElement[] | null | undefined) => RecipeView;
/** The view a recipe shows: its own, else the one its elements' old table places give. */
export declare const effectiveRecipeView: (recipe: {
    view?: RecipeView | null;
    elements?: RecipeElement[];
} | null | undefined) => RecipeView;
/** Whether a check result applies at `when` (results carry their check's when; empty = always). */
export declare const checkApplies: (r: RecipeCheckResult, when: RecipeCheckWhen) => boolean;
/** Failing results to show (checkpoints and checks that can't tell yet are left out). */
export declare const failingChecks: (results: RecipeCheckResult[] | null | undefined, when?: RecipeCheckWhen) => RecipeCheckResult[];
/** Whether a failing Block check stops `when`. */
export declare const blockedBy: (results: RecipeCheckResult[] | null | undefined, when: RecipeCheckWhen) => RecipeCheckResult[];
/** Element key → the most serious failing level among the checks that use it. */
export declare const checkHighlights: (results: RecipeCheckResult[] | null | undefined) => Map<string, RecipeCheckLevel>;
/** Elements the view does not show (the hosts list them plainly). */
export declare const elementsOutsideView: (view: RecipeView | null | undefined, elements: RecipeElement[] | null | undefined) => RecipeElement[];
export declare const recipeAcknowledged: (recordId: string | null | undefined) => Set<string>;
export declare const acknowledgeRecipeWarning: (recordId: string | null | undefined, checkId: string) => Set<string>;
