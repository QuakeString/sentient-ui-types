/**
 * "Active" marks: per target device, the record last sent to it
 * successfully (from the send history, `GET /api/recipe/{id}/active`).
 * Nothing is read back from the device. A later send of the record that
 * failed on a device shows amber with the values that did not arrive.
 */
import { RecipeActiveDevice } from './recipe.models';
export interface RecipeActiveMark {
    deviceId: string;
    deviceName: string;
    /** ok: last sent successfully; failed: this record's latest send to the device failed. */
    state: 'ok' | 'failed';
    time: number;
    userName?: string | null;
    error?: string;
    failedValues?: string;
}
/** The marks of one record: devices it is active on, and devices its latest send failed on. */
export declare const recordActiveMarks: (devices: RecipeActiveDevice[] | null | undefined, recordId: string) => RecipeActiveMark[];
export declare const escapeHtml: (s: unknown) => string;
/** Chip HTML (for entity table cells, which render HTML): text and hover text already translated. */
export declare const activeChipHtml: (text: string, title: string, failed: boolean) => string;
