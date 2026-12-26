import { OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { AbnormalResult, InspectionStore, InspectionTexts, RoundRow } from './inspection.models';
import * as i0 from "@angular/core";
export type InspectionOverviewPart = 'figures' | 'rounds' | 'abnormal' | 'routes';
/** The inspection routes of a plant, one part per card: the four figures, the
 *  rounds to do and done, the abnormal results, and the routes. */
export declare class InspectionOverviewWidgetComponent implements OnInit, OnDestroy {
    ctx: WidgetContext;
    part: InspectionOverviewPart;
    store: InspectionStore;
    readonly widgetComponent: WidgetComponent;
    readonly texts: InspectionTexts;
    readonly all: import("@angular/core").WritableSignal<boolean>;
    /** The result a work order is being created for. */
    readonly creating: import("@angular/core").WritableSignal<string>;
    readonly summary: import("@angular/core").Signal<import("./inspection.models").InspectionSummary>;
    readonly figures: import("@angular/core").Signal<{
        label: string;
        value: number;
        of: number | null;
        css: string;
        note: string;
    }[]>;
    /** What is to do first, then what is done. */
    readonly rounds: import("@angular/core").Signal<RoundRow[]>;
    /** All that is open, and what was due today. */
    readonly current: import("@angular/core").Signal<RoundRow[]>;
    readonly shownRounds: import("@angular/core").Signal<RoundRow[]>;
    readonly results: import("@angular/core").Signal<AbnormalResult[]>;
    readonly shownResults: import("@angular/core").Signal<AbnormalResult[]>;
    readonly routes: import("@angular/core").Signal<import("./inspection.models").InspectionRoute[]>;
    private readonly dialog;
    private readonly appStore;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    /** Who does it: the person, else the team. */
    who(r: {
        assigneeName?: string | null;
        team?: string | null;
    }): string;
    /** There is something left to do for this user. */
    todo(r: RoundRow): boolean;
    open(r: RoundRow): void;
    openRoute(id: string | null, name: string): void;
    openReport(r: AbnormalResult): void;
    openOrder(r: AbnormalResult): void;
    createOrder(r: AbnormalResult): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionOverviewWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionOverviewWidgetComponent, "st-inspection-overview-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
