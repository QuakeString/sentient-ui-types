import { TranslateService } from '@ngx-translate/core';
import { RelatedItem, RelatedItems } from '@shared/models/solution.models';
/** One item beside another in the tree. */
export interface Neighbour {
    /** Its place in the list of items. */
    item: number;
    /** The item above does not work without it. */
    need: boolean;
    /** It is defined on the item above (a calculated field, an alarm rule, a pipeline). */
    part: boolean;
    /** What it is to the item above, as a translation key and its parameters. */
    label: string;
    params?: {
        type: string;
    };
}
/** Icon of each type of item, as the pages of those items show them. */
export declare const relatedItemIcons: {
    [type: string]: string;
};
/** What the tenant has and how it hangs together, for choosing what to copy. */
export declare class RelatedGraph {
    readonly items: RelatedItem[];
    private readonly around;
    private readonly places;
    constructor(data: RelatedItems);
    /** Two items that name each other are one line; "needs" says more than "is used by". */
    private add;
    placeOf(id: string): number;
    /** What is directly related to an item, what it needs first. */
    related(item: number): Neighbour[];
    /** Everything these items need, directly or through another, that is not among them. */
    needed(from: Iterable<number>): number[];
    /** The same with what is defined on them: without its calculated fields a device sends, but nothing is worked out. */
    complete(from: Iterable<number>): number[];
    private follow;
    /** Places of the items of a type whose name matches; null when nothing is filtered. */
    matching(type: string, text: string): Set<number> | null;
    /**
     * The tree while something is searched: every item once, under the item
     * nearest to a root, and only the branches that lead to a match.
     */
    branches(roots: number[], hits: Set<number>): Map<number, Neighbour[]>;
}
/** "5 minutes": the interval past telemetry is averaged over. */
export declare const intervalText: (translate: TranslateService, ms: number) => string;
