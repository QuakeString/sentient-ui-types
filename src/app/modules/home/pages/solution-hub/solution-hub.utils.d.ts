import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { SolutionService } from '@core/http/solution.service';
import { DialogService } from '@core/services/dialog.service';
/** Asks, then deletes one of the tenant's own templates or items; emits once it is deleted. */
export declare function confirmDeleteTemplate(template: {
    id: string;
    name: string;
    displayName?: string;
}, solutionService: SolutionService, dialogService: DialogService, translate: TranslateService): Observable<void>;
/** "Devices 4 · Dashboards 1 · Calculated fields 8" — the main sections first, at most `max`. */
export declare function createsLine(creates: {
    [section: string]: number;
} | null | undefined, translate: TranslateService, max?: number): string;
/** Saves a downloaded file. */
export declare function saveBlob(blob: Blob, fileName: string): void;
/** The server's message from the HTTP error of a download, which comes as a file, too. */
export declare function downloadErrorText(e: any): Promise<string>;
/** The server's message from an HTTP error. */
export declare function errorText(e: any): string;
