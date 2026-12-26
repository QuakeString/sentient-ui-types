import { WidgetContext } from '@home/models/widget-component.models';
import { InspectionPhoto, InspectionTexts, MachineSave, Round, RoundCheck, RoundMachine } from './inspection.models';
/** What is entered for one check. */
export interface CheckEntry {
    /** A reading as typed. */
    text?: string;
    choice?: 'NORMAL' | 'ABNORMAL';
    comment?: string;
    /** Raise a work order when it is abnormal; ticked unless the person unticks it. */
    order?: boolean;
}
/** A photo on its way to the server. */
export interface PhotoEntry {
    id: string;
    machineId: string;
    checkId: string;
    file: File;
    url: string;
    error: string;
}
/** A save that waits for the server. */
interface Waiting {
    machineId: string;
    save: MachineSave;
}
/** A round being done, shared by the cards of its page. Entries stay in this
 *  browser until the server has accepted them, so that a reload or a lost
 *  network loses nothing. */
export declare class RoundStore {
    private ctx;
    readonly id: string;
    private texts;
    private static readonly stores;
    readonly round: import("@angular/core").WritableSignal<Round>;
    /** The round could not be loaded. */
    readonly error: import("@angular/core").WritableSignal<string>;
    /** The machine shown. */
    readonly at: import("@angular/core").WritableSignal<string>;
    readonly entries: import("@angular/core").WritableSignal<{
        [machineId: string]: {
            [checkId: string]: CheckEntry;
        };
    }>;
    readonly waiting: import("@angular/core").WritableSignal<Waiting[]>;
    readonly photos: import("@angular/core").WritableSignal<PhotoEntry[]>;
    /** Previews of the photos on the server, by id. */
    readonly previews: import("@angular/core").WritableSignal<{
        [id: string]: string;
    }>;
    /** The server cannot be reached now. */
    readonly offline: import("@angular/core").WritableSignal<boolean>;
    /** What the server said to the last save, for the machine it was about. */
    readonly refused: import("@angular/core").WritableSignal<{
        machineId: string;
        text: string;
    }>;
    readonly warnings: import("@angular/core").WritableSignal<string[]>;
    readonly sending: import("@angular/core").WritableSignal<boolean>;
    /** Photos taken away here, until the server has forgotten them too. */
    private readonly removed;
    /** The photo on its way now. */
    private uploading;
    readonly machine: import("@angular/core").Signal<RoundMachine>;
    readonly index: import("@angular/core").Signal<number>;
    /** Machines with a result, saved or on its way. */
    readonly done: import("@angular/core").Signal<Set<string>>;
    /** The one shown is the last to do, in whatever order they were done. */
    readonly last: import("@angular/core").Signal<boolean>;
    readonly open: import("@angular/core").Signal<boolean>;
    private users;
    private readonly api;
    private readonly live;
    private retry;
    private stopped;
    private readonly key;
    private readonly online;
    private constructor();
    static of(ctx: WidgetContext, id: string, user: string, texts: InspectionTexts): RoundStore;
    release(): void;
    load(): void;
    go(machineId: string): void;
    entry(c: RoundCheck, m?: RoundMachine): CheckEntry;
    set(c: RoundCheck, change: CheckEntry): void;
    /** The value is taken from the sensor; nothing to type. */
    fromSensor(c: RoundCheck): boolean;
    number(c: RoundCheck): number | undefined;
    photosOf(c: RoundCheck, m?: RoundMachine): (InspectionPhoto | PhotoEntry)[];
    abnormal(c: RoundCheck): boolean;
    filled(c: RoundCheck): boolean;
    /** The machine shown has entries the server does not know. */
    readonly touched: import("@angular/core").Signal<boolean>;
    addPhoto(c: RoundCheck, file: File): void;
    removePhoto(p: InspectionPhoto | PhotoEntry): void;
    private deletePhoto;
    /** Hands the machine shown over; it is sent as soon as the server can be reached. */
    save(skip?: string): void;
    /** Sends photos first, then the results that wait, one after the other. */
    flush(): void;
    private sendPhoto;
    private onServer;
    private wait;
    private drop;
    private show;
    private savedChecks;
    private keep;
    private restore;
}
export {};
