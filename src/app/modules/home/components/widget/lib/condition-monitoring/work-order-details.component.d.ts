import { WidgetContext } from '@home/models/widget-component.models';
import { Evidence, WorkOrder, WorkOrderActivity, WorkOrderPriority, WorkOrderStatus } from './condition-monitoring.models';
import { Watcher } from './work-order.models';
import { PickedPerson } from './work-order-person.component';
import * as i0 from "@angular/core";
type Tab = 'details' | 'work' | 'files' | 'cause' | 'activity';
/** Downloads a machine's findings and work of the last year. */
export declare class MachineHistoryButtonComponent {
    readonly machine: import("@angular/core").InputSignal<{
        entityType: string;
        id: string;
        name: string;
    }>;
    private readonly api;
    save(format: 'csv' | 'xlsx' | 'pdf'): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineHistoryButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineHistoryButtonComponent, "st-wo-history-button", never, { "machine": { "alias": "machine"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
/** One work order: its status and next step, and in tabs the repair check, the
 *  assignment and finding, the work done, files, root cause and activity. */
export declare class WorkOrderDetailsComponent {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly order: import("@angular/core").InputSignal<WorkOrder>;
    /** Page with the spectra of a machine. */
    readonly chartState: import("@angular/core").InputSignal<string>;
    /** In a window with its own close button. */
    readonly inWindow: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    readonly changed: import("@angular/core").OutputEmitterRef<WorkOrder>;
    readonly closed: import("@angular/core").OutputEmitterRef<void>;
    /** A new order for the machine, with this title and description. */
    readonly follow: import("@angular/core").OutputEmitterRef<{
        title: string;
        description: string;
    }>;
    readonly priorities: WorkOrderPriority[];
    readonly evidenceColumns: string[];
    readonly tab: import("@angular/core").WritableSignal<Tab>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly fileCount: import("@angular/core").WritableSignal<number>;
    /** The status a note is being asked for. */
    readonly asking: import("@angular/core").WritableSignal<WorkOrderStatus>;
    readonly note: import("@angular/core").WritableSignal<string>;
    readonly comment: import("@angular/core").WritableSignal<string>;
    readonly machine: import("@angular/core").Signal<{
        entityType: string;
        id: string;
        name: string;
    }>;
    readonly isClosed: import("@angular/core").Signal<boolean>;
    readonly late: import("@angular/core").Signal<boolean>;
    readonly status: import("@angular/core").Signal<string>;
    readonly tabs: import("@angular/core").Signal<{
        value: Tab;
        text: string;
    }[]>;
    readonly check: import("@angular/core").Signal<import("./work-order.models").RepairCheck>;
    readonly result: import("@angular/core").Signal<{
        text: string;
        css: string;
    }>;
    readonly checkText: import("@angular/core").Signal<string>;
    readonly finding: import("@angular/core").Signal<any>;
    readonly evidence: import("@angular/core").Signal<Evidence[]>;
    readonly captures: import("@angular/core").Signal<import("./clip-player.component").FindingCapture[]>;
    /** The advice came with the finding; a description typed by hand stands alone. */
    readonly ownDescription: import("@angular/core").Signal<string>;
    readonly spectrumPage: import("@angular/core").Signal<string>;
    readonly work: import("@angular/core").Signal<WorkOrderActivity[]>;
    readonly activity: import("@angular/core").Signal<WorkOrderActivity[]>;
    private readonly http;
    private readonly api;
    private readonly orders;
    private readonly dialog;
    private readonly store;
    private readonly translate;
    private readonly destroyRef;
    private readonly due$;
    constructor();
    /** Start goes at once; the others take a note first. */
    move(status: WorkOrderStatus): void;
    send(status: WorkOrderStatus): void;
    recordWork(complete: boolean): void;
    assign(person: PickedPerson): void;
    setTeam(team: string): void;
    setPriority(priority: WorkOrderPriority): void;
    setDue(due: number | null): void;
    watch(person: PickedPerson): void;
    unwatch(w: Watcher): void;
    showSpectrum(): void;
    sendComment(): void;
    repairNames(a: WorkOrderActivity): string;
    activityText(a: WorkOrderActivity): string;
    private setWatchers;
    private run;
    private say;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderDetailsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderDetailsComponent, "st-wo-details", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "order": { "alias": "order"; "required": true; "isSignal": true; }; "chartState": { "alias": "chartState"; "required": false; "isSignal": true; }; "inWindow": { "alias": "inWindow"; "required": false; "isSignal": true; }; }, { "changed": "changed"; "closed": "closed"; "follow": "follow"; }, never, never, false, never>;
}
export {};
