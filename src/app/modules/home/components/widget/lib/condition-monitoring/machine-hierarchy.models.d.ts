import type { FleetFinding, HierarchyNode, HierarchySensor, MachineUrgency, OverviewMachine } from './condition-monitoring.models';
/** One line of the machine list; the hierarchy shows the same words. */
export interface MachineRow {
    machine: OverviewMachine;
    urgency: MachineUrgency;
    score: string;
    area: string;
    /** What is wrong, and the next step. */
    problem: string;
    step: string;
    /** "3.94 mm/s, zone C", with the level on a scale that has the repair limit at {@link LIMIT_AT} %. */
    level: string;
    bar: number | null;
    /** "Critical in 10 days", else how the level moves; under it the work order. */
    time: string;
    timeNote: string;
    /** Finding to raise a work order for, when the machine has none open. */
    finding: FleetFinding | null;
    /** Days to the critical limit, when the machine is on its way there. */
    criticalDays: number | null;
    pending: boolean;
    /** Watched without sensors: it has no level. */
    plain?: boolean;
    /** Its level is not judged: no vibration limits are set. */
    noLimits: boolean;
    color: string;
}
/** Where the repair limit is marked on the level's scale, %. */
export declare const LIMIT_AT = 62;
/** Colour of a machine's urgency, readable as text on the card. */
export declare const urgencyHex: (u: MachineUrgency, dark: boolean) => string;
/** What a level of the plant is. */
export type HierarchyKind = 'plant' | 'area' | 'system' | 'machine' | 'sensor';
export declare const HIERARCHY_ICONS: {
    [k in HierarchyKind]: string;
};
export interface TreeNode {
    /** Unique in the tree (a sensor can serve two machines). */
    key: string;
    id: string;
    entityType: string;
    kind: HierarchyKind;
    name: string;
    /** The asset's type as the tenant named it ("Area", "Line"); empty for the platform's default type. */
    type: string;
    parent: TreeNode | null;
    children: TreeNode[];
    /** Words the search looks in. */
    words: string[];
    sensor?: HierarchySensor;
    /** Machines at and below it (not for a sensor). */
    machines: string[];
}
/** "Fan NDE" of "Fan NDE H": the place without the direction. */
export declare const pointPlace: (point: string) => string;
/** A sensor as people on site call it: where it sits, else its label, else its name. */
export declare const sensorTitle: (s: HierarchySensor) => string;
/** The answer as a tree: groups first and then machines, each A to Z; sensors as the setup lists them. */
export declare const buildTree: (nodes: HierarchyNode[]) => TreeNode[];
export declare const flatten: (tops: TreeNode[]) => TreeNode[];
export declare const ancestors: (n: TreeNode) => TreeNode[];
export declare const urgencyRank: (u: MachineUrgency) => number;
/** The worst of these; "not measured" when there are none. */
export declare const worstUrgency: (us: MachineUrgency[]) => MachineUrgency;
export type HierarchyFilter = 'all' | 'findings' | 'none';
export interface TreeLine {
    node: TreeNode;
    depth: number;
    expandable: boolean;
    open: boolean;
}
export interface TreeView {
    query: string;
    filter: HierarchyFilter;
    /** Open branches, by key. */
    open: ReadonlySet<string>;
    /** Branches a search or filter opened and the user closed again. */
    shut: ReadonlySet<string>;
    urgency: (machineId: string) => MachineUrgency;
}
/** The lines on screen. A search shows what matches with the way to it and
 *  what it holds; a chip shows the machines it stands for with the way to them. */
export declare const treeLines: (tops: TreeNode[], v: TreeView) => TreeLine[];
