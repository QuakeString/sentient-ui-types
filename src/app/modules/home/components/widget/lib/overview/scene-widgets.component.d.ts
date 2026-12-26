import { OverviewEntity, OverviewRule } from './overview.models';
import { Scene, SceneSettings, SceneWidgetBase } from './scene';
import * as i0 from "@angular/core";
export interface FlowChainSettings extends SceneSettings {
    steps: {
        icon: string;
        label: string;
        value: string;
        units: string;
    }[];
    /** The line moves while this key is above 0; empty: always. */
    flowKey: string;
    color: string;
}
/** A few steps joined by a moving line: sunlight, panels, inverters, grid. */
export declare class FlowChainWidgetComponent extends SceneWidgetBase<FlowChainSettings> {
    protected defaults(): FlowChainSettings;
    protected draw(scene: Scene, _entities: OverviewEntity[], group: OverviewEntity, s: FlowChainSettings): number;
    /** On a low card the values stand beside the icons. */
    private drawLow;
    static ɵfac: i0.ɵɵFactoryDeclaration<FlowChainWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FlowChainWidgetComponent, "st-flow-chain-widget", never, {}, {}, never, never, false, never>;
}
export interface SitePowerSettings extends SceneSettings {
    solarKey: string;
    loadKey: string;
    importKey: string;
    exportKey: string;
    /** Key of the single inverters; they are listed beside the building. */
    itemKey: string;
    units: string;
    decimals: number;
    /** Small text at the grid line, e.g. the export limit. */
    gridText: string;
}
/** Sun on the roof, what the site uses, and what the grid gives or takes. */
export declare class SitePowerWidgetComponent extends SceneWidgetBase<SitePowerSettings> {
    protected defaults(): SitePowerSettings;
    protected draw(scene: Scene, entities: OverviewEntity[], group: OverviewEntity, s: SitePowerSettings): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<SitePowerWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SitePowerWidgetComponent, "st-site-power-widget", never, {}, {}, never, never, false, never>;
}
export interface BatteryRacksSettings extends SceneSettings {
    socKey: string;
    /** Power of the rack; above 0 it gives power. */
    powerKey: string;
    ratedKey: string;
    units: string;
    /** Amber at or below this charge. */
    low: number;
    /** Text under a rack. */
    state: OverviewRule[];
    /** Line under the total, over all racks. */
    note: OverviewRule[];
}
/** Charge of every rack as cells, and the way to the grid. */
export declare class BatteryRacksWidgetComponent extends SceneWidgetBase<BatteryRacksSettings> {
    protected defaults(): BatteryRacksSettings;
    protected rules(s: BatteryRacksSettings): OverviewRule[];
    protected draw(scene: Scene, racks: OverviewEntity[], group: OverviewEntity, s: BatteryRacksSettings): number;
    /** The bus the other way round, so the dashes move towards the racks. */
    private back;
    static ɵfac: i0.ɵɵFactoryDeclaration<BatteryRacksWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BatteryRacksWidgetComponent, "st-battery-racks-widget", never, {}, {}, never, never, false, never>;
}
export interface PowerTreeSettings extends SceneSettings {
    /** Attribute with the panel of a feeder, and the panels' names. */
    groupKey: string;
    groups: {
        value: string;
        label: string;
    }[];
    powerKey: string;
    units: string;
    decimals: number;
    loadKey: string;
    loadText: string;
    loadWarn: number;
    pillLabel: string;
    pill: OverviewRule[];
    sourceLabel: string;
}
/** Single line of a distribution: incomer, busbar, panels, feeders. */
export declare class PowerTreeWidgetComponent extends SceneWidgetBase<PowerTreeSettings> {
    protected defaults(): PowerTreeSettings;
    protected rules(s: PowerTreeSettings): OverviewRule[];
    protected draw(scene: Scene, entities: OverviewEntity[], _group: OverviewEntity, s: PowerTreeSettings): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<PowerTreeWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PowerTreeWidgetComponent, "st-power-tree-widget", never, {}, {}, never, never, false, never>;
}
export interface BuildingZonesSettings extends SceneSettings {
    floorKey: string;
    floors: {
        value: string;
        label: string;
    }[];
    /** Name in the room; the unit's own name stands under its box. */
    zoneText: string;
    valueKey: string;
    units: string;
    decimals: number;
    setText: string;
    /** Colour of the room and the text at its right. */
    comfort: OverviewRule[];
    /** The fan turns and air flows while this key is on. */
    runningKey: string;
}
/** Floors of a building with their air handling units and rooms. */
export declare class BuildingZonesWidgetComponent extends SceneWidgetBase<BuildingZonesSettings> {
    protected defaults(): BuildingZonesSettings;
    protected rules(s: BuildingZonesSettings): OverviewRule[];
    protected draw(scene: Scene, entities: OverviewEntity[], _group: OverviewEntity, s: BuildingZonesSettings): number;
    /** Filter, coil and fan. */
    private unit;
    static ɵfac: i0.ɵɵFactoryDeclaration<BuildingZonesWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BuildingZonesWidgetComponent, "st-building-zones-widget", never, {}, {}, never, never, false, never>;
}
export interface GreenhouseSettings extends SceneSettings {
    temperatureKey: string;
    humidityKey: string;
    vpdKey: string;
    soilKey: string;
    ventKey: string;
    /** Light outside; at 0 it is night. */
    lightKey: string;
    zone: OverviewRule[];
}
/** Greenhouse bays with climate, vents, plants and soil. */
export declare class GreenhouseZonesWidgetComponent extends SceneWidgetBase<GreenhouseSettings> {
    protected defaults(): GreenhouseSettings;
    protected rules(s: GreenhouseSettings): OverviewRule[];
    protected draw(scene: Scene, zones: OverviewEntity[], group: OverviewEntity, s: GreenhouseSettings): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<GreenhouseZonesWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<GreenhouseZonesWidgetComponent, "st-greenhouse-zones-widget", never, {}, {}, never, never, false, never>;
}
export interface BalanceBandsSettings extends SceneSettings {
    inKey: string;
    usedKey: string;
    lostKey: string;
    units: string;
    decimals: number;
    inLabel: string;
    usedLabel: string;
    /** Text and colour of a zone's losses. */
    lost: OverviewRule[];
}
/** What went in, what was used and what was lost, as bands as wide as the amounts. */
export declare class BalanceBandsWidgetComponent extends SceneWidgetBase<BalanceBandsSettings> {
    protected defaults(): BalanceBandsSettings;
    protected rules(s: BalanceBandsSettings): OverviewRule[];
    protected draw(scene: Scene, zones: OverviewEntity[], group: OverviewEntity, s: BalanceBandsSettings): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<BalanceBandsWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BalanceBandsWidgetComponent, "st-balance-bands-widget", never, {}, {}, never, never, false, never>;
}
