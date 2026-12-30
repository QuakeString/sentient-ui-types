import { OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { OverviewEntity, OverviewFormat } from './overview.models';
import * as i0 from "@angular/core";
/** Shared by the overview cards: the data source's values as signals, so a
 *  value that arrives over the websocket redraws the card by itself. */
export declare abstract class OverviewWidgetBase<S> implements OnInit, OnDestroy {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly widgetComponent: WidgetComponent;
    protected readonly entities: import("@angular/core").WritableSignal<OverviewEntity[]>;
    protected readonly settings: import("@angular/core").WritableSignal<S>;
    protected format: OverviewFormat;
    protected readonly destroy$: Subject<void>;
    protected abstract defaults(): S;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    onLatestDataUpdated(): void;
    protected get titled(): boolean;
    protected openState(state: string, entity: OverviewEntity, more?: {
        [param: string]: any;
    }): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<OverviewWidgetBase<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<OverviewWidgetBase<any>, never, never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
