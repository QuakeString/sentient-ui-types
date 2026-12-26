import { OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CheckEntry, PhotoEntry, RoundStore } from './inspection-round.store';
import { InspectionPhoto, InspectionTexts, RoundCheck, RoundMachine } from './inspection.models';
import * as i0 from "@angular/core";
export type InspectionRoundPart = 'round' | 'machines';
/** Doing an inspection round, one part per card: the machine to check now, and
 *  the list of machines in the round. */
export declare class InspectionRoundWidgetComponent implements OnInit, OnDestroy {
    ctx: WidgetContext;
    part: InspectionRoundPart;
    store: RoundStore | null;
    readonly widgetComponent: WidgetComponent;
    readonly texts: InspectionTexts;
    readonly photoError: import("@angular/core").WritableSignal<string>;
    readonly round: import("@angular/core").Signal<import("./inspection.models").Round>;
    readonly filledCount: import("@angular/core").Signal<number>;
    readonly complete: import("@angular/core").Signal<boolean>;
    /** Its result is there, or on its way, and nothing was changed since. */
    readonly checked: import("@angular/core").Signal<boolean>;
    readonly skipped: import("@angular/core").Signal<number>;
    private readonly dialog;
    private readonly host;
    private readonly user;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    type(c: RoundCheck, text: string): void;
    choose(c: RoundCheck, choice: CheckEntry['choice']): void;
    /** "Last: 1.8", what the reading was in the round before. */
    hint(c: RoundCheck): string;
    /** The keypad of a phone: the one with digits has no minus sign everywhere. */
    keypad(c: RoundCheck): string;
    wrong(c: RoundCheck): boolean;
    sensorAge(c: RoundCheck): string;
    /** Why a check with a sensor has to be read off. */
    sensorNote(c: RoundCheck): string;
    value(c: RoundCheck, v: number): string;
    addPhoto(c: RoundCheck, field: HTMLInputElement): Promise<void>;
    picture(p: InspectionPhoto | PhotoEntry): string;
    showPhoto(p: InspectionPhoto | PhotoEntry): void;
    save(): void;
    skip(): void;
    scan(): void;
    show(machineId: string): void;
    state(m: RoundMachine): {
        text: string;
        css: string;
    };
    back(): void;
    report(): void;
    /** The next machine starts at its first check, also on a phone. */
    private toTop;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionRoundWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionRoundWidgetComponent, "st-inspection-round-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
