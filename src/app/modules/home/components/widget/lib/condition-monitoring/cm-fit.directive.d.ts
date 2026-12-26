import { AfterViewInit, OnDestroy } from '@angular/core';
import * as i0 from "@angular/core";
/** On a card's outer element: with "Fit to content" the card is as tall as what
 *  it shows, and nothing in it scrolls. Off for a card inside another one. */
export declare class CmFitDirective implements AfterViewInit, OnDestroy {
    readonly stCmFit: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
    private readonly widgetComponent;
    private readonly host;
    private stop;
    get fitting(): boolean;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CmFitDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<CmFitDirective, "[stCmFit]", never, { "stCmFit": { "alias": "stCmFit"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
