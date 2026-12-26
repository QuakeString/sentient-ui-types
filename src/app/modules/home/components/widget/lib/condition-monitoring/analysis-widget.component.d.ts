import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import * as i0 from "@angular/core";
export interface AnalysisWidgetSettings {
    kind: 'analysis';
}
type AnalysisTab = 'spectrum' | 'waveform' | 'waterfall' | 'sound' | 'pump' | 'electrical';
/** Analysis: the spectrum, time waveform, waterfall, sound clips and pump
 *  performance of a machine in one card with tabs, so the page shows one
 *  analysis at a time. Sound and Pump appear only when the machine has them,
 *  and Electrical when the dashboard has no page of its own for it. */
export declare class AnalysisWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    ctx: WidgetContext;
    tab: AnalysisTab;
    tabs: AnalysisTab[];
    /** The tab another card asked for, until the machine is known to have it. */
    private wanted;
    private readonly host;
    private destroy$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    private open;
    setTab(t: AnalysisTab, button?: HTMLElement): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AnalysisWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AnalysisWidgetComponent, "st-analysis-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
