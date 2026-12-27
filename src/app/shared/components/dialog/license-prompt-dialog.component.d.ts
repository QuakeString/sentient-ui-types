import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LicenseRequestKind } from '@shared/components/dialog/license-request-dialog.component';
import { Router } from '@angular/router';
import * as i0 from "@angular/core";
/** Whether the prompt after a system administrator's sign-in was shown in this browser session. */
export declare const licensePromptSeen: () => boolean;
export declare const markLicensePromptSeen: () => void;
export interface LicensePromptDialogData {
    /** Title shown at the top. Defaults to a license-required message. */
    title?: string;
    /** Body paragraph below the title. Defaults to a generic prompt. */
    message?: string;
}
export declare class LicensePromptDialogComponent {
    private dialogRef;
    data: LicensePromptDialogData;
    private router;
    private dialog;
    title: string;
    message: string;
    constructor(dialogRef: MatDialogRef<LicensePromptDialogComponent>, data: LicensePromptDialogData, router: Router, dialog: MatDialog);
    close(): void;
    /** Swap this prompt for the request dialog. */
    openRequest(kind: LicenseRequestKind): void;
    goToActivate(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<LicensePromptDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LicensePromptDialogComponent, "tb-license-prompt-dialog", never, {}, {}, never, never, false, never>;
}
