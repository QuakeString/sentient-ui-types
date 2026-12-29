import { WidgetContext } from '@home/models/widget-component.models';
import { EntityId } from '@shared/models/id/entity-id';
import { FleetFinding, MachineUrgency, OverviewMachine } from './condition-monitoring.models';
import { HierarchyFilter, MachineRow, TreeLine, TreeNode } from './machine-hierarchy.models';
import * as i0 from "@angular/core";
/** What a click asks of the dashboard. */
export type HierarchyMachine = Pick<OverviewMachine, 'entityType' | 'id' | 'name' | 'label'>;
interface Figure {
    label: string;
    value: string;
    unit?: string;
    color?: string | null;
}
interface ContentLine {
    node: TreeNode;
    urgency: MachineUrgency | null;
    color: string;
    meta: string;
    problem: string;
    note: string;
    score: string;
}
interface AxisLevel {
    label: string;
    value: string;
    bar: number | null;
    color: string;
    /** A new state that has not lasted long enough yet, beside the confirmed one. */
    pending: string;
}
/** The plant as a tree on the left (plant, areas and systems at any depth,
 *  machines, sensors) and what is selected in it on the right. The machines'
 *  words and colours are the machine list's own. */
export declare class MachineHierarchyComponent {
    readonly ctx: import("@angular/core").InputSignal<WidgetContext>;
    readonly root: import("@angular/core").InputSignal<EntityId>;
    /** The machine list's lines, by machine. */
    readonly rows: import("@angular/core").InputSignal<ReadonlyMap<string, MachineRow>>;
    readonly dark: import("@angular/core").InputSignal<boolean>;
    /** Findings a work order is being raised for. */
    readonly creating: import("@angular/core").InputSignal<ReadonlySet<string>>;
    readonly canSetUp: import("@angular/core").InputSignal<boolean>;
    readonly canOpenMachine: import("@angular/core").InputSignal<boolean>;
    readonly openMachine: import("@angular/core").OutputEmitterRef<HierarchyMachine>;
    readonly openSetup: import("@angular/core").OutputEmitterRef<HierarchyMachine>;
    readonly openSensor: import("@angular/core").OutputEmitterRef<{
        id: string;
        name: string;
    }>;
    readonly openOrder: import("@angular/core").OutputEmitterRef<{
        machine: HierarchyMachine;
        orderId: string;
    }>;
    readonly createOrder: import("@angular/core").OutputEmitterRef<FleetFinding>;
    readonly icons: {
        area: string;
        system: string;
        machine: string;
        sensor: string;
        plant: string;
    };
    readonly limitAt = 62;
    readonly filters: {
        value: HierarchyFilter;
        label: string;
    }[];
    readonly query: import("@angular/core").WritableSignal<string>;
    readonly filter: import("@angular/core").WritableSignal<HierarchyFilter>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string>;
    readonly truncated: import("@angular/core").WritableSignal<boolean>;
    /** On a narrow card: the details are shown instead of the tree. */
    readonly onDetails: import("@angular/core").WritableSignal<boolean>;
    readonly showAll: import("@angular/core").WritableSignal<boolean>;
    /** Counts what the user opened and closed: only that moves, not a search or new data. */
    readonly toggled: import("@angular/core").WritableSignal<number>;
    /** How far down the details start, so that they are next to the line picked in a long tree. */
    readonly offset: import("@angular/core").WritableSignal<number>;
    private readonly nodes;
    /** Null until the first tree is in. */
    private readonly opened;
    private readonly shut;
    private readonly selectedKey;
    /** The line the arrow keys are on. */
    readonly focusKey: import("@angular/core").WritableSignal<string>;
    /** Sensors of the machines that were opened. */
    private readonly sensors;
    private readonly sensorsFailed;
    private readonly health;
    private readonly live;
    private readonly now;
    readonly tops: import("@angular/core").Signal<TreeNode[]>;
    private readonly all;
    /** Asked again only when the machines or their urgency changed. */
    private readonly urgencies;
    readonly lines: import("@angular/core").Signal<TreeLine[]>;
    readonly selected: import("@angular/core").Signal<TreeNode>;
    readonly path: import("@angular/core").Signal<TreeNode[]>;
    readonly allOpen: import("@angular/core").Signal<boolean>;
    readonly machineRow: import("@angular/core").Signal<MachineRow>;
    private readonly translate;
    private readonly injector;
    private readonly host;
    private readonly tree;
    private readonly details;
    private readonly api;
    private readonly rootKey;
    constructor();
    /** Null while a sensor's readings are being asked for, and for an area without machines. */
    urgency(n: TreeNode): MachineUrgency | null;
    color(u: MachineUrgency | null): string;
    urgencyText(u: MachineUrgency | null): string;
    toggle(line: TreeLine): void;
    toggleAll(): void;
    search(text: string): void;
    setFilter(f: HierarchyFilter): void;
    /** Shows an item's details; from the path or the contents, also its place in the tree. */
    select(n: TreeNode, reveal?: boolean): void;
    /** Narrow card: from the details back to the tree. */
    back(): void;
    isTabStop(line: TreeLine, first: boolean): boolean;
    keydown(event: KeyboardEvent, line: TreeLine): void;
    /** "Area, 3 machines, 8 sensors". */
    readonly subtitle: import("@angular/core").Signal<string>;
    readonly figures: import("@angular/core").Signal<Figure[]>;
    /** Machines of the selected level that the average health leaves out, in words. */
    readonly notIncluded: import("@angular/core").Signal<string>;
    /** What the selected level holds, the worst first. */
    readonly contents: import("@angular/core").Signal<ContentLine[]>;
    readonly shownContents: import("@angular/core").Signal<ContentLine[]>;
    readonly contentsTitle: import("@angular/core").Signal<"setup-sensors" | "mh-contents">;
    /** The finding on the selected sensor. */
    readonly sensorFinding: import("@angular/core").Signal<{
        problem: string;
        step: string;
    }>;
    readonly sensorOffline: import("@angular/core").Signal<boolean>;
    /** The selected sensor's vibration per direction, with the machine's own repair limit. */
    readonly axisLevels: import("@angular/core").Signal<AxisLevel[]>;
    readonly repairLimit: import("@angular/core").Signal<number>;
    readonly limitText: import("@angular/core").Signal<string>;
    /** Why the selected sensor shows no vibration. */
    readonly noLevels: import("@angular/core").Signal<{
        text: string;
        hint: string;
    }>;
    machineIcon(n: TreeNode): string;
    typeText(n: TreeNode): string;
    /** "WO-1 · In progress". */
    orderText(m: OverviewMachine): string;
    private contentLine;
    private sensorFigures;
    private criticalText;
    /** A machine's own sensors; all those of an area. */
    private sensorCount;
    private allSensors;
    private statusOf;
    private valueOf;
    private isOffline;
    private stopped;
    private findingOn;
    /** The machine's own urgency where its finding is; else what the readings say. */
    private sensorUrgency;
    /** "Normal · pending: Warning since 09:41". */
    private pendingText;
    private pointUrgency;
    private loadSensors;
    /** The sensor's connection and readings over the websocket. */
    private follow;
    /** The first tree is in: as it was left, else the plant and, when it is small, its areas. */
    private start;
    /** What "expand all" opens. */
    private branches;
    private focusLine;
    /** Puts the details beside the part of a long tree that is on screen. */
    private place;
    private ago;
    private t;
    static ɵfac: i0.ɵɵFactoryDeclaration<MachineHierarchyComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MachineHierarchyComponent, "st-machine-hierarchy", never, { "ctx": { "alias": "ctx"; "required": true; "isSignal": true; }; "root": { "alias": "root"; "required": false; "isSignal": true; }; "rows": { "alias": "rows"; "required": true; "isSignal": true; }; "dark": { "alias": "dark"; "required": false; "isSignal": true; }; "creating": { "alias": "creating"; "required": false; "isSignal": true; }; "canSetUp": { "alias": "canSetUp"; "required": false; "isSignal": true; }; "canOpenMachine": { "alias": "canOpenMachine"; "required": false; "isSignal": true; }; }, { "openMachine": "openMachine"; "openSetup": "openSetup"; "openSensor": "openSensor"; "openOrder": "openOrder"; "createOrder": "createOrder"; }, never, never, false, never>;
}
export {};
