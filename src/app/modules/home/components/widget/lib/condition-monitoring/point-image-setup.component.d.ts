import { ChangeDetectorRef } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { EntityId } from '@shared/models/id/entity-id';
import { WidgetContext } from '@home/models/widget-component.models';
import { MachinePhoto, MachinePointImage, MeasurementPoint } from './condition-monitoring.models';
import { PointPlace } from './machine-points-widget.component';
import * as i0 from "@angular/core";
/** Machine setup: what the measurement points are shown on, the drawing or one
 *  of the machine's photos, and where each point sits on the photo. */
export declare class PointImageSetupComponent {
    private store;
    private cd;
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly photos: import("@angular/core").InputSignal<MachinePhoto[]>;
    readonly points: import("@angular/core").InputSignal<Partial<MeasurementPoint>[]>;
    readonly canEdit: import("@angular/core").InputSignal<boolean>;
    readonly image: import("@angular/core").WritableSignal<MachinePointImage>;
    readonly photo: import("@angular/core").Signal<MachinePhoto>;
    readonly positions: import("@angular/core").Signal<{
        [location: string]: [number, number];
    }>;
    /** Every place once, however many directions are measured there. */
    readonly places: import("@angular/core").Signal<PointPlace[]>;
    constructor(store: Store<AppState>, cd: ChangeDetectorRef);
    setMode(mode: 'drawing' | 'photo'): void;
    pickPhoto(p: MachinePhoto): void;
    /** Puts a place on the photo, beside the ones already there, or takes it off. */
    toggle(p: PointPlace): void;
    place(id: string, at: [number, number] | null): void;
    private save;
    static ɵfac: i0.ɵɵFactoryDeclaration<PointImageSetupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PointImageSetupComponent, "st-point-image-setup", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "entity": { "alias": "entity"; "required": true; "isSignal": true; }; "photos": { "alias": "photos"; "required": false; "isSignal": true; }; "points": { "alias": "points"; "required": false; "isSignal": true; }; "canEdit": { "alias": "canEdit"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
