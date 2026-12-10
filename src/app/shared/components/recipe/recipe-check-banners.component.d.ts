import { EventEmitter } from '@angular/core';
import { RecipeCheckResult } from '@shared/models/recipe-view';
import * as i0 from "@angular/core";
/**
 * The recipe's failing checks above its values: Block (red; says what it
 * stops), Warning (amber; Acknowledge, remembered for the send) and Info.
 */
export declare class RecipeCheckBannersComponent {
    checks: RecipeCheckResult[] | null;
    /** Warning ids the operator acknowledged. */
    acknowledged: Set<string> | null;
    /** Show Acknowledge on warnings. */
    ackable: boolean;
    acknowledge: EventEmitter<string>;
    get shown(): RecipeCheckResult[];
    icon(r: RecipeCheckResult): string;
    /** The message after the name, when it says more than the name. */
    detail(r: RecipeCheckResult): string;
    /** What a failing Block check stops: saving (and so sending) or only sending. */
    stops(r: RecipeCheckResult): 'save' | 'send';
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeCheckBannersComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeCheckBannersComponent, "st-recipe-check-banners", never, { "checks": { "alias": "checks"; "required": false; }; "acknowledged": { "alias": "acknowledged"; "required": false; }; "ackable": { "alias": "ackable"; "required": false; }; }, { "acknowledge": "acknowledge"; }, never, never, true, never>;
}
