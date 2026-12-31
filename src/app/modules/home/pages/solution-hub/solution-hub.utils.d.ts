import { TranslateService } from '@ngx-translate/core';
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
