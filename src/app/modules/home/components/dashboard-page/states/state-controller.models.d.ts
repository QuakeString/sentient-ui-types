import { IStateController, StateObject } from '@core/api/widget-api.models';
import { DashboardState } from '@shared/models/dashboard.models';
export declare type StateControllerState = StateObject[];
export interface IStateControllerComponent extends IStateController {
    stateControllerInstanceId: string;
    state: string;
    currentState: string;
    syncStateWithQueryParam: boolean;
    isMobile: boolean;
    states: {
        [id: string]: DashboardState;
    };
    dashboardId: string;
    preservedState: any;
    reInit(): void;
    init(): void;
}
/** Input on the dashboard that is not saved yet: leaving the page asks first. */
export interface UnsavedInput {
    /** On screen and changed. */
    dirty(): boolean;
    /** The user leaves without saving. */
    discard(): void;
}
/** The changed inputs of a dashboard (by its context). */
export declare const unsavedInputs: (dashboardCtx: object) => UnsavedInput[];
/** Registers an input of a widget; call the result when the widget goes. */
export declare const askBeforeLeaving: (dashboardCtx: object, input: UnsavedInput) => (() => void);
