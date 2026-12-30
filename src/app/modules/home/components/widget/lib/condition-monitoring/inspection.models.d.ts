import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { WidgetContext } from '@home/models/widget-component.models';
import { WorkOrderStatus } from './condition-monitoring.models';
export type EntityRef = {
    entityType: string;
    id: string;
};
export type Repeat = 'DAY' | 'SHIFT' | 'WEEK' | 'MONTH';
export declare const REPEATS: Repeat[];
export interface Schedule {
    repeat: Repeat;
    /** WEEK: 1 (Monday) to 7; MONTH: 1 to 31. */
    days: number[];
    /** "HH:MM"; one, for SHIFT one per shift. */
    times: string[];
    timeZone: string;
}
export type CheckType = 'READING' | 'CHOICE' | 'PHOTO';
export declare const CHECK_TYPES: CheckType[];
export interface SensorRef {
    entityType: string;
    entityId: string;
    key: string;
}
export interface InspectionCheck {
    /** Empty for a new one: the server gives it an id. */
    id: string;
    name: string;
    type: CheckType;
    unit?: string | null;
    min?: number | null;
    max?: number | null;
    /** The two answers of a choice. */
    normal?: string | null;
    abnormal?: string | null;
    sensor?: SensorRef | null;
}
export interface RouteStop {
    machineType: string;
    machineId: string;
    name: string;
    checks: InspectionCheck[];
}
export interface InspectionRoute {
    id: string;
    name: string;
    areaType: string;
    areaId: string;
    areaName: string;
    schedule: Schedule;
    windowMinutes: number;
    assigneeId?: string | null;
    assigneeName?: string | null;
    team?: string | null;
    /** Only for people who can change routes. */
    notifyPeople?: {
        id: string;
        name: string;
    }[];
    enabled: boolean;
    version: number;
    machineCount: number;
    checkCount: number;
    nextDue?: number | null;
    roundsInProgress: number;
    /** Only when the route is read by itself. */
    stops?: RouteStop[];
    canEdit?: boolean;
}
/** A check of one machine with its last results, newest first. */
export interface MachineCheck extends InspectionCheck {
    results: {
        text: string;
        value?: number | null;
        ts: number;
        abnormal: boolean;
        roundId: string;
    }[];
    /** Key of the readings in the machine's telemetry; only for a READING. */
    telemetryKey?: string;
}
/** What inspection rounds do on one machine. */
export interface MachineInspection {
    routes: (InspectionRoute & {
        checks: MachineCheck[];
    })[];
}
export interface RouteInput {
    version: number;
    name: string;
    areaType: string;
    areaId: string;
    schedule: Schedule;
    windowMinutes: number;
    assigneeId: string | null;
    team: string | null;
    notify: string[];
    stops: {
        machineType: string;
        machineId: string;
        checks: InspectionCheck[];
    }[];
    enabled: boolean;
}
export type RoundStatus = 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'MISSED';
/** A round as lists show it. */
export interface RoundRow {
    id: string;
    routeId?: string | null;
    routeName: string;
    areaType: string;
    areaId: string;
    areaName: string;
    timeZone: string;
    dueTime: number;
    windowEnd: number;
    status: RoundStatus;
    overdue: boolean;
    onTime: boolean;
    assigneeName?: string | null;
    team?: string | null;
    startedTime?: number | null;
    completedTime?: number | null;
    checkedBy: string[];
    version: number;
    /** It has machines this user does not see. */
    partial: boolean;
    canSave: boolean;
    machinesDone: number;
    machinesTotal: number;
    checksDone: number;
    checksTotal: number;
    abnormal: number;
}
export interface InspectionOrder {
    id: string;
    number: number;
    status: WorkOrderStatus;
}
export interface CheckResult {
    value?: number;
    choice?: 'NORMAL' | 'ABNORMAL';
    source?: 'MANUAL' | 'SENSOR';
    sensorTs?: number;
    abnormal: boolean;
    comment?: string;
    text: string;
    title: string;
    workOrder?: InspectionOrder | null;
}
export interface MachineResult {
    version: number;
    saveId: string;
    checkedByName?: string;
    checkedTime: number;
    skipped?: boolean;
    reason?: string;
    checks?: {
        [checkId: string]: CheckResult;
    };
}
export interface InspectionPhoto {
    id: string;
    machineId: string;
    checkId: string;
    name: string;
    createdBy?: string;
}
export interface RoundCheck extends InspectionCheck {
    previous?: {
        text: string;
        ts: number;
        abnormal: boolean;
    } | null;
    sensorValue?: {
        value: number;
        ts: number;
        online: boolean;
        usable: boolean;
    } | null;
}
export interface RoundMachine {
    machineType: string;
    machineId: string;
    name: string;
    checks: RoundCheck[];
    result: MachineResult | null;
    photos: InspectionPhoto[];
}
export interface Round extends RoundRow {
    machines: RoundMachine[];
    /** What a save could not do besides. */
    warnings?: string[];
}
export interface AbnormalResult {
    roundId: string;
    machineType: string;
    machineId: string;
    machineName: string;
    checkId: string;
    title: string;
    limit?: string | null;
    comment?: string | null;
    photos: number;
    checkedTime: number;
    workOrder?: InspectionOrder | null;
}
export interface InspectionSummary {
    overdue: {
        count: number;
        rounds: {
            id: string;
            routeName: string;
        }[];
    };
    open: {
        count: number;
        due: number;
        inProgress: number;
    };
    completedOnTime: {
        count: number;
        of: number;
        late: number;
        missed: number;
        overdue: number;
    };
    abnormal: {
        count: number;
        withoutWorkOrder: number;
        results: AbnormalResult[];
    };
}
/** What is entered for one machine, as it is sent. */
export interface MachineSave {
    version: number;
    saveId: string;
    skipped?: boolean;
    reason?: string;
    checks?: {
        [checkId: string]: {
            value?: number;
            choice?: string;
            comment?: string;
            createWorkOrder?: boolean;
        };
    };
}
/** Inspection routes and rounds (`/api/inspection`). */
export declare class InspectionApi {
    private http;
    constructor(http: HttpClient);
    routes(area: EntityRef | null): Observable<{
        routes: InspectionRoute[];
        canEdit: boolean;
    }>;
    route(id: string): Observable<InspectionRoute>;
    saveRoute(id: string | null, route: RouteInput): Observable<InspectionRoute>;
    deleteRoute(id: string): Observable<void>;
    rounds(area: EntityRef | null): Observable<{
        rounds: RoundRow[];
    }>;
    round(id: string): Observable<Round>;
    start(id: string): Observable<Round>;
    save(id: string, machineId: string, save: MachineSave): Observable<Round>;
    createOrder(roundId: string, machineId: string, checkId: string): Observable<Round>;
    /** The same photo sent again (same id) is stored once. */
    addPhoto(roundId: string, machineId: string, checkId: string, photoId: string, file: File): Observable<InspectionPhoto>;
    photo(roundId: string, photoId: string, preview?: boolean): Observable<Blob>;
    deletePhoto(roundId: string, photoId: string): Observable<void>;
    reportPdf(roundId: string): Observable<Blob>;
    /** The routes a machine is on, with the last two results of each check. */
    machine(machine: EntityRef): Observable<MachineInspection>;
    summary(area: EntityRef | null): Observable<InspectionSummary>;
    /** The dashboard with the inspection pages of a plant; null when there is
     *  none this user can open. `canCreate`: this user may add it. */
    dashboard(area: EntityRef): Observable<{
        id: string | null;
        canCreate: boolean;
    }>;
    createDashboard(area: EntityRef): Observable<{
        id: string;
    }>;
    /** The dashboard of the round's own plant. */
    roundDashboard(roundId: string): Observable<{
        id: string;
        routeName: string;
        canSave: boolean;
    }>;
}
/** Tells when a route or round of a plant, area or machine changed. */
export declare class InspectionLive {
    private ctx;
    private subscriber;
    private readonly changed$;
    private readonly sub;
    constructor(ctx: WidgetContext, changed: () => void);
    watch(...entities: EntityRef[]): void;
    stop(): void;
}
/** What the cards of one page about a plant share, loaded once for all of them. */
export declare class InspectionStore {
    private area;
    private key;
    private static readonly stores;
    readonly summary: import("@angular/core").WritableSignal<InspectionSummary>;
    readonly rounds: import("@angular/core").WritableSignal<RoundRow[]>;
    readonly routes: import("@angular/core").WritableSignal<InspectionRoute[]>;
    readonly canEdit: import("@angular/core").WritableSignal<boolean>;
    /** What went wrong with the last load ('' when the server did not say); null when it is fine. */
    readonly error: import("@angular/core").WritableSignal<string>;
    private users;
    private readonly live;
    private readonly load$;
    private readonly subs;
    private constructor();
    static of(ctx: WidgetContext, area: EntityRef | null): InspectionStore;
    load(): void;
    release(): void;
}
/** "78", "0.6": a number without needless digits, in the user's own form. */
export declare const numberText: (v: number) => string;
/** Reads a number typed with a decimal point or comma; undefined when it is empty, NaN when it is not a number. */
export declare const typedNumber: (s: string | null | undefined) => number | undefined;
export declare const outside: (c: InspectionCheck, v: number) => boolean;
export declare class InspectionTexts {
    private translate;
    private readonly date;
    constructor(translate: TranslateService);
    t(key: string, params?: object): string;
    /** "Limit 1 to 3 bar", "Limit 70 °C", "Minimum 1 bar"; empty without a limit. */
    limit(c: InspectionCheck): string;
    /** A result as read: "78 °C", "Leak". */
    result(c: InspectionCheck, r: CheckResult | undefined): string;
    /** "today, 10:00", "tomorrow, 08:00", "Mon 21 Dec, 09:00"; with `alone` not inside a sentence. */
    when(ts: number, alone?: boolean): string;
    /** "Every day, 08:00", "Every Friday, 14:00". */
    schedule(s: Schedule): string;
    status(r: RoundRow): {
        text: string;
        css: string;
    };
    /** The server's words, else a general sentence. */
    error(e: any): string;
}
export type InspectionPage = 'route' | 'round' | 'report';
/** Opens a page of the inspection dashboard. A dashboard without it goes to
 *  the one that has it. */
export declare const openInspection: (ctx: WidgetContext, page: InspectionPage, of: {
    id: string | null;
    name: string;
}, area?: EntityRef | null) => void;
/** Shows another page in the place of this one, so that Back leads to the overview. */
export declare const replaceInspection: (ctx: WidgetContext, page: InspectionPage | null, of?: {
    id: string;
    name: string;
}) => void;
/** The route or round the page is about. */
export declare const inspectionId: (ctx: WidgetContext) => string | null;
