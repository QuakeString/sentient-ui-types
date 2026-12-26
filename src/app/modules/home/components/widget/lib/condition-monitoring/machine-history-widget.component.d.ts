import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { MachineEvent } from './condition-monitoring.models';
import * as i0 from "@angular/core";
type EventGroup = 'all' | 'findings' | 'workOrders';
/** History of a machine: its findings and the work done on it, the latest first. */
export declare class MachineHistoryWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    ctx: WidgetContext;
    group: EventGroup;
    loaded: boolean;
    error: string;
    private all;
    private count;
    private entity;
    private live;
    private readonly destroy$;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    get events(): MachineEvent[];
    get shown(): MachineEvent[];
    setGroup(g: EventGroup): void;
    more(): void;
    openOrder(e: MachineEvent): void;
    icon(e: MachineEvent): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineHistoryWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineHistoryWidgetComponent, "st-machine-history-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
