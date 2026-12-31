import { PackageCodeCheck, PackageCodeFinding, PackageCodeItem } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** The result of a package's code check: what to review first, what passed below, each with its code. */
export declare class PackageCodeCheckComponent {
    private readonly translate;
    readonly report: import("@angular/core").InputSignal<PackageCodeCheck>;
    /** The items whose code is shown. */
    readonly open: import("@angular/core").WritableSignal<ReadonlySet<PackageCodeItem>>;
    readonly passedOpen: import("@angular/core").WritableSignal<boolean>;
    readonly found: import("@angular/core").Signal<PackageCodeItem[]>;
    readonly passed: import("@angular/core").Signal<PackageCodeItem[]>;
    toggle(item: PackageCodeItem): void;
    section(item: PackageCodeItem): string;
    text(f: PackageCodeFinding): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<PackageCodeCheckComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PackageCodeCheckComponent, "st-package-code-check", never, { "report": { "alias": "report"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
