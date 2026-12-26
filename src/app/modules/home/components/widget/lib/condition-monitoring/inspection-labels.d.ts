import { EntityRef } from './inspection.models';
/** Address in the QR code of a machine's label. It also opens the machine from
 *  the phone's own camera app. */
export declare const labelAddress: (e: EntityRef) => string;
/** The machine a label belongs to: the last id in what was read; null when there is none. */
export declare const labelMachine: (text: string) => string | null;
/** Opens the print window with a label for each machine: its QR code and name. */
export declare const printLabels: (machines: (EntityRef & {
    name: string;
})[], title: string) => Promise<void>;
