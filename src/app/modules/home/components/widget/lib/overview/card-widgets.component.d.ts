import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewEntity, OverviewRule, OverviewSymbolProperty, OverviewSymbolValue, OverviewText } from './overview.models';
import * as i0 from "@angular/core";
export interface OverviewNumber {
    label: string;
    value: string;
    units: string;
}
interface CardSettings {
    /** Pill in the title row, over all entities. */
    headerStatus?: OverviewRule[];
    /** Line at the bottom, over all entities. */
    note?: OverviewRule[];
    numbers?: OverviewNumber[];
    targetState?: string;
}
declare abstract class CardWidgetBase<S extends CardSettings> extends OverviewWidgetBase<S> {
    /** Rules that sort the entities, for counts such as `${warn}`. */
    protected rules(_s: S): OverviewRule[];
    readonly group: import("@angular/core").Signal<OverviewEntity>;
    private groupRule;
    readonly headerStatus: import("@angular/core").Signal<OverviewText>;
    readonly note: import("@angular/core").Signal<OverviewText>;
    readonly numbers: import("@angular/core").Signal<{
        label: string;
        value: string;
        units: string;
    }[]>;
    protected fill(text: string, entity?: OverviewEntity): string;
    get canOpen(): boolean;
    open(entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CardWidgetBase<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<CardWidgetBase<any>, never, never, {}, {}, never, never, true, never>;
}
export interface DeviceTilesSettings extends CardSettings {
    subtitle: string;
    status: OverviewRule[];
    /** Image link of a drawing in the tile; empty: none. */
    symbol: string;
    symbolValues: OverviewSymbolValue[];
    symbolProperties: OverviewSymbolProperty[];
    value: string;
    units: string;
    barKey: string;
    barMax: number;
    barColor: string;
    barText: string;
    footerLeft: string;
    footerRight: string;
    /** Narrowest tile in pixels; decides how many stand side by side. */
    minWidth: number;
}
/** One small tile per device. */
export declare class DeviceTilesWidgetComponent extends CardWidgetBase<DeviceTilesSettings> {
    readonly fallbackSymbol = "st-image;/api/images/system/eqv-cone-roof-tank.svg";
    protected defaults(): DeviceTilesSettings;
    protected rules(s: DeviceTilesSettings): OverviewRule[];
    readonly properties: import("@angular/core").Signal<{
        [id: string]: any;
    }>;
    readonly tiles: import("@angular/core").Signal<{
        entity: OverviewEntity;
        status: OverviewText;
        trouble: string;
        subtitle: string;
        values: {
            [id: string]: any;
        };
        value: string;
        bar: number;
        color: string;
        barText: string;
        footerLeft: string;
        footerRight: string;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeviceTilesWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DeviceTilesWidgetComponent, "st-device-tiles-widget", never, {}, {}, never, never, false, never>;
}
export interface DeviceListSettings extends CardSettings {
    /** A coloured dot before the name, one colour per device as on a map or chart. */
    dots: boolean;
    status: OverviewRule[];
    textLeft: string;
    textRight: string;
    barLabel: string;
    barKey: string;
    barMax: number;
    barText: string;
    barColor: string;
    barRules: OverviewRule[];
    /** Lamps of a circuit: how many there are and how many are lit. */
    lampsKey: string;
    lampsOnKey: string;
}
/** One line per device: state, two texts and a bar; totals at the bottom. */
export declare class DeviceListWidgetComponent extends CardWidgetBase<DeviceListSettings> {
    protected defaults(): DeviceListSettings;
    protected rules(s: DeviceListSettings): OverviewRule[];
    readonly rows: import("@angular/core").Signal<{
        entity: OverviewEntity;
        dot: string;
        status: OverviewText;
        textLeft: string;
        textRight: string;
        bar: number;
        color: string;
        barText: string;
        lamps: boolean[];
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeviceListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DeviceListWidgetComponent, "st-device-list-widget", never, {}, {}, never, never, false, never>;
}
export interface ShareBarsSettings extends CardSettings {
    subtitle: string;
    /** One bar per key, added up over the entities; empty: one bar per entity. */
    items: {
        key: string;
        label: string;
        color: string;
    }[];
    /** Beside the bar, above it, or all in one split bar. */
    layout: 'line' | 'above' | 'split';
    key: string;
    /** The full bar: a key of the entity, a number, or empty for the longest bar. */
    maxKey: string;
    max: number;
    /** `${key}` of the entity; with `items` also `${value}` and `${percent}`. */
    valueText: string;
    color: string;
    barRules: OverviewRule[];
    sort: boolean;
}
/** Compares devices, or the parts of a sum. */
export declare class ShareBarsWidgetComponent extends CardWidgetBase<ShareBarsSettings> {
    protected defaults(): ShareBarsSettings;
    readonly subtitle: import("@angular/core").Signal<string>;
    readonly bars: import("@angular/core").Signal<{
        entity: OverviewEntity;
        name: string;
        color: string;
        value: number;
        width: number;
        text: string;
    }[]>;
    get canOpen(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<ShareBarsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ShareBarsWidgetComponent, "st-share-bars-widget", never, {}, {}, never, never, false, never>;
}
export interface RingCardSettings extends CardSettings {
    key: string;
    max: number;
    /** Used instead of `max` when the entity has it. */
    maxKey: string;
    text: string;
    subtext: string;
    color: string;
    colorRules: OverviewRule[];
    /** Beside the ring: a big line, then normal and small ones. */
    lines: {
        text: string;
        style: 'big' | 'strong' | 'small';
    }[];
    bars: {
        label: string;
        key: string;
        color: string;
    }[];
}
/** How much of a limit or a target is reached. */
export declare class RingCardWidgetComponent extends CardWidgetBase<RingCardSettings> {
    protected defaults(): RingCardSettings;
    /** The shape's length around is 100; the value may be more, the ring is full then. */
    readonly percent: import("@angular/core").Signal<number>;
    /** The entity with `percent`, for the texts and the colour rules. */
    private readonly source;
    readonly color: import("@angular/core").Signal<string>;
    readonly centre: import("@angular/core").Signal<{
        text: string;
        subtext: string;
    }>;
    readonly lines: import("@angular/core").Signal<{
        text: string;
        style: "big" | "small" | "strong";
    }[]>;
    readonly bars: import("@angular/core").Signal<{
        label: string;
        color: string;
        width: number;
        text: string;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<RingCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RingCardWidgetComponent, "st-ring-card-widget", never, {}, {}, never, never, false, never>;
}
/** A few numbers that belong together, side by side. */
export declare class NumbersCardWidgetComponent extends CardWidgetBase<CardSettings> {
    protected defaults(): CardSettings;
    static ɵfac: i0.ɵɵFactoryDeclaration<NumbersCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NumbersCardWidgetComponent, "st-numbers-card-widget", never, {}, {}, never, never, false, never>;
}
export interface DayGridSettings extends CardSettings {
    /** Key written once a day, for the day before. */
    dayKey: string;
    /** The same for the day that runs now. */
    todayKey: string;
    days: number;
    goodLabel: string;
    warnLabel: string;
    badLabel: string;
    /** Red above this value, amber above 0. */
    badAbove: number;
    units: string;
}
/** One square per day and device: fine, a little out, out for long. */
export declare class DayGridWidgetComponent extends CardWidgetBase<DayGridSettings> {
    protected defaults(): DayGridSettings;
    readonly legend: import("@angular/core").Signal<{
        tone: string;
        label: string;
    }[]>;
    readonly days: import("@angular/core").Signal<Date[]>;
    readonly rows: import("@angular/core").Signal<{
        entity: OverviewEntity;
        cells: {
            tone: string;
            title: string;
        }[];
    }[]>;
    readonly ticks: import("@angular/core").Signal<any[]>;
    private date;
    static ɵfac: i0.ɵɵFactoryDeclaration<DayGridWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DayGridWidgetComponent, "st-day-grid-widget", never, {}, {}, never, never, false, never>;
}
export interface RangeCardSettings extends CardSettings {
    subtitle: string;
    status: OverviewRule[];
    key: string;
    minKey: string;
    maxKey: string;
    units: string;
    decimals: number;
    facts: OverviewNumber[];
}
/** A value inside its allowed range, now and over the time window. */
export declare class RangeCardWidgetComponent extends CardWidgetBase<RangeCardSettings> {
    protected defaults(): RangeCardSettings;
    readonly view: import("@angular/core").Signal<{
        entity: OverviewEntity;
        status: OverviewText;
        bad: string;
        subtitle: string;
        value: string;
        scale: {
            from: number;
            to: number;
            at: number;
            min: string;
            max: string;
        };
        chart: {
            line: string;
            top: number;
            bottom: number;
            since: string;
        };
        facts: {
            label: string;
            text: string;
        }[];
    }>;
    /** On a 100 x 100 field that stretches over the card. */
    private chart;
    static ɵfac: i0.ɵɵFactoryDeclaration<RangeCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RangeCardWidgetComponent, "st-range-card-widget", never, {}, {}, never, never, false, never>;
}
export {};
