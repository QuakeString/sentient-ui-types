import { AfterViewInit, ChangeDetectorRef, ComponentRef, ElementRef, EventEmitter, Injector, OnChanges, OnDestroy, OnInit, Renderer2, SimpleChanges, TemplateRef, Type, ViewContainerRef } from '@angular/core';
import { Direction, Directionality } from '@angular/cdk/bidi';
import { CdkConnectedOverlay, ConnectedOverlayPositionChange, ConnectionPositionPair, NoopScrollStrategy } from '@angular/cdk/overlay';
import { Subject } from 'rxjs';
import { PopoverPlacement, PopoverPreferredPlacement } from '@shared/components/popover.models';
import { AnimationBuilder } from '@angular/animations';
import * as i0 from "@angular/core";
export type TbPopoverTrigger = 'click' | 'focus' | 'hover' | null;
export interface TbPopoverOrigin {
    elementRef: ElementRef<any>;
}
export declare class TbPopoverDirective implements OnChanges, OnDestroy, AfterViewInit {
    private elementRef;
    private hostView;
    private renderer;
    content?: string | TemplateRef<void>;
    context?: any | null;
    trigger?: TbPopoverTrigger;
    placement?: string | string[];
    origin?: ElementRef<HTMLElement>;
    visible?: boolean;
    showCloseButton: boolean;
    mouseEnterDelay?: number;
    mouseLeaveDelay?: number;
    overlayClassName?: string;
    overlayStyle?: {
        [klass: string]: any;
    };
    tbPopoverBackdrop: boolean;
    readonly visibleChange: EventEmitter<boolean>;
    component?: TbPopoverComponent;
    private readonly destroy$;
    private readonly triggerDisposables;
    private delayTimer?;
    private internalVisible;
    constructor(elementRef: ElementRef, hostView: ViewContainerRef, renderer: Renderer2);
    ngOnChanges(changes: SimpleChanges): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    show(): void;
    hide(): void;
    updatePosition(): void;
    private createComponent;
    private registerTriggers;
    private updatePropertiesByChanges;
    private updatePropertiesByKeys;
    private initProperties;
    private updateComponentValue;
    private delayEnterLeave;
    private removeTriggerListeners;
    private clearTogglingTimer;
    static ɵfac: i0.ɵɵFactoryDeclaration<TbPopoverDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<TbPopoverDirective, "[tb-popover]", ["tbPopover"], { "content": { "alias": "tbPopoverContent"; "required": false; }; "context": { "alias": "tbPopoverContext"; "required": false; }; "trigger": { "alias": "tbPopoverTrigger"; "required": false; }; "placement": { "alias": "tbPopoverPlacement"; "required": false; }; "origin": { "alias": "tbPopoverOrigin"; "required": false; }; "visible": { "alias": "tbPopoverVisible"; "required": false; }; "showCloseButton": { "alias": "tbPopoverShowCloseButton"; "required": false; }; "mouseEnterDelay": { "alias": "tbPopoverMouseEnterDelay"; "required": false; }; "mouseLeaveDelay": { "alias": "tbPopoverMouseLeaveDelay"; "required": false; }; "overlayClassName": { "alias": "tbPopoverOverlayClassName"; "required": false; }; "overlayStyle": { "alias": "tbPopoverOverlayStyle"; "required": false; }; "tbPopoverBackdrop": { "alias": "tbPopoverBackdrop"; "required": false; }; }, { "visibleChange": "tbPopoverVisibleChange"; }, never, never, false, never>;
}
export declare class TbPopoverComponent<T = any> implements OnDestroy, OnInit {
    cdr: ChangeDetectorRef;
    private renderer;
    private animationBuilder;
    private directionality;
    overlay: CdkConnectedOverlay;
    popoverRoot: ElementRef<HTMLElement>;
    popover: ElementRef<HTMLElement>;
    tbContent: string | TemplateRef<void> | null;
    tbComponent: Type<T> | null;
    tbComponentRef: ComponentRef<T> | null;
    tbComponentContext: any;
    tbComponentInjector: Injector | null;
    tbComponentStyle: {
        [klass: string]: any;
    };
    tbOverlayClassName: string;
    tbPopoverInnerStyle: {
        [klass: string]: any;
    };
    tbPopoverInnerContentStyle: {
        [klass: string]: any;
    };
    tbBackdrop: boolean;
    tbMouseEnterDelay?: number;
    tbMouseLeaveDelay?: number;
    tbHideOnClickOutside: boolean;
    tbShowCloseButton: boolean;
    /** When set, a button beside the close button calls it (help popovers: open in a separate window) and closes the popover. */
    tbPopOut: (() => void) | null;
    tbPopOutTooltip: string;
    tbModal: boolean;
    tbResizeable: boolean;
    tbAnimationState: string;
    tbHideStart: Subject<void>;
    tbVisibleChange: Subject<boolean>;
    tbAnimationDone: Subject<void>;
    tbComponentChange: Subject<ComponentRef<any>>;
    tbDestroy: Subject<void>;
    set tbVisible(value: boolean);
    get tbVisible(): boolean;
    visible: boolean;
    set tbHidden(value: boolean);
    get tbHidden(): boolean;
    hidden: boolean;
    lastIsIntersecting: boolean;
    set tbTrigger(value: TbPopoverTrigger);
    get tbTrigger(): TbPopoverTrigger;
    protected trigger: TbPopoverTrigger;
    set tbPlacement(value: PopoverPreferredPlacement);
    get hasBackdrop(): boolean;
    get backdropClass(): string;
    set tbOverlayStyle(value: {
        [klass: string]: any;
    });
    get tbOverlayStyle(): {
        [klass: string]: any;
    };
    preferredPlacement: PopoverPlacement;
    strictPosition: boolean;
    origin: TbPopoverOrigin;
    dir: Direction;
    classMap: {
        [klass: string]: any;
    };
    positions: ConnectionPositionPair[];
    scrollStrategy: NoopScrollStrategy;
    private parentScrollSubscription;
    private intersectionObserver;
    private _tbOverlayStyle;
    private readonly discardConfirm;
    private discardAsking;
    constructor(cdr: ChangeDetectorRef, renderer: Renderer2, animationBuilder: AnimationBuilder, directionality: Directionality);
    ngOnInit(): void;
    ngOnDestroy(): void;
    popOutButtonClick($event: Event): void;
    closeButtonClick($event: Event): void;
    onOverlayKeydown(event: KeyboardEvent): void;
    /**
     * Escape or × on an editor popover (one that stays open on a click outside)
     * whose form has changes asks "Discard changes?" first. Popovers that close
     * on a click outside keep closing at once.
     */
    hideAsking(): void;
    show(): void;
    hide(): void;
    updateByDirective(): void;
    resize(width: string, height: string, animationDurationMs?: number): void;
    private setSize;
    get resizeDirections(): string[];
    startResize(event: PointerEvent, dir: string): void;
    updatePosition(): void;
    onPositionChange(position: ConnectedOverlayPositionChange): void;
    /** The arrow sticks out of the popover on the side facing its trigger. */
    private arrowDetached;
    private arrowResize;
    /** Content that loads or grows after positioning can push the popover over its trigger. */
    private watchArrow;
    /**
     * Hides the arrow when the popover no longer sits beside its trigger: a
     * strict placement with too little room squeezes the overlay pane, the
     * popover overflows it over the trigger, and the arrow, still on the
     * popover's edge, ends up inside the popover away from the trigger.
     */
    private checkArrow;
    updateStyles(): void;
    setOverlayOrigin(origin: TbPopoverOrigin): void;
    onClickOutside(event: MouseEvent): void;
    onComponentChange(component: ComponentRef<any>): void;
    animationDone(): void;
    private isTopOverlay;
    private updateVisibilityByContent;
    private isEmpty;
    static ɵfac: i0.ɵɵFactoryDeclaration<TbPopoverComponent<any>, [null, null, null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TbPopoverComponent<any>, "tb-popover", ["tbPopoverComponent"], {}, {}, never, never, false, never>;
}
