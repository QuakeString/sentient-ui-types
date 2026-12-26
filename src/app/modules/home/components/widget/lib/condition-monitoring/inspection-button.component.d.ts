import { EntityId } from '@shared/models/id/entity-id';
import * as i0 from "@angular/core";
/** Opens the dashboard with the inspection routes of a plant. A plant that was
 *  installed before there was one gets it with the first click of a tenant
 *  administrator. Hidden for people who cannot open it. */
export declare class InspectionButtonComponent {
    readonly entity: import("@angular/core").InputSignal<EntityId>;
    readonly id: import("@angular/core").WritableSignal<string>;
    readonly canCreate: import("@angular/core").WritableSignal<boolean>;
    readonly busy: import("@angular/core").WritableSignal<boolean>;
    private readonly api;
    private readonly router;
    private readonly store;
    private readonly translate;
    private readonly destroyRef;
    private asked;
    constructor();
    open(): void;
    private ref;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionButtonComponent, "st-inspection-button", never, { "entity": { "alias": "entity"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
