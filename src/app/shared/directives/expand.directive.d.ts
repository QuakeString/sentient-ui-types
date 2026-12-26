import { OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import * as i0 from "@angular/core";
/** Calls `changed` in every frame in which something opens or closes, and once
 *  at the end, before the frame is painted. Returns how to stop. */
export declare function followExpand(changed: () => void): () => void;
/** Calls `done` once nothing opens or closes any more: for what must stay on
 *  screen while its part closes (an edit form that is thrown away). */
export declare function afterExpand(done: () => void): void;
/**
 * Shows an element while the value is true, like `@if`, opening and closing it
 * by its height with a fade. A closed one is not in the page.
 *
 *     <button (click)="open.set(!open())" [attr.aria-expanded]="open()">…
 *       <mat-icon class="st-expand-arrow" [class.st-open]="open()">expand_more</mat-icon></button>
 *     <div *stExpand="open()">…</div>
 *
 * The gap of a flex column closes with it. Give other space around the content
 * as padding of this element: a margin of its first or last child, or the gap
 * of a grid, would be added in one step.
 */
export declare class ExpandDirective implements OnChanges, OnDestroy {
    readonly stExpand: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    private readonly template;
    private readonly container;
    private readonly zone;
    private view;
    private animation;
    private queued;
    private gone;
    ngOnChanges(changes: SimpleChanges): void;
    private move;
    ngOnDestroy(): void;
    private get element();
    private settle;
    static ɵfac: i0.ɵɵFactoryDeclaration<ExpandDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ExpandDirective, "[stExpand]", never, { "stExpand": { "alias": "stExpand"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
/**
 * On a box whose content changes with the value: its height moves to the new
 * one, children that stay slide to their new place, new ones fade in and
 * removed ones fade out.
 *
 *     <button [stExpandChange]="shut" stExpandClass="st-collapsed">…@if (shut) { <span>…</span> }</button>
 *     <div [stExpandChange]="all()">@for (row of rows(); track row.id) { … }</div>
 *
 * A class that changes the layout with the value goes in `stExpandClass`: a
 * class binding would be applied before the old layout is measured.
 */
export declare class ExpandChangeDirective implements OnChanges, OnDestroy {
    readonly stExpandChange: import("@angular/core").InputSignal<unknown>;
    readonly stExpandClass: import("@angular/core").InputSignal<string>;
    /** Off: the content changes at once. */
    readonly stExpandMotion: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    private readonly el;
    private readonly zone;
    private height;
    private moves;
    private ghosts;
    private queued;
    private gone;
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    private children;
    /** A removed child once more, over the others and out of the layout, in half the time. */
    private fadeOut;
    private clear;
    static ɵfac: i0.ɵɵFactoryDeclaration<ExpandChangeDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ExpandChangeDirective, "[stExpandChange]", never, { "stExpandChange": { "alias": "stExpandChange"; "required": true; "isSignal": true; }; "stExpandClass": { "alias": "stExpandClass"; "required": false; "isSignal": true; }; "stExpandMotion": { "alias": "stExpandMotion"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
