import { OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CheckResult, InspectionOrder, InspectionPhoto, InspectionTexts, Round, RoundCheck, RoundMachine } from './inspection.models';
import * as i0 from "@angular/core";
export type InspectionReportPart = 'summary' | 'results';
/** The round of a report page, loaded once for its two cards. */
declare class ReportRound {
    private ctx;
    readonly id: string;
    private texts;
    private static readonly all;
    readonly round: import("@angular/core").WritableSignal<Round>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly previews: import("@angular/core").WritableSignal<{
        [id: string]: string;
    }>;
    private users;
    private readonly live;
    private constructor();
    static of(ctx: WidgetContext, id: string, texts: InspectionTexts): ReportRound;
    release(): void;
    load(): void;
}
/** The report of an inspection round, one part per card: its facts, and the
 *  results of each machine. */
export declare class InspectionReportWidgetComponent implements OnInit, OnDestroy {
    ctx: WidgetContext;
    part: InspectionReportPart;
    source: ReportRound | null;
    readonly widgetComponent: WidgetComponent;
    readonly texts: InspectionTexts;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    readonly round: import("@angular/core").Signal<Round>;
    readonly facts: import("@angular/core").Signal<{
        label: string;
        value: string;
        bad?: boolean;
    }[]>;
    readonly state: import("@angular/core").Signal<{
        text: string;
        css: string;
        icon: string;
    }>;
    private readonly dialog;
    private readonly appStore;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    result(m: RoundMachine, c: RoundCheck): CheckResult | undefined;
    photos(m: RoundMachine, c: RoundCheck): InspectionPhoto[];
    details(m: RoundMachine, c: RoundCheck): string;
    back(): void;
    exportPdf(): void;
    openOrder(o: InspectionOrder): void;
    createOrder(m: RoundMachine, c: RoundCheck): void;
    showPhoto(p: InspectionPhoto): void;
    private failed;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionReportWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionReportWidgetComponent, "st-inspection-report-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
