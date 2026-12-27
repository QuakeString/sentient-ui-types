import { RemovedBearing } from './removed-bearing';
import { HttpClient } from '@angular/common/http';
import { WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { EntityId } from '@shared/models/id/entity-id';
import { WorkOrder, WorkOrderPriority, WorkOrderStatus } from './condition-monitoring.models';
/** The machine's condition at one time: health score, vibration level (mm/s) and its zone. */
export interface MachineReading {
    ts: number;
    score?: number | null;
    overall?: number | null;
    zone?: string | null;
}
export type RepairResult = 'WAITING' | 'CONFIRMED' | 'NOT_CONFIRMED' | 'NO_CHANGE' | 'NO_DATA';
/** The measurements when the order was raised, and those after the repair. */
export interface RepairCheck {
    before?: MachineReading;
    after?: MachineReading & {
        samples?: number;
    };
    /** Absent while the order is open, or when no check was asked for. */
    result?: RepairResult;
    /** The finding was still there at the check. */
    findingActive?: boolean | null;
}
/** Someone told about an order besides its assignee and the one who raised it. */
export interface Watcher {
    userId?: string;
    userName?: string;
    email?: string;
}
export declare const CAUSE_TYPES: string[];
export interface RootCauseInput {
    version: number;
    problem: string;
    whys: string[];
    causeType?: string | null;
    rootCause: string;
    preventiveAction: string;
    /** What the bearing that was taken out looked like. */
    removedBearing?: RemovedBearing;
    completed: boolean;
}
export interface RootCause extends RootCauseInput {
    completedByName?: string;
    completedTime?: number;
    updatedByName?: string;
    updatedTime?: number;
}
export interface WorkOrderFile {
    id: string;
    name: string;
    contentType: string;
    size: number;
    hasPreview: boolean;
    createdBy?: string;
    createdByName?: string;
    createdTime: number;
}
/** Someone an order can be given to. */
export interface WorkOrderUser {
    id: string;
    name: string;
    email: string;
}
export interface Repair {
    id: string;
    name: string;
    /** Fault ids it is suggested for; `bearing.*` stands for all that start so. */
    faults: string[];
    hidden: boolean;
    standard: boolean;
}
export declare const NOTIFY_EVENTS: readonly ["assigned", "status", "comment", "overdue", "notConfirmed"];
export declare const NOTIFY_CHANNELS: readonly ["bell", "email", "push"];
export type NotifySettings = {
    [key in typeof NOTIFY_EVENTS[number] | typeof NOTIFY_CHANNELS[number]]: boolean;
};
export interface WorkOrderSettings {
    repairs: Repair[];
    notify: NotifySettings;
}
/** Work done on a machine, as it is recorded. */
export interface WorkDone {
    repairs: string[];
    text: string;
    outcome?: string;
    parts?: string;
    downtimeMinutes?: number;
}
export interface ReportOrder {
    id: string;
    code: string;
    title: string;
    entityType: string;
    entityId: string;
    machine: string;
    area?: string;
    priority: WorkOrderPriority;
    status: WorkOrderStatus;
    overdue: boolean;
    team?: string;
    assignee?: string;
    raised: number;
    due?: number;
    closed?: number;
    repairs: string[];
    outcome?: string;
    /** "Outer ring: Current leakage erosion (fluting)". */
    removedBearing?: string | null;
    downtimeMinutes?: number;
    repairCheck?: RepairCheck;
}
export interface WorkOrderReport {
    name: string;
    summary: {
        raised: number;
        closed: number;
        open: number;
        overdue: number;
        averageDaysToClose: number | null;
        downtimeMinutes: number;
        confirmed: number;
        checked: number;
    };
    months: {
        month: string;
        raised: number;
        closed: number;
    }[];
    machines: {
        entityId: string;
        machine: string;
        orders: number;
        downtimeMinutes: number;
    }[];
    orders: ReportOrder[];
    /** More orders than one report holds. */
    truncated: boolean;
}
/** Faults a repair can be suggested for, with their text key. */
export declare const REPAIR_FAULTS: {
    id: string;
    text: string;
}[];
/** The repairs that fit a finding's fault. */
export declare const suggestedRepairs: (repairs: Repair[], fault?: string | null) => Repair[];
export declare const isClosed: (s: WorkOrderStatus) => boolean;
/** Work already past its due time. */
export declare const isOverdue: (o: {
    dueTime?: number;
    status: WorkOrderStatus;
}) => boolean;
/** Class that colours a status. */
export declare const statusClass: (s: WorkOrderStatus) => string;
/** Text key and colour class of a repair check, null when there is nothing to say. */
export declare const repairResult: (check?: RepairCheck | null) => {
    text: string;
    css: string;
} | null;
/** The parts of a work order beyond its status: people, files, root cause, report and settings. */
export declare class WorkOrderApi {
    private http;
    constructor(http: HttpClient);
    get(id: string): Observable<WorkOrder>;
    /** The machine's orders, open and closed. */
    ofMachine(entityType: string, entityId: string): Observable<{
        data: WorkOrder[];
    }>;
    update(id: string, change: {
        priority?: WorkOrderPriority;
        dueTime?: number;
    }): Observable<WorkOrder>;
    complete(id: string, work: WorkDone & {
        checkRepair: boolean;
    }): Observable<WorkOrder>;
    recordWork(id: string, work: WorkDone): Observable<WorkOrder>;
    /** People an order of this machine (or of the machines under it) can be given to. */
    users(entity: {
        entityType: string;
        id: string;
    }, text: string): Observable<WorkOrderUser[]>;
    setWatchers(id: string, watchers: Watcher[]): Observable<WorkOrder>;
    saveRootCause(id: string, value: RootCauseInput): Observable<WorkOrder>;
    files(id: string): Observable<WorkOrderFile[]>;
    addFile(id: string, file: File): Observable<WorkOrderFile[]>;
    file(id: string, fileId: string, preview?: boolean): Observable<Blob>;
    deleteFile(id: string, fileId: string): Observable<WorkOrderFile[]>;
    settings(): Observable<WorkOrderSettings>;
    saveSettings(settings: WorkOrderSettings): Observable<WorkOrderSettings>;
    report(entity: {
        entityType: string;
        id: string;
    } | null, startTs: number, endTs: number): Observable<WorkOrderReport>;
    reportFile(entity: {
        entityType: string;
        id: string;
    } | null, startTs: number, endTs: number, format: 'pdf' | 'xlsx'): Observable<Blob>;
    private reportUrl;
}
export declare const FILE_TYPES = "image/*,.pdf,.doc,.docx,.xls,.xlsx";
/** The file as it is sent: a large photo made smaller. Rejects with a text key. */
export declare const fileToSend: (file: File) => Promise<File>;
/** Period of the report, days. */
export declare const REPORT_PERIODS: number[];
/** What the cards of one report page share: the period, the area and the
 *  report itself, loaded once for all of them. */
export declare class ReportStore {
    private root;
    private key;
    private static readonly stores;
    readonly days: WritableSignal<number>;
    /** The area shown; null = all of them. */
    readonly area: WritableSignal<{
        entityType: string;
        id: string;
        name: string;
    }>;
    readonly report: WritableSignal<WorkOrderReport | null>;
    readonly loading: WritableSignal<boolean>;
    /** What went wrong with the last load ('' when the server did not say); null when it is fine. */
    readonly error: WritableSignal<string>;
    startTs: number;
    endTs: number;
    private users;
    private readonly api;
    private readonly load$;
    private readonly subs;
    private constructor();
    /** The store of the page about `root`; give it back with `release`. */
    static of(http: HttpClient, root: EntityId | null): ReportStore;
    release(): void;
    get entity(): {
        entityType: string;
        id: string;
    } | null;
    show(days: number, area: {
        entityType: string;
        id: string;
        name: string;
    } | null): void;
    file(format: 'pdf' | 'xlsx'): Observable<Blob>;
}
