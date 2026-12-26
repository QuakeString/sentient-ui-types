import { OnInit } from '@angular/core';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { AlarmData } from '@shared/models/query/query.models';
import { OverviewWidgetBase } from './overview-widget-base';
import * as i0 from "@angular/core";
export interface AlarmListSettings {
    /** Most alarms listed. */
    maxAlarms: number;
}
/** Active alarms as short lines: how serious, what, where and since when. */
export declare class AlarmListWidgetComponent extends OverviewWidgetBase<AlarmListSettings> implements OnInit {
    private readonly entityService;
    private readonly dialog;
    private readonly alarms;
    private readonly total;
    private readonly now;
    protected defaults(): AlarmListSettings;
    ngOnInit(): void;
    onDataUpdated(): void;
    readonly loaded: import("@angular/core").Signal<boolean>;
    readonly rows: import("@angular/core").Signal<{
        alarm: AlarmData;
        severity: AlarmSeverity;
        severityText: string;
        title: string;
        details: string;
        age: string;
    }[]>;
    /** Alarms beyond the listed ones. */
    readonly more: import("@angular/core").Signal<number>;
    open(alarm: AlarmData): void;
    private detailsText;
    private age;
    static ɵfac: i0.ɵɵFactoryDeclaration<AlarmListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AlarmListWidgetComponent, "st-alarm-list-widget", never, {}, {}, never, never, false, never>;
}
