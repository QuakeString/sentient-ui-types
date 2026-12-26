/** The faults by area as a round chart: areas inside, machines outside in the
 *  colour of their risk, and beside it each machine with its fault on a line
 *  of its own. Worked out here, in pixels, so that no two names overlap. */
export interface SunMachine {
    id: string;
    name: string;
    area: string;
    /** What is wrong, or the state it is in; and without the place, for a narrow card. */
    text: string;
    short: string;
    finding: boolean;
    color: string;
}
export interface SunSlice {
    machine: SunMachine;
    d: string;
}
export interface SunArea {
    name: string;
    d: string;
    /** Lines of the name, when it fits in its part. */
    lines: {
        text: string;
        x: number;
        y: number;
    }[];
}
export interface SunLabel {
    machine: SunMachine;
    line: string;
    x: number;
    anchor: 'start' | 'end';
    rows: {
        text: string;
        y: number;
        name: boolean;
    }[];
}
export interface SunLayout {
    width: number;
    height: number;
    areas: SunArea[];
    slices: SunSlice[];
    labels: SunLabel[];
    /** Border of a part, px: none where the parts are too thin for one. */
    gap: number;
    /** Size of the areas' names, px. */
    areaFont: number;
    /** Machines without their name beside the chart. */
    unnamed: number;
}
export type Measure = (text: string, bold: boolean) => number;
/** `text` in at most `most` lines of `width`, the last one cut with "…". */
export declare const wrapText: (text: string, width: number, measure: (t: string) => number, most?: number) => string[];
export declare const layoutSunburst: (machines: SunMachine[], width: number, measure: Measure) => SunLayout | null;
