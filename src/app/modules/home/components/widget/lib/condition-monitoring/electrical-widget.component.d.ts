import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { EntityId } from '@shared/models/id/entity-id';
import { ElectricalHistory, ElectricalStatus } from './condition-monitoring.models';
import { ElectricalQuantity } from './electrical-charts.component';
import { ElectricalTexts } from './electrical.models';
import * as i0 from "@angular/core";
/** A line of the phases table. */
interface PhaseRow {
    label: string;
    values: {
        text: string;
        css: string;
    }[];
    average: string;
    unbalance: string;
    css: string;
}
/** Electrical: load, current, voltage and power of a machine's motor, what
 *  stands out, the trend of the readings, and whether the vibration is higher
 *  than usual at this load. A page of its own, or a tab of the Vibration charts
 *  card on a dashboard without that page. */
export declare class ElectricalWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    ctx: WidgetContext;
    /** Shown inside another card (the Vibration charts tabs): no title row of its own. */
    embedded: boolean;
    readonly periods: number[];
    readonly quantities: ElectricalQuantity[];
    readonly status: import("@angular/core").WritableSignal<ElectricalStatus>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly message: import("@angular/core").WritableSignal<string>;
    readonly days: import("@angular/core").WritableSignal<number>;
    readonly picked: import("@angular/core").WritableSignal<ElectricalQuantity>;
    readonly history: import("@angular/core").WritableSignal<ElectricalHistory>;
    readonly historyFailed: import("@angular/core").WritableSignal<boolean>;
    readonly dark: import("@angular/core").WritableSignal<boolean>;
    readonly checkColor: (s: import("./condition-monitoring.models").ElectricalCheckState) => string;
    readonly headline: import("@angular/core").Signal<{
        text: string;
        color: string;
    }>;
    readonly figures: import("@angular/core").Signal<import("./electrical.models").ElectricalFigure[]>;
    readonly notJudged: import("@angular/core").Signal<string>;
    readonly findings: import("@angular/core").Signal<import("./condition-monitoring.models").Finding[]>;
    readonly shown: import("@angular/core").Signal<ElectricalHistory>;
    /** Quantities with something to show; without a history the readings of the setup. */
    readonly offered: import("@angular/core").Signal<ElectricalQuantity[]>;
    readonly quantity: import("@angular/core").Signal<ElectricalQuantity>;
    readonly lines: import("@angular/core").Signal<{
        name: string;
        color: string;
        data: (number | null)[];
    }[]>;
    readonly phases: import("@angular/core").Signal<PhaseRow[]>;
    readonly checks: import("@angular/core").Signal<{
        label: string;
        note: string;
        text: string;
        color: string;
        id: string;
        state: import("./condition-monitoring.models").ElectricalCheckState;
        why?: string;
    }[]>;
    /** Vibration at the same load: null without vibration sensors on the motor. */
    readonly vibrationCheck: import("@angular/core").Signal<{
        id: string;
        state: import("./condition-monitoring.models").ElectricalCheckState;
        why?: string;
    }>;
    entity: EntityId | null;
    texts: ElectricalTexts;
    private live;
    private meter;
    private historyTs;
    private darkObserver;
    private readonly history$;
    private readonly arrived$;
    private readonly destroy$;
    private readonly locale;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    get titled(): boolean;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    setDays(days: number): void;
    private listen;
    private makePhases;
    readonly phaseColors: import("@angular/core").Signal<string[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ElectricalWidgetComponent, "st-electrical-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; "embedded": { "alias": "embedded"; "required": false; }; }, {}, never, never, false, never>;
}
/** A small Electrical part for the machine's summary: the figures that matter
 *  most, what stands out, and the way to the Electrical page. */
export declare class ElectricalSummaryComponent implements OnInit {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly status: import("@angular/core").InputSignal<ElectricalStatus>;
    /** Dashboard page with the Vibration charts card, for a dashboard without the page Electrical. */
    readonly chartState: import("@angular/core").InputSignal<string>;
    private ownPage;
    entity: EntityId | null;
    page: string | null;
    private readonly locale;
    private readonly texts;
    readonly figures: import("@angular/core").Signal<import("./electrical.models").ElectricalFigure[]>;
    readonly notJudged: import("@angular/core").Signal<string>;
    readonly headline: import("@angular/core").Signal<string>;
    ngOnInit(): void;
    open(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ElectricalSummaryComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ElectricalSummaryComponent, "st-electrical-summary", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "status": { "alias": "status"; "required": true; "isSignal": true; }; "chartState": { "alias": "chartState"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
