import { OnInit } from '@angular/core';
import { DialogComponent } from '@shared/components/dialog.component';
import { RelatedItem } from '@shared/models/solution.models';
import { Neighbour, RelatedGraph } from './related-items';
import * as i0 from "@angular/core";
export interface SolutionCollectDialogData {
    /** Ids of the items to start from (a row's or a page's own item). */
    ids?: string[];
    /** The template's name to begin with. */
    name?: string;
}
/**
 * Create template: any items of this tenant, with what is related to them,
 * as a template here or as a package for another server. The left side shows
 * the items as a tree of relations (or all items), the right side what is
 * selected and whether anything it needs is missing.
 */
export declare class SolutionCollectDialogComponent extends DialogComponent<SolutionCollectDialogComponent, any> implements OnInit {
    readonly data: SolutionCollectDialogData;
    private readonly solutionService;
    private readonly translate;
    private readonly dialog;
    private readonly destroyRef;
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly category: import("@angular/core").WritableSignal<string>;
    readonly version: import("@angular/core").WritableSignal<string>;
    readonly attributes: import("@angular/core").WritableSignal<boolean>;
    readonly tokens: import("@angular/core").WritableSignal<boolean>;
    /** Days of past telemetry; 0: all, -1: none (a select shows nothing for null). */
    readonly history: import("@angular/core").WritableSignal<number>;
    readonly historyChoices: {
        days: number;
        label: string;
    }[];
    readonly graph: import("@angular/core").WritableSignal<RelatedGraph>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    /** The template or package is being made; how far reading the telemetry is. */
    readonly working: import("@angular/core").WritableSignal<boolean>;
    readonly progress: import("@angular/core").WritableSignal<{
        total: number;
        done: number;
    }>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly exported: import("@angular/core").WritableSignal<string>;
    readonly full: import("@angular/core").WritableSignal<boolean>;
    /** Names of the tenant's own templates: saving under one of them replaces it. */
    private readonly ownTemplates;
    readonly tab: import("@angular/core").WritableSignal<"related" | "all">;
    readonly type: import("@angular/core").WritableSignal<string>;
    readonly text: import("@angular/core").WritableSignal<string>;
    /** Items in the order they were added. */
    readonly selected: import("@angular/core").WritableSignal<number[]>;
    /** Items the tree starts from. */
    readonly roots: import("@angular/core").WritableSignal<number[]>;
    /** Show only what is related to this one. */
    readonly only: import("@angular/core").WritableSignal<number>;
    /** Open branches by their path ("3.17.5"). */
    readonly open: import("@angular/core").WritableSignal<{
        [path: string]: boolean;
    }>;
    private readonly limits;
    readonly selectedSet: import("@angular/core").Signal<Set<number>>;
    readonly missing: import("@angular/core").Signal<number[]>;
    /** Calculated fields, alarm rules and pipelines defined on what is selected, and what those need. */
    readonly left: import("@angular/core").Signal<number[]>;
    readonly leftDefined: import("@angular/core").Signal<number>;
    readonly replaces: import("@angular/core").Signal<boolean>;
    private readonly hits;
    private readonly start;
    private readonly branches;
    readonly treeRoots: import("@angular/core").Signal<number[]>;
    readonly all: import("@angular/core").Signal<number[]>;
    readonly types: import("@angular/core").Signal<{
        type: string;
        label: string;
    }[]>;
    constructor();
    ngOnInit(): void;
    item(i: number): RelatedItem;
    icon(i: number): string;
    typeLabel(type: string): string;
    /** What stands under an item: all it is directly related to, except the items above it. */
    children(item: number, path: string): Neighbour[];
    isOpen(path: string): boolean;
    toggle(path: string): void;
    limit(list: string): number;
    more(list: string): void;
    setSelected(item: number, on: boolean): void;
    private add;
    /** Off the list, and off the start of the tree. */
    remove(item: number): void;
    clear(): void;
    selectNeeded(): void;
    selectDefined(): void;
    /** What is directly related to the selection (or to the one item shown), with everything those need and all that is defined on them. */
    selectRelated(): void;
    showOnly(item: number): void;
    setTab(tab: 'related' | 'all'): void;
    get valid(): boolean;
    private request;
    save(): void;
    export(): void;
    /** Starts the job and follows it to its end. */
    private run;
    /** " 1,200,000 past values (5-minute averages)." */
    private historyText;
    private failed;
    toggleFull(): void;
    cancel(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionCollectDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionCollectDialogComponent, "st-solution-collect-dialog", never, {}, {}, never, never, false, never>;
}
