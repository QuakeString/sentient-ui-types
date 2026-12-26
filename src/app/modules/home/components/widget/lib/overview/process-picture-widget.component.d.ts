import { AfterViewInit, OnDestroy } from '@angular/core';
import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewEntity, OverviewRule, OverviewSymbolProperty, OverviewSymbolValue, OverviewText } from './overview.models';
import * as i0 from "@angular/core";
export interface ProcessStage {
    /** Entities whose stage attribute has this value stand in this stage. */
    match: string;
    /** Large: picture with a headline (tanks). Compact: name plate on the pipe (pumps). */
    style: 'large' | 'compact';
    /** Share of the width. */
    size: number;
    symbol: string;
    symbolValues: OverviewSymbolValue[];
    symbolProperties: OverviewSymbolProperty[];
    /** The headline figure of a large stage. */
    value: string;
    /** Text beside the figure, or at the right of the name plate. */
    text: OverviewRule[];
    /** The machine runs while this value is on; stopped ones are drawn faded. */
    runningKey: string;
    targetState: string;
}
export interface ProcessPictureSettings {
    /** Attribute (or key) that says which stage an entity stands in. */
    stageKey: string;
    stages: ProcessStage[];
    /** Pill over all entities, e.g. "${on:running_now} of 3 pumps running". */
    status: string;
    /** What the last pipe leads to. */
    outletText: string;
}
interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
}
interface Node {
    entity: OverviewEntity;
    stage: ProcessStage;
    symbol: string;
    compact: boolean;
    narrow: boolean;
    on: boolean;
    picture: Box;
    label: Box;
    inlet: [number, number];
    outlet: [number, number];
    /** Height at which an upward outlet turns to the side. */
    turn: number;
    values: {
        [id: string]: any;
    };
    properties: {
        [id: string]: any;
    };
    value: string;
    text: OverviewText | null;
}
interface Pipe {
    d: string;
    on: boolean;
}
/** The plant as a picture: tanks, pumps and what else stands between the
 *  inlet and the outlet, stage by stage, joined by pipes that move while
 *  something flows. Laid out from the entities it finds, so it fits one pump
 *  or eight. */
export declare class ProcessPictureWidgetComponent extends OverviewWidgetBase<ProcessPictureSettings> implements AfterViewInit, OnDestroy {
    private readonly area;
    private readonly size;
    private resize$;
    private readonly properties;
    protected defaults(): ProcessPictureSettings;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    readonly status: import("@angular/core").Signal<OverviewText>;
    private readonly stages;
    readonly picture: import("@angular/core").Signal<{
        width: number;
        height: number;
        scale: number;
        top: number;
        nodes: Node[];
        pipes: Pipe[];
        outletY: number;
    }>;
    open(node: Node): void;
    private anyOn;
    private leave;
    private column;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProcessPictureWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProcessPictureWidgetComponent, "st-process-picture-widget", never, {}, {}, never, never, false, never>;
}
export {};
