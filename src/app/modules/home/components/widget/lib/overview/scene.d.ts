import { AfterViewInit } from '@angular/core';
import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewEntity, OverviewRule, OverviewTone } from './overview.models';
import * as i0 from "@angular/core";
export interface SceneShape {
    kind: 'path' | 'text' | 'hit';
    d?: string;
    fill?: string;
    stroke?: string;
    width?: number;
    opacity?: number;
    transform?: string;
    /** A moving dashed line. */
    flow?: boolean;
    /** Turns around its own centre. */
    spin?: boolean;
    x?: number;
    y?: number;
    w?: number;
    h?: number;
    text?: string;
    size?: number;
    weight?: number;
    anchor?: 'start' | 'middle' | 'end';
    entity?: OverviewEntity;
}
export interface PaintStyle {
    fill?: string;
    stroke?: string;
    width?: number;
    opacity?: number;
    transform?: string;
    spin?: boolean;
}
export interface TextStyle {
    size?: number;
    weight?: number;
    color?: string;
    anchor?: 'start' | 'middle' | 'end';
    /** Shortened with an ellipsis to this width. */
    max?: number;
}
export declare const sceneColors: {
    text: string;
    muted: string;
    fill: string;
    card: string;
    border: string;
    accent: string;
    metal: string;
    sun: string;
};
/** Line drawings on a 24 x 24 grid. */
export declare const sceneIcons: {
    [id: string]: string;
};
export declare const textWidth: (text: string, size: number, weight: number) => number;
/** A picture drawn to the card's real size: lines and boxes stretch with it,
 *  text keeps its size. */
export declare class Scene {
    readonly w: number;
    readonly h: number;
    readonly shapes: SceneShape[];
    constructor(w: number, h: number);
    path(d: string, style: PaintStyle): this;
    rect(x: number, y: number, w: number, h: number, r: number, style: PaintStyle): this;
    circle(cx: number, cy: number, r: number, style: PaintStyle): this;
    icon(id: string, cx: number, cy: number, size: number, color?: string): this;
    /** A line that moves while something flows along it. */
    flow(d: string, color: string, width?: number, on?: boolean): this;
    text(x: number, y: number, text: string, style?: TextStyle): this;
    /** Text on up to two lines, where one is too short for it. */
    lines(x: number, y: number, text: string, style: TextStyle & {
        max: number;
    }, step?: number): this;
    /** `x` is the left edge, or the right one with `end`. Returns the width. */
    pill(x: number, y: number, text: string, tone: OverviewTone, end?: boolean): number;
    bar(x: number, y: number, w: number, percent: number, color: string, h?: number): this;
    /** The area opens the entity's page. */
    hit(x: number, y: number, w: number, h: number, entity: OverviewEntity): this;
}
export interface SceneSettings {
    /** Pill in the title row, over all entities. */
    status: OverviewRule[];
    targetState: string;
}
/** Cards that are one drawing. `draw` gets the size in pixels and returns the
 *  height it needs; the card scrolls when that is more than it has. */
export declare abstract class SceneWidgetBase<S extends SceneSettings> extends OverviewWidgetBase<S> implements AfterViewInit {
    private readonly area;
    private readonly size;
    private observer;
    protected abstract draw(scene: Scene, entities: OverviewEntity[], group: OverviewEntity, s: S): number;
    /** Rules that sort the entities into good, warn, bad for the title's pill. */
    protected rules(_s: S): OverviewRule[];
    readonly group: import("@angular/core").Signal<OverviewEntity>;
    readonly status: import("@angular/core").Signal<import("./overview.models").OverviewText>;
    readonly scene: import("@angular/core").Signal<{
        shapes: SceneShape[];
        w: number;
        h: number;
    }>;
    get canOpen(): boolean;
    open(entity: OverviewEntity): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    protected word(key: string, params?: object): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SceneWidgetBase<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<SceneWidgetBase<any>, never, never, {}, {}, never, never, true, never>;
}
