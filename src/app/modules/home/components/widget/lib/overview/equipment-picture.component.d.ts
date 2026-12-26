import { WidgetContext } from '@home/models/widget-component.models';
import * as i0 from "@angular/core";
/** One SCADA symbol drawing inside a card: the values come from the card, so
 *  a card with many drawings still has a single subscription. */
export declare class EquipmentPictureComponent {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    /** Image link of the symbol. */
    readonly symbol: import("@angular/core").InputSignal<string>;
    /** Drawn when the symbol cannot be loaded. */
    readonly fallback: import("@angular/core").InputSignal<string>;
    readonly values: import("@angular/core").InputSignal<{
        [id: string]: any;
    }>;
    readonly properties: import("@angular/core").InputSignal<{
        [id: string]: any;
    }>;
    private readonly host;
    private readonly images;
    private readonly icons;
    private readonly raf;
    private readonly content;
    private object;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<EquipmentPictureComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EquipmentPictureComponent, "st-equipment-picture", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "symbol": { "alias": "symbol"; "required": true; "isSignal": true; }; "fallback": { "alias": "fallback"; "required": false; "isSignal": true; }; "values": { "alias": "values"; "required": false; "isSignal": true; }; "properties": { "alias": "properties"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
