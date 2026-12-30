import { OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { RecipeService } from '@core/http/recipe.service';
import { RecipeDeviceResult, RecipeElement, RecipeElementKind, RecipeLiveReading, RecipePreparedSend, SendHistoryRow } from '@shared/models/recipe.models';
import { RecipeCheckResult } from '@shared/models/recipe-view';
import { ActionPasswordService } from '@core/http/action-password.service';
import * as i0 from "@angular/core";
export interface RecipeSendDialogData {
    recipeDataId: string;
    recipeDataName: string;
    recipeId: string;
    /** The record's saved values (inputs). */
    values: Record<string, unknown>;
    /** A send the server already held back (opened from a widget), shown first. */
    heldBack?: {
        message: string;
        prepared: RecipePreparedSend;
    };
}
/** What the dialog returns: whether something was sent. */
export interface RecipeSendDialogResult {
    sent: boolean;
}
/**
 * Send a recipe data record: shows the live readings (time, age, state,
 * override), every value with its limits, and what each device will get;
 * sends once nothing blocks (asking for confirmation of old readings where
 * the recipe says so); then shows the result per device with Retry for a
 * device that failed. The last sends are listed below with the same Retry.
 */
export declare class RecipeSendDialogComponent extends DialogComponent<RecipeSendDialogComponent, RecipeSendDialogResult> implements OnInit {
    protected store: Store<AppState>;
    protected router: Router;
    data: RecipeSendDialogData;
    dialogRef: MatDialogRef<RecipeSendDialogComponent, RecipeSendDialogResult>;
    private recipeService;
    private actionPasswordService;
    readonly KIND: typeof RecipeElementKind;
    readonly elements: import("@angular/core").WritableSignal<RecipeElement[]>;
    readonly prepared: import("@angular/core").WritableSignal<RecipePreparedSend>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly sending: import("@angular/core").WritableSignal<boolean>;
    /** Operator overrides of live values, by key. */
    readonly overrides: import("@angular/core").WritableSignal<Record<string, string | number>>;
    /** An override was typed and the values shown are not worked out with it yet: no sending. */
    readonly outdated: import("@angular/core").WritableSignal<boolean>;
    readonly confirmed: import("@angular/core").WritableSignal<boolean>;
    /** Per-device outcome of the last send from this dialog. */
    readonly results: import("@angular/core").WritableSignal<RecipeDeviceResult[]>;
    readonly lastAuditId: import("@angular/core").WritableSignal<string>;
    readonly history: import("@angular/core").WritableSignal<SendHistoryRow[]>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly problemKeys: import("@angular/core").Signal<Set<string>>;
    /** Warning check ids acknowledged ("I've seen this"). */
    readonly acknowledged: import("@angular/core").WritableSignal<Set<string>>;
    /** Checkpoints confirmed by the operator (mode confirm). */
    readonly checkpointConfirmed: import("@angular/core").WritableSignal<Set<string>>;
    /** Checkpoint id → approval note (mode password), and what approved it. */
    readonly approvals: import("@angular/core").WritableSignal<Record<string, {
        note: string;
        by: string;
    }>>;
    /** Password typed per checkpoint, and the last approval error. */
    readonly approvalPassword: import("@angular/core").WritableSignal<Record<string, string>>;
    readonly approvalError: import("@angular/core").WritableSignal<Record<string, string>>;
    readonly approving: import("@angular/core").WritableSignal<string>;
    /** The checks that matter for sending (results that can't tell yet left out). */
    readonly sendChecks: import("@angular/core").Signal<RecipeCheckResult[]>;
    readonly checksBlocking: import("@angular/core").Signal<RecipeCheckResult[]>;
    readonly warningsOpen: import("@angular/core").Signal<RecipeCheckResult[]>;
    readonly checkpointsOpen: import("@angular/core").Signal<RecipeCheckResult[]>;
    /** What still stands in the way, for the footer. */
    readonly waitingFor: import("@angular/core").Signal<"" | "recipe.send-waiting-block" | "recipe.send-waiting-ack" | "recipe.send-waiting-approval" | "recipe.send-waiting-confirm">;
    readonly canSend: import("@angular/core").Signal<boolean>;
    readonly label: (el: RecipeElement | null | undefined) => string;
    /** The name people see for a live reading: the element's label. */
    liveLabel(key: string): string;
    /** Values listed in the dialog: everything but the operator's inputs (those are the record's). */
    readonly workedOut: import("@angular/core").Signal<RecipeElement[]>;
    private refresh$;
    private destroyRef;
    constructor(store: Store<AppState>, router: Router, data: RecipeSendDialogData, dialogRef: MatDialogRef<RecipeSendDialogComponent, RecipeSendDialogResult>, recipeService: RecipeService, actionPasswordService: ActionPasswordService);
    ngOnInit(): void;
    checkpointPassed(r: RecipeCheckResult): boolean;
    acknowledge(id: string, on: boolean): void;
    confirmCheckpoint(id: string, on: boolean): void;
    setApprovalPassword(id: string, value: string): void;
    /** The password's name, for `${Name}` references. */
    passwordName(r: RecipeCheckResult): string;
    /** Checks the approver's password; the note it gives goes with the send (and into the audit log). */
    approve(r: RecipeCheckResult): void;
    live(key: string): RecipeLiveReading | undefined;
    value(key: string): unknown;
    problem(key: string): string | undefined;
    /** "12 min ago" style age of a reading. */
    age(ms: number | undefined): string;
    setOverride(key: string, raw: string): void;
    send(deviceIds?: string[], retryOf?: string): void;
    retry(deviceId: string, auditId: string | null): void;
    close(): void;
    private loadHistory;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecipeSendDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecipeSendDialogComponent, "st-recipe-send-dialog", never, {}, {}, never, never, false, never>;
}
