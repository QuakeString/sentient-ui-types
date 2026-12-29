import type { OverviewMachine } from './condition-monitoring.models';
/** The mean health of some machines. */
export interface PlantHealth {
    /** Now, rounded; null when no machine has a score that says something. */
    now: number | null;
    /** Against the first day of the period; null without one. */
    change: number | null;
    /** Machines left out because nothing about them is judged. */
    leftOut: number;
}
/** Mean health of the machines on day `i` of the loaded period. */
export declare const healthOfDay: (machines: OverviewMachine[], i: number) => number | null;
/** The one mean behind plant, area and hierarchy. */
export declare const plantHealth: (machines: OverviewMachine[]) => PlantHealth;
