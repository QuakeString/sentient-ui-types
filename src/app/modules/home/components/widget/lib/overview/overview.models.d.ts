import { WidgetContext } from '@home/models/widget-component.models';
import { EntityType } from '@shared/models/entity-type.models';
/** Colour meaning of a pill or a line of text; red and amber only for trouble. */
export type OverviewTone = 'good' | 'info' | 'warn' | 'bad' | 'idle' | '';
export type OverviewRuleOp = 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'set' | 'unset';
/** One line of a rule list: when `key` compares, show `text` in `tone`. A rule
 *  without a key always applies (put it last). The first match wins. */
export interface OverviewRule {
    key?: string;
    op?: OverviewRuleOp;
    value?: string | number | boolean;
    text?: string;
    tone?: OverviewTone;
}
export interface OverviewText {
    text: string;
    tone: OverviewTone;
}
export interface OverviewSeriesPoint {
    ts: number;
    value: number;
}
/** Everything the widget's data source delivers for one device or asset. */
export interface OverviewEntity {
    id: string;
    entityType: EntityType;
    name: string;
    label: string;
    /** What a card calls it: an asset's label (asset names carry the site, to be unique), a device's name. */
    title: string;
    values: {
        [key: string]: any;
    };
    decimals: {
        [key: string]: number;
    };
    series: {
        [key: string]: OverviewSeriesPoint[];
    };
    /** The same points as they came, for keys that carry a word ("RUNNING"). */
    states: {
        [key: string]: {
            ts: number;
            value: any;
        }[];
    };
    colors: {
        [key: string]: string;
    };
}
/** A value handed to a drawing: the symbol's behaviour `id` follows `key`. */
export interface OverviewSymbolValue {
    id: string;
    key: string;
}
export interface OverviewSymbolProperty {
    id: string;
    value: any;
}
export declare const numeric: (value: any) => number | null;
/** Telemetry arrives as text: "true", "12.5" and "" become what they mean. */
export declare const typedValue: (value: any) => any;
export declare const isOn: (value: any) => boolean;
/** The widget's data, one entry per entity, by name: "Pump 2" before "Pump 10". */
export declare const readEntities: (ctx: WidgetContext) => OverviewEntity[];
export declare class OverviewFormat {
    private readonly locale;
    constructor(ctx: WidgetContext);
    number(value: any, decimals?: number): string;
    /** Fills `${key}`, `${key:decimals}`, `${key:id}` (a number that is a name: no separators), `${entityName}` and `${entityLabel}`. */
    text(template: string, entity: OverviewEntity | null): string;
    /** A setting that may take `${key}`s of the entity; empty while one of them has no value. */
    filled(value: any, entity: OverviewEntity | null): any;
    /** Like `text` over all entities: `${list:key}` "1, 2, 0", `${sum:key}`,
     *  `${max:key}`, `${on:key}` (how many are on) and `${count}`. */
    textAll(template: string, entities: OverviewEntity[]): string;
    rule(rules: OverviewRule[], entity: OverviewEntity | null): OverviewText | null;
}
/** Series colours, in the order the dashboards use them. */
export declare const overviewPalette: string[];
/** Colour of a bar or a drawn part for a tone; set in overview-widgets.scss. */
export declare const toneFill: (tone: OverviewTone, normal?: string) => string;
/** Share of `max` in percent, kept between 0 and 100. */
export declare const share: (value: any, max: any) => number;
/** All entities as one: each key with its first known value, and over the list
 *  `sum_key`, `max_key`, `min_key`, `avg_key`, `on_key` (how many are on),
 *  `count`, and with `rules` how many are `good`, `info`, `warn`, `bad`, `idle`. */
export declare const groupEntity: (entities: OverviewEntity[], format: OverviewFormat, rules?: OverviewRule[]) => OverviewEntity;
/** A second batch number of a record page: `key` is the batch number of other records, `from` the key that names it in the records found before. */
export interface OverviewBatchLink {
    key: string;
    from: string;
}
/**
 * The batch number of each batch key: the chosen one, or the last that every device has finished,
 * then those the records name themselves (a bundle names its billet, the billet its heat).
 */
export declare const batchNumbers: (entities: OverviewEntity[], batchKey: string, chosen: number | null, links?: OverviewBatchLink[]) => Map<string, number>;
/** Each device with the values it wrote for one batch: the chosen one, or the last that every device has finished. */
export declare const batchRecord: (entities: OverviewEntity[], batchKey: string, chosen: number | null, links?: OverviewBatchLink[]) => OverviewEntity[];
/** Values of a drawing's behaviours, by behaviour id. */
export declare const symbolValues: (map: OverviewSymbolValue[], entity: OverviewEntity) => {
    [id: string]: any;
};
export declare const symbolProperties: (list: OverviewSymbolProperty[]) => {
    [id: string]: any;
};
/** Opens a dashboard page on the entity; `state` is the page's name or id. */
export declare const openEntityState: (ctx: WidgetContext, state: string, entity: OverviewEntity, more?: {
    [param: string]: any;
}) => void;
