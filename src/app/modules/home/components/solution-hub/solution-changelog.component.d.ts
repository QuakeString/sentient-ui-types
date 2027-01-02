import { SolutionRelease } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** What changed in each version of a template, newest first. */
export declare class SolutionChangelogComponent {
    readonly changelog: import("@angular/core").InputSignal<SolutionRelease[]>;
    readonly kinds: import("@shared/models/solution.models").SolutionChangeKind[];
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionChangelogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionChangelogComponent, "st-solution-changelog", never, { "changelog": { "alias": "changelog"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
