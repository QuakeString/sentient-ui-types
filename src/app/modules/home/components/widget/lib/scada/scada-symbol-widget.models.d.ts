import type { ScadaSymbolObjectSettings } from '@home/components/widget/lib/scada/scada-symbol.models';
import { BackgroundSettings } from '@shared/models/widget-settings.models';
import { GetValueSettings } from '@shared/models/action-widget-settings.models';
/**
 * Whether the widget's device is online, and how an offline device shows: a
 * hatch, a warning icon, a dimmed symbol and an Offline hover, drawn by the
 * widget over any symbol. Symbols that draw their own offline look (they
 * have an `offlineOverlay` tag) only get the state.
 */
export interface ScadaDeviceStateSettings {
    /** Show the offline look. */
    enabled: boolean;
    /** Where the state comes from; absent = the device's server attribute `active`. */
    source?: GetValueSettings<boolean>;
    hatch: boolean;
    /** A colour, or a theme-aware {light, dark} pair. */
    hatchColor: any;
    hatchOpacity: number;
    /** Distance between hatch lines (px). */
    hatchSpacing: number;
    hatchWidth: number;
    icon: boolean;
    iconColor: any;
    dim: boolean;
    dimOpacity: number;
    /** Ignore writes (set value, operate) while offline. */
    blockWrites: boolean;
    /** Hover text while offline. */
    label: string;
}
/** The device's server attribute `active`, kept by the platform's device activity. */
export declare const defaultDeviceStateSource: () => GetValueSettings<boolean>;
export declare const scadaDeviceStateDefaultSettings: ScadaDeviceStateSettings;
export interface ScadaSymbolWidgetSettings {
    scadaSymbolUrl?: string;
    scadaSymbolContent?: string;
    simulated?: boolean;
    scadaSymbolObjectSettings: ScadaSymbolObjectSettings;
    background: BackgroundSettings;
    padding: string;
    rotation?: number;
    flipHorizontal?: boolean;
    flipVertical?: boolean;
    /** Device online/offline and its look (see ScadaDeviceStateSettings). */
    deviceState?: ScadaDeviceStateSettings;
}
export declare const scadaSymbolWidgetDefaultSettings: ScadaSymbolWidgetSettings;
