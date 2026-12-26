import { OnDestroy, OnInit } from '@angular/core';
import { EntityId } from '@shared/models/id/entity-id';
import { WidgetContext } from '@home/models/widget-component.models';
import { ReportOrder, ReportStore, WorkOrderReport } from './work-order.models';
import * as i0 from "@angular/core";
export type WorkOrderReportPart = 'summary' | 'months' | 'machines' | 'results';
/** The work order report of a plant, one part per card: key figures with the
 *  period, area and downloads; raised and closed by month; the machines with
 *  most work; and every order with its repair result. */
export declare class WorkOrderReportComponent implements OnInit, OnDestroy {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly part: import("@angular/core").InputSignal<WorkOrderReportPart>;
    /** The plant (or area, or machine); null = every machine. */
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    /** An order was picked. */
    readonly picked: import("@angular/core").OutputEmitterRef<ReportOrder>;
    readonly periods: number[];
    readonly few = 20;
    readonly areas: import("@angular/core").WritableSignal<{
        entityType: string;
        id: string;
        name: string;
    }[]>;
    readonly search: import("@angular/core").WritableSignal<string>;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    readonly downloading: import("@angular/core").WritableSignal<boolean>;
    store: ReportStore;
    readonly report: import("@angular/core").Signal<WorkOrderReport>;
    readonly figures: import("@angular/core").Signal<{
        label: string;
        value: string | number;
        bad: boolean;
    }[]>;
    readonly months: import("@angular/core").Signal<{
        date: Date;
        raisedPct: number;
        closedPct: number;
        month: string;
        raised: number;
        closed: number;
    }[]>;
    readonly machines: import("@angular/core").Signal<{
        pct: number;
        hours: string;
        entityId: string;
        machine: string;
        orders: number;
        downtimeMinutes: number;
    }[]>;
    readonly orders: import("@angular/core").Signal<ReportOrder[]>;
    readonly shown: import("@angular/core").Signal<ReportOrder[]>;
    private readonly http;
    private readonly translate;
    private readonly appStore;
    private live;
    private readonly subs;
    ngOnInit(): void;
    ngOnDestroy(): void;
    setDays(days: number): void;
    setArea(id: string): void;
    download(format: 'pdf' | 'xlsx'): void;
    /** The year only where it is not this one. */
    day(ts: number): string;
    hours(minutes?: number | null): string;
    result(o: ReportOrder): {
        text: string;
        css: string;
    } | null;
    open(o: ReportOrder): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<WorkOrderReportComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<WorkOrderReportComponent, "st-wo-report", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "part": { "alias": "part"; "required": true; "isSignal": true; }; "entity": { "alias": "entity"; "required": false; "isSignal": true; }; }, { "picked": "picked"; }, never, never, false, never>;
}
