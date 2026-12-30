import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { MachineDiagnosis, MachinePhoto, MeasurementPoint } from './condition-monitoring.models';
import { DiagnosisWidgetBase } from './score-card-widget.component';
import { MachineShapeInfo } from './machine-shapes';
import { MachineInspection } from './inspection.models';
import { faultyPart, TrainDrawing } from './machine-train';
import * as i0 from "@angular/core";
/** A measurement point: one place on the machine with its highest vibration. */
export interface PointPlace {
    /** The place, "Motor DE". */
    key: string;
    /** Its name on the image. */
    label: string;
    /** What its position on a photo is kept under: the mount point, or its own name. */
    id: string;
    mountPoint?: string;
    value: number | null;
    /** The value as shown, or a dash. */
    text: string;
    zone: string | null;
    /** Unit of the value, where it is not mm/s. */
    unit?: string;
    /** The axial level when it is only shown: "Axial 3.4, not judged". */
    note?: string;
    level: PointLevel;
}
/** How a value rates; `fitted` to `free`: whether a place has a sensor (setup). */
export type PointLevel = 'good' | 'warn' | 'bad' | 'none' | 'fitted' | 'waiting' | 'new' | 'free';
export interface TrainFault {
    label: string;
    color: string;
    part: ReturnType<typeof faultyPart>;
}
/** Under what the position of a measurement point on a photo is kept. */
export declare const placeIdOf: (p: Partial<MeasurementPoint>) => string;
/** An attribute's JSON, stored as an object or as text. */
export declare const attributeJson: <T>(raw: any, otherwise: T) => T;
/** Side view of the machine train with the measurement points on it. */
export declare class MachineTrainComponent {
    readonly drawing: import("@angular/core").InputSignal<TrainDrawing>;
    readonly places: import("@angular/core").InputSignal<PointPlace[]>;
    readonly fault: import("@angular/core").InputSignal<TrainFault>;
    readonly picked: import("@angular/core").OutputEmitterRef<PointPlace>;
    private readonly shownWidth;
    readonly part: import("@angular/core").Signal<{
        body?: number;
        spot?: string;
        coupling?: number;
    }>;
    readonly faultColor: import("@angular/core").Signal<string>;
    /** Letters keep a readable size however small the drawing is. */
    readonly font: import("@angular/core").Signal<number>;
    /** Names that would run into each other take another line, up to three. */
    readonly spots: import("@angular/core").Signal<{
        place: PointPlace;
        x: number;
        y: number;
        spot: string;
        line: number;
    }[]>;
    readonly height: import("@angular/core").Signal<number>;
    /** The fault's name over the part it belongs to, inside the drawing. */
    readonly faultX: import("@angular/core").Signal<number>;
    constructor();
    readonly shapes: {
        [shape: string]: MachineShapeInfo;
    };
    /** The turn of each of the twelve blades of the fan wheel, in degrees. */
    readonly fanBlades: number[];
    /** The shape itself when it is one of the drawn machines. */
    known(shape: string): string | null;
    /** Top and height of the outline around a body. */
    outline(shape: string): [number, number];
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineTrainComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineTrainComponent, "st-machine-train", never, { "drawing": { "alias": "drawing"; "required": true; "isSignal": true; }; "places": { "alias": "places"; "required": false; "isSignal": true; }; "fault": { "alias": "fault"; "required": false; "isSignal": true; }; }, { "picked": "picked"; }, never, never, false, never>;
}
/** A photo of the machine with its measurement points on it. While editing they
 *  are dragged to their place. */
export declare class PointPhotoComponent {
    readonly link: import("@angular/core").InputSignal<string>;
    readonly alt: import("@angular/core").InputSignal<string>;
    readonly places: import("@angular/core").InputSignal<PointPlace[]>;
    readonly positions: import("@angular/core").InputSignal<{
        [id: string]: [number, number];
    }>;
    readonly editing: import("@angular/core").InputSignal<boolean>;
    readonly picked: import("@angular/core").OutputEmitterRef<PointPlace>;
    readonly moved: import("@angular/core").OutputEmitterRef<{
        id: string;
        at: [number, number];
    }>;
    readonly dragged: import("@angular/core").WritableSignal<string>;
    private readonly dragAt;
    readonly shown: import("@angular/core").Signal<{
        place: PointPlace;
        at: [number, number];
    }[]>;
    grab(e: PointerEvent, place: PointPlace): void;
    drag(e: PointerEvent, box: HTMLElement): void;
    release(): void;
    /** The arrow keys move a point while editing. */
    nudge(e: KeyboardEvent, place: PointPlace, at: [number, number]): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PointPhotoComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PointPhotoComponent, "st-point-photo", never, { "link": { "alias": "link"; "required": true; "isSignal": true; }; "alt": { "alias": "alt"; "required": false; "isSignal": true; }; "places": { "alias": "places"; "required": false; "isSignal": true; }; "positions": { "alias": "positions"; "required": false; "isSignal": true; }; "editing": { "alias": "editing"; "required": false; "isSignal": true; }; }, { "picked": "picked"; "moved": "moved"; }, never, never, false, never>;
}
/** Measurement points: the machine as a drawing made from its setup, or as one
 *  of its photos, with the latest vibration at every place. A place opens its
 *  bearing. */
export declare class MachinePointsWidgetComponent extends DiagnosisWidgetBase implements OnInit, OnDestroy {
    places: PointPlace[];
    placed: PointPlace[];
    unplaced: PointPlace[];
    drawing: TrainDrawing;
    fault: TrainFault | null;
    photo: MachinePhoto | null;
    positions: {
        [id: string]: [number, number];
    };
    imageLoaded: boolean;
    /** Shown in place of the drawing while the machine has no sensors. */
    readonly inspection: import("@angular/core").WritableSignal<MachineInspection>;
    private inspectionLive;
    private model;
    private readonly permissions;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected scopeName(): string;
    ngOnInit(): void;
    ngOnDestroy(): void;
    /** Setting the image needs the right to write the machine's attributes. */
    get canSetUp(): boolean;
    openImageSetup(): void;
    open(p: PointPlace): void;
    private loadImage;
    /** Units beside mm/s, where another quantity decides the zone of a point. */
    otherUnits: string[];
    protected onDiagnosis(d: MachineDiagnosis): void;
    /** Puts the places on the drawing or the photo; what has no place goes in the list. */
    private arrange;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachinePointsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachinePointsWidgetComponent, "st-machine-points-widget", never, {}, {}, never, never, false, never>;
}
