import { SolutionHistory, SolutionTodo } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** What the install job of a template made from a running server reports. */
export interface CollectedResult {
    solution: string;
    created: string[];
    updated: string[];
    matched: number;
    links?: {
        total: number;
        broken: {
            from: string;
            to: string;
            missing: boolean;
        }[];
    };
    todo?: SolutionTodo[];
    newDevices?: {
        id: string;
        name: string;
    }[];
    history?: SolutionHistory;
}
/** After the install of such a template: what was made, whether its links work, and what is left to do by hand. */
export declare class SolutionResultComponent {
    readonly result: import("@angular/core").InputSignal<CollectedResult>;
    private readonly deviceService;
    private readonly translate;
    private readonly destroyRef;
    readonly showTokens: import("@angular/core").WritableSignal<boolean>;
    readonly tokens: import("@angular/core").WritableSignal<{
        name: string;
        token: string;
    }[]>;
    readonly devices: import("@angular/core").Signal<{
        id: string;
        name: string;
    }[]>;
    readonly todo: import("@angular/core").Signal<SolutionTodo[]>;
    readonly broken: import("@angular/core").Signal<{
        from: string;
        to: string;
        missing: boolean;
    }[]>;
    /** Past telemetry written here, in words; null: the template has none. */
    readonly history: import("@angular/core").Signal<any>;
    toggleTokens(): void;
    downloadTokens(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionResultComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SolutionResultComponent, "st-solution-result", never, { "result": { "alias": "result"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
