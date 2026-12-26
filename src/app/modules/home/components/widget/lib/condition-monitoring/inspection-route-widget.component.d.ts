import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { OnDestroy, OnInit, WritableSignal } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { FleetMachine } from './condition-monitoring.models';
import { CheckType, EntityRef, InspectionCheck, InspectionRoute, InspectionTexts, Repeat, RouteStop, Schedule } from './inspection.models';
import { PickedPerson } from './work-order-person.component';
import * as i0 from "@angular/core";
export type InspectionRoutePart = 'route' | 'machines';
/** Limits as typed: "7," is not a number yet. */
interface TypedLimits {
    min: string;
    max: string;
}
/** The route being set up, shared by the two cards of its page. */
export declare class RouteDraft {
    private ctx;
    readonly id: string | null;
    private root;
    private key;
    private texts;
    private static readonly drafts;
    /** As it was read; null for a new one. */
    readonly saved: WritableSignal<InspectionRoute>;
    readonly ready: WritableSignal<boolean>;
    readonly error: WritableSignal<string>;
    readonly busy: WritableSignal<boolean>;
    readonly dirty: WritableSignal<boolean>;
    readonly name: WritableSignal<string>;
    readonly area: WritableSignal<EntityRef>;
    readonly schedule: WritableSignal<Schedule>;
    readonly hours: WritableSignal<string>;
    readonly assignee: WritableSignal<{
        id: string;
        name: string;
    }>;
    readonly team: WritableSignal<string>;
    readonly notify: WritableSignal<{
        id: string;
        name: string;
    }[]>;
    readonly enabled: WritableSignal<boolean>;
    readonly stops: WritableSignal<RouteStop[]>;
    /** Limits that are being typed, by machine and check. */
    readonly typed: WritableSignal<{
        [at: string]: TypedLimits;
    }>;
    readonly machines: WritableSignal<FleetMachine[]>;
    readonly areas: import("@angular/core").Signal<(EntityRef & {
        name: string;
    })[]>;
    /** What keeps the route from being saved, as a text key. */
    readonly problem: import("@angular/core").Signal<"" | "need-name" | "need-limits" | "need-area" | "need-days" | "need-time" | "need-hours" | "need-machine" | "need-check">;
    private users;
    private readonly api;
    private constructor();
    static of(ctx: WidgetContext, id: string | null, root: (EntityRef & {
        name: string;
    }) | null, texts: InspectionTexts): RouteDraft;
    release(): void;
    load(): void;
    /** A change by the user. */
    change(by: () => void): void;
    setLimit(stop: RouteStop, c: InspectionCheck, which: 'min' | 'max', text: string): void;
    limit(stop: RouteStop, c: InspectionCheck, which: 'min' | 'max'): string;
    limitWrong(stop: RouteStop, c: InspectionCheck): boolean;
    setCheck(stop: RouteStop, old: InspectionCheck, by: InspectionCheck): void;
    setChecks(stop: RouteStop, checks: InspectionCheck[]): void;
    forget(stop: RouteStop, c: InspectionCheck): void;
    save(done: (r: InspectionRoute) => void): void;
    remove(done: () => void): void;
    private at;
    private limitText;
    private show;
}
/** An id for the screen only: the server gives a new check its own. */
export declare const newCheckId: () => string;
/** Setting up an inspection route, one part per card: the route itself, and
 *  its machines in walking order with the checks at each one. */
export declare class InspectionRouteWidgetComponent implements OnInit, OnDestroy {
    ctx: WidgetContext;
    part: InspectionRoutePart;
    draft: RouteDraft;
    readonly widgetComponent: WidgetComponent;
    readonly texts: InspectionTexts;
    readonly repeats: Repeat[];
    readonly types: CheckType[];
    readonly weekDays: number[];
    readonly monthDays: number[];
    /** The machine whose checks are shown. */
    readonly open: WritableSignal<string>;
    readonly zone: string;
    private readonly dialog;
    private readonly dialogs;
    private readonly appStore;
    private readonly translate;
    private stopAsking;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    setter<T>(field: WritableSignal<T>, value: T): () => void;
    setArea(id: string): void;
    setRepeat(repeat: Repeat): void;
    setTime(i: number, time: string): void;
    addTime(): void;
    removeTime(i: number): void;
    toggleDay(d: number): void;
    setDays(days: number[]): void;
    setAssignee(p: PickedPerson): void;
    addNotify(p: PickedPerson): void;
    removeNotify(id: string): void;
    toggle(s: RouteStop): void;
    addMachines(): void;
    /** A machine with a sensor that measures temperature: nobody has to read it off. */
    private useSensor;
    removeMachine(s: RouteStop): void;
    up(i: number): void;
    drop(e: CdkDragDrop<RouteStop[]>): void;
    setType(s: RouteStop, c: InspectionCheck, type: CheckType): void;
    setAnswer(s: RouteStop, c: InspectionCheck, which: 'normal' | 'abnormal', text: string): void;
    removeCheck(s: RouteStop, c: InspectionCheck): void;
    /** Adds a check, or changes one with all it has. */
    editCheck(s: RouteStop, c?: InspectionCheck): void;
    /** The other machines get the same checks. A value of a sensor belongs to its machine and is left out. */
    copyChecks(from: RouteStop): void;
    print(): void;
    save(): void;
    cancel(): void;
    remove(): void;
    private move;
    private toast;
    static ɵfac: i0.ɵɵFactoryDeclaration<InspectionRouteWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<InspectionRouteWidgetComponent, "st-inspection-route-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
