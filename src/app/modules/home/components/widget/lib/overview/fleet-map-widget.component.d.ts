import { OverviewEntity, OverviewRule, OverviewTone } from './overview.models';
import { DrawnWidgetBase } from './plant-widgets.component';
import * as i0 from "@angular/core";
export interface FleetMapView {
    label: string;
    /** Colour of a tile and, with their texts, the legend. */
    rules: OverviewRule[];
    /** Text at the head of a group, over its machines: `${avg_oee:0} %`, `${good} of ${count}`. */
    groupText: string;
    /** Colours the text at the head of a group. */
    groupRules: OverviewRule[];
}
export interface FleetMapSettings {
    subtitle: string;
    headerStatus: OverviewRule[];
    note: OverviewRule[];
    /** Attributes the machines can be grouped by. */
    groups: {
        key: string;
        label: string;
        none: string;
    }[];
    /** What the colour of a tile means. */
    views: FleetMapView[];
    /** Short text in a tile. */
    tileText: string;
    /** Lines shown while the pointer is over a tile. */
    facts: {
        label: string;
        value: string;
    }[];
    targetState: string;
}
/** Hundreds of machines at once: one small tile each, in groups, coloured by a value that can be chosen. */
export declare class FleetMapWidgetComponent extends DrawnWidgetBase<FleetMapSettings> {
    readonly groupBy: import("@angular/core").WritableSignal<number>;
    readonly viewBy: import("@angular/core").WritableSignal<number>;
    /** Legend entry whose tiles stand out. */
    readonly picked: import("@angular/core").WritableSignal<string>;
    private readonly hoveredId;
    protected defaults(): FleetMapSettings;
    readonly view: import("@angular/core").Signal<FleetMapView>;
    setGroup(index: number): void;
    setView(index: number): void;
    pick(text: string): void;
    private readonly machines;
    readonly legend: import("@angular/core").Signal<{
        text: string;
        tone: OverviewTone;
        count: number;
    }[]>;
    private readonly groups;
    /** Places the groups with the largest tiles that let all of them fit. */
    readonly sheet: import("@angular/core").Signal<{
        tile: number;
        named: boolean;
        height: number;
        groups: {
            x: number;
            y: number;
            width: number;
            name: string;
            title: string;
            machines: {
                entity: OverviewEntity;
                tone: OverviewTone;
                status: string;
                text: string;
            }[];
            text: string;
            tone: OverviewTone;
        }[];
    }>;
    private arrange;
    /** The machine under the pointer, with a place for its facts that stays inside the card. */
    private readonly pointer;
    readonly tip: import("@angular/core").Signal<{
        facts: {
            label: string;
            value: string;
        }[];
        left: number;
        top: number;
        entity: OverviewEntity;
        tone: OverviewTone;
        status: string;
        text: string;
    }>;
    hover(entity: OverviewEntity, event?: Event): void;
    open(entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FleetMapWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FleetMapWidgetComponent, "st-fleet-map-widget", never, {}, {}, never, never, false, never>;
}
