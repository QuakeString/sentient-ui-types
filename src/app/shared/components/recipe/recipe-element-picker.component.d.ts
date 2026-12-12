import { AfterViewInit, ElementRef, EventEmitter, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { FocusMonitor } from '@angular/cdk/a11y';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { RecipeElement } from '@shared/models/recipe.models';
import * as i0 from "@angular/core";
/**
 * Picks a recipe element by typing: the list narrows to the elements whose
 * key or name matches (the key search of the key pickers, typos and gaps
 * allowed), best first. Up/down and Enter pick; Escape or leaving the field
 * without picking keeps the element it had.
 */
export declare class RecipeElementPickerComponent implements OnChanges, AfterViewInit, OnDestroy {
    private focusMonitor;
    inputRef: ElementRef<HTMLInputElement>;
    trigger: MatAutocompleteTrigger;
    constructor(focusMonitor: FocusMonitor);
    /**
     * Only a click or the keyboard opens the list: focus set by the page (the
     * form focusing its first field) leaves the field as it is.
     */
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    elements: RecipeElement[];
    /** The element key, or null for none. */
    value: string | null;
    /** Offer "—" (no element). */
    allowNone: boolean;
    placeholder: string;
    /** Show the key in the calculated / live colour. */
    worked: boolean;
    /** Always start empty (an "add element" field): picking only emits. */
    clearOnPick: boolean;
    valueChange: EventEmitter<string>;
    readonly NONE = "\0none";
    readonly label: (el: RecipeElement | null | undefined) => string;
    /** What the field shows. */
    text: string;
    /** What was typed to filter (empty: the whole list). */
    query: string;
    shown: RecipeElement[];
    ngOnChanges(changes: SimpleChanges): void;
    private display;
    /** Focused: the field is empty for typing (the current key shows as its placeholder). */
    focused: boolean;
    onFocus(input: HTMLInputElement): void;
    onInput(value: string): void;
    private filter;
    pick(event: MatAutocompleteSelectedEvent, input: HTMLInputElement): void;
    /** Leaving the field: back to its element unless a pick or the list is still on it. */
    onBlur(input: HTMLInputElement): void;
    /** Leaving without a pick: back to the element it had. */
    restore(input: HTMLInputElement): void;
    isWorked(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeElementPickerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeElementPickerComponent, "st-recipe-element-picker", never, { "elements": { "alias": "elements"; "required": false; }; "value": { "alias": "value"; "required": false; }; "allowNone": { "alias": "allowNone"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "worked": { "alias": "worked"; "required": false; }; "clearOnPick": { "alias": "clearOnPick"; "required": false; }; }, { "valueChange": "valueChange"; }, never, never, false, never>;
}
