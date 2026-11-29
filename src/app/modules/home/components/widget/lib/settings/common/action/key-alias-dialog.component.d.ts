import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import * as i0 from "@angular/core";
export interface KeyAliasDialogData {
    key: string;
    /** Which source the key belongs to, e.g. "2 · Attribute (Server)". */
    source: string;
    alias: string;
}
/** Names a key in a Get value's `data` (empty = the key's own name). Closes with the alias, or undefined. */
export declare class KeyAliasDialogComponent extends DialogComponent<KeyAliasDialogComponent, string> {
    protected store: Store<AppState>;
    protected router: Router;
    data: KeyAliasDialogData;
    dialogRef: MatDialogRef<KeyAliasDialogComponent, string>;
    readonly aliasControl: FormControl<string>;
    constructor(store: Store<AppState>, router: Router, data: KeyAliasDialogData, dialogRef: MatDialogRef<KeyAliasDialogComponent, string>);
    /** How the function reads the key with the alias typed so far. */
    get dataRef(): string;
    cancel(): void;
    save(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<KeyAliasDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<KeyAliasDialogComponent, "tb-key-alias-dialog", never, {}, {}, never, never, false, never>;
}
