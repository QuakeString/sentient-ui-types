import { FleetMachine } from './condition-monitoring.models';
/** What the fleet cards say about a machine: its risk, or why it has none. */
export type MachineState = 'r3' | 'r2' | 'r1' | 'r0' | 'NOT_OPERATIONAL' | 'NO_SPECTRUM' | 'NOT_CONFIGURED' | 'none' | 'ROUTE' | 'BREAKDOWN';
/** Highest risk first; machines without a diagnosis last. */
export declare const MACHINE_STATES: MachineState[];
export declare const toNumber: (v: any) => number | null;
export declare const machineState: (m: FleetMachine) => MachineState;
/** One colour per state, in rings, tiles, the chart of faults and the table. */
export declare const stateHex: (s: MachineState, dark: boolean) => string;
/** The same as text: a darker shade of a bright colour on a light page, a lighter one of a deep colour on a dark page. */
export declare const readable: (color: string, dark?: boolean) => string;
export declare const machineScore: (m: FleetMachine) => number | null;
/** Change of the health score over the loaded trend; null without one. */
export declare const scoreChange: (m: FleetMachine) => number | null;
/** Highest risk first, then the lowest score. */
export declare const byRisk: (a: FleetMachine, b: FleetMachine) => number;
/** Critical within this many days counts as soon. */
export declare const SOON_DAYS = 30;
export declare const criticalSoon: (m: FleetMachine) => boolean;
