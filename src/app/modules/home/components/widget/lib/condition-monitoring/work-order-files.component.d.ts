import { WorkOrderFile } from './work-order.models';
import * as i0 from "@angular/core";
/** Where files are dropped or picked. With `files` it keeps them until they are sent. */
export declare class WorkOrderFilePickerComponent {
    readonly accept = "image/*,.pdf,.doc,.docx,.xls,.xlsx";
    readonly files: import("@angular/core").ModelSignal<File[]>;
    readonly disabled: import("@angular/core").InputSignal<boolean>;
    readonly picked: import("@angular/core").OutputEmitterRef<File[]>;
    readonly over: import("@angular/core").WritableSignal<boolean>;
    pick(field: HTMLInputElement): void;
    drop(e: DragEvent): void;
    remove(f: File): void;
    private take;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderFilePickerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderFilePickerComponent, "st-wo-file-picker", never, { "files": { "alias": "files"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "files": "filesChange"; "picked": "picked"; }, never, never, false, never>;
}
/** Photos and files of a work order. */
export declare class WorkOrderFilesComponent {
    readonly orderId: import("@angular/core").InputSignal<string>;
    /** Changes with the order: the list may have changed too. */
    readonly version: import("@angular/core").InputSignal<number>;
    readonly count: import("@angular/core").OutputEmitterRef<number>;
    readonly files: import("@angular/core").WritableSignal<WorkOrderFile[]>;
    readonly previews: import("@angular/core").WritableSignal<{
        [id: string]: string;
    }>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    private readonly api;
    private readonly translate;
    private readonly dialogs;
    private readonly destroyRef;
    private readonly user;
    private shown;
    constructor();
    icon(f: WorkOrderFile): string;
    mayDelete(f: WorkOrderFile): boolean;
    add(list: File[]): Promise<void>;
    /** A photo or PDF in a tab of its own; anything else is saved. */
    open(f: WorkOrderFile): void;
    remove(f: WorkOrderFile): void;
    private show;
    private run;
    private fail;
    private dropPreviews;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderFilesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderFilesComponent, "st-wo-files", never, { "orderId": { "alias": "orderId"; "required": true; "isSignal": true; }; "version": { "alias": "version"; "required": false; "isSignal": true; }; }, { "count": "count"; }, never, never, false, never>;
}
