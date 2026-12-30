import { OnInit } from '@angular/core';
import { SolutionMatchAction, SolutionMatching, SolutionMatchRow } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** What the "What to do" list of a row holds beside the actions. */
type Choice = SolutionMatchAction | 'OTHER';
interface Candidate {
    id: string;
    name: string;
}
/**
 * Install of a template made from a running server: what each of its items
 * becomes on this one. Items that are here already are listed with a choice
 * (use, replace, create a copy, another one); the rest is created.
 */
export declare class SolutionMatchingComponent implements OnInit {
    readonly templateId: import("@angular/core").InputSignal<string>;
    /** The solution's name: an installed one of that name is updated. */
    readonly solutionName: import("@angular/core").InputSignal<string>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    /** The choices, once the server has answered for them; null while it has not. */
    readonly matching: import("@angular/core").OutputEmitterRef<SolutionMatching>;
    private readonly solutionService;
    private readonly translate;
    private readonly destroyRef;
    readonly prefix: import("@angular/core").WritableSignal<string>;
    private readonly decisions;
    readonly rows: import("@angular/core").WritableSignal<SolutionMatchRow[]>;
    readonly installed: import("@angular/core").WritableSignal<boolean>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly showNew: import("@angular/core").WritableSignal<boolean>;
    readonly limit: import("@angular/core").WritableSignal<number>;
    readonly newLimit: import("@angular/core").WritableSignal<number>;
    /** The row whose other item is being picked, what was typed for it, and what this server has. */
    readonly picking: import("@angular/core").WritableSignal<string>;
    readonly typed: import("@angular/core").WritableSignal<string>;
    private readonly here;
    /** Rows with something to decide. An item that has another chosen for it stays among them. */
    readonly existing: import("@angular/core").Signal<SolutionMatchRow[]>;
    readonly fresh: import("@angular/core").Signal<SolutionMatchRow[]>;
    /** Items of the package that are on this server under the same name. */
    readonly sameCount: import("@angular/core").Signal<number>;
    readonly missingCount: import("@angular/core").Signal<number>;
    readonly candidates: import("@angular/core").Signal<Candidate[]>;
    private readonly asked;
    private readonly asked$;
    ngOnInit(): void;
    icon(row: SolutionMatchRow): string;
    typeLabel(row: SolutionMatchRow): string;
    /** Another item of this server was picked for it. */
    chosen(row: SolutionMatchRow): boolean;
    statusLabel(row: SolutionMatchRow): string;
    /** What can be done with an item, the usual first. */
    choices(row: SolutionMatchRow): {
        value: Choice;
        label: string;
    }[];
    choose(row: SolutionMatchRow, choice: Choice): void;
    /** The same for every item that is here under the same name. */
    chooseAll(action: 'USE' | 'REPLACE' | 'COPY'): void;
    private decide;
    pick(row: SolutionMatchRow): void;
    picked(row: SolutionMatchRow, id: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionMatchingComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionMatchingComponent, "st-solution-matching", never, { "templateId": { "alias": "templateId"; "required": true; "isSignal": true; }; "solutionName": { "alias": "solutionName"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "matching": "matching"; }, never, never, false, never>;
}
export {};
