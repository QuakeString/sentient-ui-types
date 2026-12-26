import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewRule, OverviewSymbolProperty, OverviewSymbolValue } from './overview.models';
import * as i0 from "@angular/core";
export interface EquipmentCardSettings {
    /** Image link of the SCADA symbol that is drawn. */
    symbol: string;
    symbolValues: OverviewSymbolValue[];
    symbolProperties: OverviewSymbolProperty[];
    /** Picture beside the figures, above them, or above several figures, bars and lines. */
    layout: 'beside' | 'above' | 'stacked';
    /** Small text after the title. */
    subtitle: string;
    /** Replaces the small text when a rule matches, e.g. an area's name for its code. */
    subtitleRules: OverviewRule[];
    /** Pill in the title row. */
    status: OverviewRule[];
    /** The big figure. */
    value: string;
    valueUnits: string;
    /** Label and value lines (picture beside). */
    rows: {
        label: string;
        text: string;
    }[];
    /** Bar next to the big figure (picture above). */
    barKey: string;
    barMax: number;
    barText: string;
    /** Stacked: figures side by side, each may have a bar under it. */
    figures: {
        label: string;
        value: string;
        units: string;
        barKey: string;
        barMax: number;
        rules: OverviewRule[];
    }[];
    footerLeft: string;
    /** Replaces the left footer text when a rule matches. */
    footerLeftRules: OverviewRule[];
    footerRight: string;
    /** Pill at the right of the footer. */
    footerStatus: OverviewRule[];
    /** Dashboard page a click opens. */
    targetState: string;
}
/** One machine, tank or meter: its drawing with live values, the figure that
 *  matters most, a few facts and its state. */
export declare class EquipmentCardWidgetComponent extends OverviewWidgetBase<EquipmentCardSettings> {
    readonly fallbackSymbol: string;
    protected defaults(): EquipmentCardSettings;
    /** The drawing and its properties may come from the entity: `${key}` in them is filled in. */
    readonly symbol: import("@angular/core").Signal<any>;
    readonly properties: import("@angular/core").Signal<{
        [id: string]: any;
    }>;
    readonly view: import("@angular/core").Signal<{
        entity: import("./overview.models").OverviewEntity;
        above: boolean;
        stacked: boolean;
        values: {
            [id: string]: any;
        };
        subtitle: string;
        status: import("./overview.models").OverviewText;
        value: string;
        units: string;
        rows: {
            label: string;
            text: string;
        }[];
        figures: {
            label: string;
            value: string;
            units: string;
            bar: number;
            color: string;
        }[];
        bar: number;
        over: boolean;
        barText: string;
        footerLeft: import("./overview.models").OverviewText;
        footerRight: string;
        footerStatus: import("./overview.models").OverviewText;
    }>;
    private filled;
    get canOpen(): boolean;
    open(event: Event): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<EquipmentCardWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EquipmentCardWidgetComponent, "st-equipment-card-widget", never, {}, {}, never, never, false, never>;
}
