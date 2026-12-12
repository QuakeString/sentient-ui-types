import { ChangeDetectorRef, DestroyRef } from '@angular/core';
import { RecipeService } from '@core/http/recipe.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Recipe, RecipeElement, RecipeElementType } from '@shared/models/recipe.models';
import { specFor, recipeInputKind } from '@shared/models/recipe-element-type.spec';
import { RecipeCheckResult, RecipeView } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
export interface RecipeDataAddDialogData {
    /** Recipes the widget is configured to surface — the user picks one as the
     *  parent of the new value record. Each carries its element schema. */
    recipes: Recipe[];
}
export interface RecipeDataAddResult {
    recipeId: string;
    name: string;
    description?: string;
    values: Record<string, unknown>;
}
/** Lightweight "Add recipe data" dialog for the runtime widget. Mirrors the
 *  widget's inline edit form (schema-driven inputs per element type) but for
 *  a brand-new record: pick the parent recipe, name it, fill its values. */
export declare class RecipeDataAddDialogComponent {
    private dialogRef;
    private fb;
    private cd;
    data: RecipeDataAddDialogData;
    private recipeService;
    private destroyRef;
    readonly TYPE: typeof RecipeElementType;
    readonly specFor: typeof specFor;
    readonly label: (el: RecipeElement | null | undefined) => string;
    form: FormGroup;
    recipes: Recipe[];
    selectedRecipe: Recipe | null;
    elements: RecipeElement[];
    /** All elements when the recipe shows as tables (recipe layout), else null. */
    layoutElements: RecipeElement[] | null;
    /** Inputs not in a table (all of them without tables). */
    plainElements: RecipeElement[];
    /** Calculated / live / fixed values worked out from the values typed so far. */
    worked: Record<string, unknown> | null;
    /** Values the preview could not work out, and why. */
    problems: {
        key: string;
        message: string;
    }[] | null;
    /** The recipe's view, and its checks against the values typed so far. */
    view: RecipeView | null;
    checks: RecipeCheckResult[] | null;
    /** Warnings acknowledged here (sending asks again; the record has no id yet). */
    acknowledged: Set<string>;
    private work$;
    constructor(dialogRef: MatDialogRef<RecipeDataAddDialogComponent>, fb: FormBuilder, cd: ChangeDetectorRef, data: RecipeDataAddDialogData, recipeService: RecipeService, destroyRef: DestroyRef);
    get valuesGroup(): FormGroup;
    onRecipeChange(recipeId: string): void;
    /** Resolve the chosen recipe and rebuild the per-element value controls,
     *  seeded with each element's default. */
    private selectRecipe;
    /** Seed a control with the element's declared default, falling back to a
     *  type-appropriate empty value. */
    private defaultFor;
    /** A failing Block check stops saving the new record. */
    get saveBlocked(): boolean;
    acknowledge(id: string): void;
    add(): void;
    cancel(): void;
    private coerce;
    recipeName(r: Recipe): string;
    trackByKey: (_: number, el: RecipeElement) => string;
    readonly inputKind: typeof recipeInputKind;
    private idOf;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeDataAddDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeDataAddDialogComponent, "tb-recipe-data-add-dialog", never, {}, {}, never, never, true, never>;
}
