import { AfterViewInit, OnDestroy } from '@angular/core';
import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewBatchLink, OverviewEntity, OverviewRule, OverviewSymbolProperty, OverviewSymbolValue, OverviewText, OverviewTone } from './overview.models';
import * as i0 from "@angular/core";
interface PlantSettings {
    /** Text after the title. */
    subtitle?: string;
    /** Pill in the title row. */
    headerStatus?: OverviewRule[];
    /** Line at the bottom. */
    note?: OverviewRule[];
    /** Shows one finished batch: the key that carries the batch number of a record. */
    batchKey?: string;
    /** Batch numbers that the record itself names: the heat of a billet. */
    batchLinks?: OverviewBatchLink[];
    targetState?: string;
}
/** Cards of a plant page: every text and value names the device or asset it reads (`of`), or none for the first one that has the key. */
export declare abstract class PlantWidgetBase<S extends PlantSettings> extends OverviewWidgetBase<S> {
    /** The devices, or their records of the chosen batch. */
    readonly sources: import("@angular/core").Signal<OverviewEntity[]>;
    /** The batch the page was opened for. */
    protected chosenBatch(): number | null;
    /** All values together, under the name of the first entity of the widget. */
    readonly all: import("@angular/core").Signal<{
        name: string;
        label: string;
        title: string;
        id: string;
        entityType: import("../../../../../../shared/public-api").EntityType;
        values: {
            [key: string]: any;
        };
        decimals: {
            [key: string]: number;
        };
        series: {
            [key: string]: import("./overview.models").OverviewSeriesPoint[];
        };
        states: {
            [key: string]: {
                ts: number;
                value: any;
            }[];
        };
        colors: {
            [key: string]: string;
        };
    }>;
    /** By name, label or title. */
    protected find(of: string): OverviewEntity;
    protected fill(text: string, entity?: OverviewEntity): string;
    protected first(rules: OverviewRule[], entity?: OverviewEntity): OverviewText;
    /** The tone of the first rule that fits; its text does not matter. */
    protected tone(rules: OverviewRule[], entity: OverviewEntity): OverviewTone;
    readonly subtitle: import("@angular/core").Signal<string>;
    readonly headerStatus: import("@angular/core").Signal<OverviewText>;
    readonly note: import("@angular/core").Signal<OverviewText>;
    get editing(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<PlantWidgetBase<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<PlantWidgetBase<any>, never, never, {}, {}, never, never, true, never>;
}
/** Follows the size of the element `#area`. */
export declare abstract class DrawnWidgetBase<S extends PlantSettings> extends PlantWidgetBase<S> implements AfterViewInit, OnDestroy {
    private readonly area;
    protected readonly size: import("@angular/core").WritableSignal<{
        w: number;
        h: number;
    }>;
    private resize$;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DrawnWidgetBase<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<DrawnWidgetBase<any>, never, never, {}, {}, never, never, true, never>;
}
export interface TagPicturePart {
    of: string;
    symbol: string;
    symbolValues: OverviewSymbolValue[];
    symbolProperties: OverviewSymbolProperty[];
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    targetState: string;
}
export interface TagPictureTag {
    of: string;
    x: number;
    y: number;
    label: string;
    value: string;
    units: string;
    text: string;
    /** Amber and red frame the tag. */
    rules: OverviewRule[];
    targetState?: string;
}
export interface TagPictureCaption {
    x: number;
    y: number;
    title: string;
    text: string;
}
export interface TagPictureLine {
    path: string;
    color: string;
    width: number;
    /** Grey while this key of the device is off: a wire without voltage, a pipe without flow. */
    of?: string;
    key?: string;
}
/** A breaker or isolator of a single-line diagram: filled when closed, hollow when open, grey without a value. View only. */
export interface TagPictureSwitch {
    of: string;
    /** On while closed. */
    key: string;
    kind: 'breaker' | 'isolator';
    /** Its centre on the sheet. */
    x: number;
    y: number;
    size?: number;
    color: string;
}
export interface TagPictureSettings extends PlantSettings {
    /** Size of the sheet the positions are given on; it is scaled to the card. */
    sheetWidth: number;
    sheetHeight: number;
    /** Pipes, bars and conveyors behind the drawings: SVG paths on the sheet. */
    lines: TagPictureLine[];
    switches?: TagPictureSwitch[];
    parts: TagPicturePart[];
    tags: TagPictureTag[];
    captions: TagPictureCaption[];
}
/** A machine as a picture with its instruments around it, as on a control room screen. */
export declare class TagPictureWidgetComponent extends DrawnWidgetBase<TagPictureSettings> {
    protected defaults(): TagPictureSettings;
    private readonly properties;
    readonly scale: import("@angular/core").Signal<number>;
    readonly sheet: import("@angular/core").Signal<{
        left: number;
        top: number;
        scale: number;
    }>;
    readonly parts: import("@angular/core").Signal<{
        part: TagPicturePart;
        entity: OverviewEntity;
        symbol: any;
        values: {
            [id: string]: any;
        };
        properties: {
            [id: string]: any;
        };
        label: string;
    }[]>;
    readonly tags: import("@angular/core").Signal<{
        tag: TagPictureTag;
        entity: OverviewEntity;
        opens: boolean;
        tone: OverviewTone;
        label: string;
        value: string;
        text: string;
    }[]>;
    readonly lines: import("@angular/core").Signal<{
        off: boolean;
        path: string;
        color: string;
        width: number;
        /** Grey while this key of the device is off: a wire without voltage, a pipe without flow. */
        of?: string;
        key?: string;
    }[]>;
    readonly switches: import("@angular/core").Signal<{
        kind: "breaker" | "isolator";
        half: number;
        x: number;
        y: number;
        color: string;
        closed: boolean;
    }[]>;
    readonly captions: import("@angular/core").Signal<{
        title: string;
        text: string;
        x: number;
        y: number;
    }[]>;
    open(part: TagPicturePart, entity: OverviewEntity): void;
    openTag(tag: TagPictureTag, entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<TagPictureWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TagPictureWidgetComponent, "st-tag-picture-widget", never, {}, {}, never, never, false, never>;
}
export interface RouteArea {
    of: string;
    title: string;
    text: string;
    symbol: string;
    symbolValues: OverviewSymbolValue[];
    symbolProperties: OverviewSymbolProperty[];
    facts: {
        label: string;
        value: string;
        units: string;
    }[];
    status: OverviewRule[];
    /** Moves on to the next area while this key is on; empty: always. */
    flowKey: string;
    /** Not in the way of the material: no line from the area before. */
    apart?: boolean;
    targetState: string;
}
export interface AreaRouteSettings extends PlantSettings {
    areas: RouteArea[];
    columns: number;
    flowColor: string;
}
/** The areas of a plant in the order the material takes, row by row and back again. */
export declare class AreaRouteWidgetComponent extends DrawnWidgetBase<AreaRouteSettings> {
    protected defaults(): AreaRouteSettings;
    private readonly properties;
    readonly view: import("@angular/core").Signal<{
        w: number;
        h: number;
        width: number;
        height: number;
        compact: boolean;
        boxes: {
            area: RouteArea;
            entity: OverviewEntity;
            status: OverviewText;
            x: number;
            y: number;
            row: number;
            column: number;
            trouble: string;
            title: string;
            text: string;
            facts: {
                label: string;
                value: string;
                units: string;
            }[];
            values: {
                [id: string]: any;
            };
            properties: {
                [id: string]: any;
            };
            on: boolean;
        }[];
        flows: {
            d: string;
            on: boolean;
        }[];
    }>;
    open(area: RouteArea, entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AreaRouteWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<AreaRouteWidgetComponent, "st-area-route-widget", never, {}, {}, never, never, false, never>;
}
export interface FactListSettings extends PlantSettings {
    rows: {
        of: string;
        label: string;
        value: string;
        units: string;
        rules: OverviewRule[];
    }[];
}
/** A list of names and values. */
export declare class FactListWidgetComponent extends PlantWidgetBase<FactListSettings> {
    protected defaults(): FactListSettings;
    readonly rows: import("@angular/core").Signal<{
        label: string;
        value: string;
        units: string;
        tone: OverviewTone;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<FactListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FactListWidgetComponent, "st-fact-list-widget", never, {}, {}, never, never, false, never>;
}
export interface RangeListRow {
    of: string;
    label: string;
    key: string;
    units: string;
    decimals: number;
    /** Keys of the wanted range and of the highest allowed value; each may be missing. */
    lowKey: string;
    highKey: string;
    maxKey: string;
}
export interface RangeListSettings extends PlantSettings {
    rows: RangeListRow[];
    valueTitle: string;
    rangeTitle: string;
    maxTitle: string;
}
/** One line per value: where it lies in its wanted range and how far it is from the highest allowed value. */
export declare class RangeListWidgetComponent extends PlantWidgetBase<RangeListSettings> {
    protected defaults(): RangeListSettings;
    readonly hasMax: import("@angular/core").Signal<boolean>;
    readonly rows: import("@angular/core").Signal<{
        label: string;
        units: string;
        value: string;
        max: string;
        range: string;
        tone: OverviewTone;
        scale: {
            from: number;
            to: number;
            now: number;
            max: number;
        };
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<RangeListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RangeListWidgetComponent, "st-range-list-widget", never, {}, {}, never, never, false, never>;
}
export interface RecordColumn {
    label: string;
    /** Text of the cell. */
    value: string;
    units: string;
    style: 'plain' | 'strong' | 'bar' | 'pill';
    barKey: string;
    barMax: number;
    align: 'start' | 'end';
    rules: OverviewRule[];
}
export interface RecordTableSettings extends PlantSettings {
    /** One line per device, or per record (the values written at one moment). */
    rowsBy: 'device' | 'record';
    columns: RecordColumn[];
    /** Key a record must have. */
    recordKey: string;
    maxRows: number;
    /** Orders the devices by this key; empty: by name. */
    sortKey?: string;
    /** The highest value first. */
    sortDown?: boolean;
    /** Shows a search field: a line stays when one of its cells contains the text. */
    search: boolean;
    /** Only the records of the opened batch: the key that carries its number in these records. */
    onlyKey: string;
    /** Only the newest series of records, oldest first: it begins with the last record that has this value (the first cause of a trip). */
    sinceKey?: string;
    sinceValue?: string;
    /** Views of the records to choose from: one line per different text of `value`; empty: the plain list. */
    groups: {
        label: string;
        value: string;
    }[];
    /** Columns of such a view: `group`, `count`, the sums of the number keys, and `share` in per cent of the sum of `groupKey`. */
    groupColumns: RecordColumn[];
    /** The view is ordered by the sum of this key. */
    groupKey: string;
}
/** A plain table: values with units, small bars and state pills. */
export declare class RecordTableWidgetComponent extends PlantWidgetBase<RecordTableSettings> {
    protected defaults(): RecordTableSettings;
    private readonly lines;
    readonly searchText: import("@angular/core").WritableSignal<string>;
    /** Lines that contain every word of the search text. */
    private readonly found;
    /** The chosen view, by its number. */
    readonly groupBy: import("@angular/core").WritableSignal<number>;
    /** What the records are put together by; empty: the plain list. */
    readonly group: import("@angular/core").Signal<string>;
    readonly columns: import("@angular/core").Signal<RecordColumn[]>;
    /** One line per group with the sums of its records, the largest first. */
    private readonly grouped;
    readonly rows: import("@angular/core").Signal<{
        entity: any;
        key: any;
        cells: {
            column: RecordColumn;
            tone: OverviewTone;
            text: string;
            bar: number;
            color: string;
        }[];
    }[]>;
    private time;
    private month;
    private date;
    open(entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RecordTableWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RecordTableWidgetComponent, "st-record-table-widget", never, {}, {}, never, never, false, never>;
}
export interface PointRingSettings extends PlantSettings {
    /** Keys around the ring, clockwise from the top; `#` counts: `panel_#`. */
    keyPattern: string;
    count: number;
    decimals: number;
    low: number;
    high: number;
    /** Points above this value are amber. */
    limitKey: string;
    limit: number;
    /** Dots in the middle: electrodes, burners. */
    dots: number;
    facts: {
        label: string;
        value: string;
        units: string;
        rules: OverviewRule[];
    }[];
}
/** Temperatures around a round vessel: wall panels of a furnace, zones of a kiln. */
export declare class PointRingWidgetComponent extends PlantWidgetBase<PointRingSettings> {
    protected defaults(): PointRingSettings;
    readonly facts: import("@angular/core").Signal<{
        label: string;
        value: string;
        units: string;
        tone: OverviewTone;
    }[]>;
    readonly segments: import("@angular/core").Signal<{
        d: string;
        over: boolean;
        fill: string;
        value: string;
        x: number;
        y: number;
        number: number;
        nx: number;
        ny: number;
    }[]>;
    readonly dots: import("@angular/core").Signal<{
        x: number;
        y: number;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PointRingWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PointRingWidgetComponent, "st-point-ring-widget", never, {}, {}, never, never, false, never>;
}
export interface PointGridSettings extends PlantSettings {
    /** `#row` and `#column` count from 1. */
    keyPattern: string;
    rows: string[];
    columns: number;
    groups: string[];
    low: number;
    high: number;
    units: string;
}
/** Temperatures of a wall as a grid: the copper of a mould, the lining of a ladle. */
export declare class PointGridWidgetComponent extends PlantWidgetBase<PointGridSettings> {
    readonly scaleSteps: string[];
    protected defaults(): PointGridSettings;
    /** Blue over grey to amber and orange. */
    private paint;
    readonly lines: import("@angular/core").Signal<{
        label: string;
        cells: {
            color: string;
            text: string;
        }[];
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PointGridWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PointGridWidgetComponent, "st-point-grid-widget", never, {}, {}, never, never, false, never>;
}
export interface ProfileCardSettings extends PlantSettings {
    /** `#` counts from 1 at the left side: `moisture_#`. */
    keyPattern: string;
    count: number;
    /** Ends of the scale. */
    low: number;
    high: number;
    target: number;
    targetKey: string;
    /** Zones outside these values are amber. */
    lowLimit: number;
    highLimit: number;
    units: string;
    decimals: number;
    /** Names of the two sides. */
    leftText: string;
    rightText: string;
    facts: {
        label: string;
        value: string;
        units: string;
        rules: OverviewRule[];
    }[];
}
/** A value zone by zone across a web or strip, up and down from its target: moisture and weight of paper, thickness of a film or sheet. */
export declare class ProfileCardWidgetComponent extends PlantWidgetBase<ProfileCardSettings> {
    protected defaults(): ProfileCardSettings;
    readonly facts: import("@angular/core").Signal<{
        label: string;
        value: string;
        units: string;
        tone: OverviewTone;
    }[]>;
    readonly target: import("@angular/core").Signal<number>;
    readonly targetAt: import("@angular/core").Signal<number>;
    readonly limits: import("@angular/core").Signal<number[]>;
    readonly ticks: import("@angular/core").Signal<string[]>;
    readonly zones: import("@angular/core").Signal<{
        over: boolean;
        bottom: number;
        height: number;
        edge: number;
        text: string;
    }[]>;
    private at;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfileCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfileCardWidgetComponent, "st-profile-card-widget", never, {}, {}, never, never, false, never>;
}
export interface ColumnCardSettings extends PlantSettings {
    key: string;
    /** What the device normally shows: a line across its column. */
    normalKey: string;
    max: number;
    limit: number;
    limitText: string;
    /** Text under a column; `${entityName}` or `${index}`. */
    label: string;
    legend: string;
    normalLegend: string;
    decimals: number;
}
/** One column per device, with its normal value and a common limit. */
export declare class ColumnCardWidgetComponent extends PlantWidgetBase<ColumnCardSettings> {
    protected defaults(): ColumnCardSettings;
    readonly ticks: import("@angular/core").Signal<string[]>;
    readonly limitAt: import("@angular/core").Signal<number>;
    readonly columns: import("@angular/core").Signal<{
        entity: OverviewEntity;
        over: boolean;
        height: number;
        normal: number;
        label: string;
        text: string;
    }[]>;
    open(entity: OverviewEntity): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ColumnCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ColumnCardWidgetComponent, "st-column-card-widget", never, {}, {}, never, never, false, never>;
}
export interface DirectionRoseSettings extends PlantSettings {
    /** Keys of the directions, clockwise from north; `#` counts: `rose_#`. */
    keyPattern: string;
    count: number;
    units: string;
    decimals: number;
    /** End of the scale; empty: the highest value decides. */
    max: number;
    /** Bars above this value are amber. */
    limitKey: string;
    limit: number;
    /** Key with the direction the wind comes from now, in degrees. */
    windKey: string;
    /** Places around the point, by their bearing in degrees. */
    places: {
        label: string;
        bearing: string;
        rules: OverviewRule[];
    }[];
    facts: {
        label: string;
        value: string;
        units: string;
        rules: OverviewRule[];
    }[];
}
/** A value by the direction the wind comes from: the dust rose of a station, with the possible sources around it. */
export declare class DirectionRoseWidgetComponent extends PlantWidgetBase<DirectionRoseSettings> {
    readonly center: {
        x: number;
        y: number;
        r: number;
    };
    protected defaults(): DirectionRoseSettings;
    private point;
    readonly facts: import("@angular/core").Signal<{
        label: string;
        value: string;
        units: string;
        tone: OverviewTone;
    }[]>;
    private readonly values;
    /** The scale ends at a round number: 4 rings. */
    private readonly top;
    readonly rings: import("@angular/core").Signal<{
        r: number;
        y: number;
        text: string;
    }[]>;
    readonly letters: import("@angular/core").Signal<{
        x: number;
        y: number;
        text: string;
    }[]>;
    readonly bars: import("@angular/core").Signal<{
        d: string;
        over: boolean;
        text: string;
    }[]>;
    readonly wind: import("@angular/core").Signal<string>;
    readonly places: import("@angular/core").Signal<{
        dot: {
            x: number;
            y: number;
        };
        text: {
            x: number;
            y: number;
        };
        label: string;
        tone: OverviewTone;
        anchor: string;
        shift: number;
    }[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<DirectionRoseWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DirectionRoseWidgetComponent, "st-direction-rose-widget", never, {}, {}, never, never, false, never>;
}
export {};
