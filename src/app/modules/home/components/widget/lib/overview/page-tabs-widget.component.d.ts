import { AfterViewInit, DoCheck, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import * as i0 from "@angular/core";
export interface PageTabsSettings {
    /** `needs`: shown only on a machine that has it. */
    pages: {
        title: string;
        state: string;
        needs?: '' | 'electrical';
    }[];
    /** Buttons, or tabs on a line. */
    look?: 'buttons' | 'line';
}
/** Tabs that switch between the pages of a dashboard. */
export declare class PageTabsWidgetComponent implements OnInit, DoCheck, AfterViewInit {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    private readonly all;
    /** Pages with a condition show once it is known to hold; the open one always. */
    readonly pages: import("@angular/core").Signal<{
        title: string;
        state: string;
        needs?: "" | "electrical";
    }[]>;
    /** What the machine of this page has; null while that is not known. */
    private readonly has;
    private readonly waited;
    readonly waiting: import("@angular/core").Signal<boolean>;
    private readonly machine;
    readonly current: import("@angular/core").WritableSignal<string>;
    readonly line: import("@angular/core").Signal<boolean>;
    private readonly host;
    private readonly widgetComponent;
    private readonly destroyRef;
    private readonly injector;
    private readonly ask$;
    ngOnInit(): void;
    ngDoCheck(): void;
    /** The same tabs may show another machine next. */
    private followMachine;
    /** Marks the tab of the page that is open, also when edit mode's page menu opened it. */
    private follow;
    ngAfterViewInit(): void;
    get fitting(): boolean;
    /** On a narrow page the row scrolls: bring the open page's tab into it. */
    private showCurrent;
    open(state: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PageTabsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PageTabsWidgetComponent, "st-page-tabs-widget", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
