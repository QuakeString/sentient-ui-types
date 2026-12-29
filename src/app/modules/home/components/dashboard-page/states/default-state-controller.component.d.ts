import { NgZone, OnDestroy, OnInit } from '@angular/core';
import { KeyValue } from '@angular/common';
import { StateObject, StateParams } from '@core/api/widget-api.models';
import { ActivatedRoute, Router } from '@angular/router';
import { DashboardState } from '@shared/models/dashboard.models';
import { StateControllerComponent } from './state-controller.component';
import { StatesControllerService } from '@home/components/dashboard-page/states/states-controller.service';
import { EntityId } from '@app/shared/models/id/entity-id';
import { UtilsService } from '@core/services/utils.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import { EntityService } from '@core/http/entity.service';
import { MobileService } from '@core/services/mobile.service';
import * as i0 from "@angular/core";
export declare class DefaultStateControllerComponent extends StateControllerComponent implements OnInit, OnDestroy {
    protected router: Router;
    protected route: ActivatedRoute;
    protected ngZone: NgZone;
    protected statesControllerService: StatesControllerService;
    private utils;
    private entityService;
    private mobileService;
    private dashboardUtils;
    /** With more states than this the list has a search field. */
    static readonly SEARCH_ABOVE = 5;
    readonly searchText: import("@angular/core").WritableSignal<string>;
    readonly activeOptionId: import("@angular/core").WritableSignal<string>;
    private readonly stateSelect;
    private readonly stateSearch;
    private readonly injector;
    private activeOption;
    constructor(router: Router, route: ActivatedRoute, ngZone: NgZone, statesControllerService: StatesControllerService, utils: UtilsService, entityService: EntityService, mobileService: MobileService, dashboardUtils: DashboardUtilsService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    init(): void;
    protected onMobileChanged(): void;
    protected onStateIdChanged(): void;
    protected onStatesChanged(): void;
    protected onStateChanged(): void;
    protected stateControllerId(): string;
    getStateParams(): StateParams;
    openState(id: string, params?: StateParams, openRightLayout?: boolean): void;
    pushAndOpenState(states: Array<StateObject>, openRightLayout?: boolean): void;
    updateState(id: string, params?: StateParams, openRightLayout?: boolean): void;
    getEntityId(entityParamName: string): EntityId;
    getStateId(): string;
    getStateIdAtIndex(index: number): string;
    getStateIndex(): number;
    getStateParamsByStateId(stateId: string): StateParams;
    navigatePrevState(index: number, params?: StateParams): void;
    resetState(): void;
    getStateName(id: string, state: DashboardState): string;
    getCurrentStateName(): string;
    displayStateSelection(): boolean;
    searchable(): boolean;
    /** The states whose name or id matches the search, best first; all of them without one. */
    foundStates(states: KeyValue<string, DashboardState>[]): KeyValue<string, DashboardState>[];
    searchStates(text: string): void;
    /**
     * Typing goes into the field; the select gets the keys that move in the
     * list and pick, once: its panel and the select around it both listen.
     */
    searchKeydown($event: KeyboardEvent): void;
    stateListOpened(open: boolean): void;
    selectedStateIdChanged(): void;
    private parseState;
    private gotoState;
    private updateLocation;
    private getStateObjById;
    static ɵfac: i0.ɵɵFactoryDeclaration<DefaultStateControllerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DefaultStateControllerComponent, "tb-default-state-controller", never, {}, {}, never, never, false, never>;
}
