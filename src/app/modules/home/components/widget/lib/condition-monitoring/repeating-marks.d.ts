import { FleetMachine } from './condition-monitoring.models';
/** What can print a mark into the web once per turn. */
export interface MarkSource {
    id: string;
    kind: 'roll' | 'loop';
    name: string;
    area: string;
    /** Roll diameter, mm. */
    diameterMm?: number;
    /** Way round, mm. */
    lengthMm: number;
    /** Speed of the web here, m/min. */
    speed: number | null;
    /** Distance of its marks at the end of the machine: the web gets longer while it is pulled from roll to roll, mm. */
    atEndMm: number;
    /** Turns per second at the usual speed of the web. */
    hz: number | null;
    /** The roll, or the first roll the wire or felt runs over. */
    machine: FleetMachine;
}
/** A source measured against the distance between two marks. */
export interface MarkMatch extends MarkSource {
    /** Marks on one turn. */
    perTurn: number;
    /** How far the distance is from what this source would print, %. */
    deviation: number;
}
/** Every roll with a diameter, and each wire or felt once. */
export declare const markSources: (machines: FleetMachine[], area: (m: FleetMachine) => string) => MarkSource[];
/** The sources by how well they explain marks `distanceMm` apart. One mark per
 *  turn goes before several, because a roll seldom has equal marks around it. */
export declare const markMatches: (sources: MarkSource[], distanceMm: number) => MarkMatch[];
/** The sources within the tolerance, one mark per turn first. */
export declare const fitting: (matches: MarkMatch[], tolerance: number) => MarkMatch[];
