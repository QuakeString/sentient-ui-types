import { ElementRef, OnDestroy, Renderer2, ViewContainerRef, WritableSignal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UtilsService } from '@core/services/utils.service';
import { NotificationWebsocketService } from '@core/ws/notification-websocket.service';
import { AlarmDetailsOpener, Notification } from '@shared/models/notification.models';
import { TbPopoverService } from '@shared/components/popover.service';
import { NotificationCountService } from './notification-count.service';
import * as i0 from "@angular/core";
/** One pop-up card. */
interface NotificationToast {
    id: string;
    /** null on the summary card of a burst. */
    notification: Notification | null;
    title: string;
    message: string;
    icon: string | null;
    iconColor: string | null;
    /** An active (not cleared) alarm: its severity colour, as in the bell list. */
    severityColor: string | null;
    /** Translation key of the active alarm's severity (the chip). */
    severityLabel: string | null;
    indeterminate: boolean;
    buttonLabel: string | null;
    link: string | null;
    /** 0 Critical and 1 Major alarm (they stay on top and keep their card in a burst), else 2. */
    rank: number;
    remaining: number;
    startedAt: number;
    timer: any;
    /** Its leave animation runs; removed when it ends. */
    leaving: WritableSignal<boolean>;
    /** Its enter animation is over: the row no longer clips (the shadow shows whole). */
    entered: WritableSignal<boolean>;
    enterTimer: any;
    /** Counts the starts of its time left: restarts the time-left line. */
    run: WritableSignal<number>;
}
/**
 * Desktop pop-up notifications: a card top right, under the app bar, for each
 * notification that arrives while the app is open. They leave on their own
 * after a few seconds; hovering the cards pauses that. Not on narrow screens
 * nor in the mobile app; the user turns them off in the bell popover (user
 * settings, `notificationToasts`).
 *
 * At most three cards show, newest on top. Nothing waits for a turn: what has
 * no room only raises the "+N more" count and stays unread in the bell. In a
 * burst one summary card with a live count stands in for the cards; active
 * Critical and Major alarms keep a card of their own above it.
 *
 * While a dashboard, a widget or an editor is expanded to fullscreen only
 * those alarms show, above it; the rest stays unread in the bell and does not
 * come up afterwards. The same on the single dashboard page (`alarmsOnly`),
 * which is a fullscreen dashboard without the app around it.
 *
 * The cards come from the bells' shared unread subscription
 * (NotificationCountService): a notification id not seen before. The first
 * list after signing in or reconnecting only marks what is already there.
 * That list holds the latest few, so alarms come over their own list too.
 */
export declare class NotificationToastsComponent implements OnDestroy {
    private notificationCount;
    private notificationWsService;
    private store;
    private breakpointObserver;
    private utils;
    private router;
    private popoverService;
    private renderer;
    private viewContainerRef;
    private elementRef;
    private overlayContainer;
    private alarmDetailsOpener;
    static readonly SHOW_MS = 6000;
    static readonly MAX_SHOWN = 3;
    /** Longest leave animation (ms); the card is removed after it even without animationend. */
    static readonly LEAVE_MS = 400;
    /** Older notifications (e.g. queued while offline) do not pop up. */
    static readonly FRESH_MS: number;
    /** A burst: more than BURST_COUNT notifications within BURST_WINDOW_MS. */
    static readonly BURST_COUNT = 10;
    static readonly BURST_WINDOW_MS: number;
    /** After a burst is closed by hand: quiet until nothing arrived for this long. */
    static readonly MUTE_QUIET_MS: number;
    /** Only Critical and Major alarms get a card here. */
    readonly alarmsOnly: import("@angular/core").InputSignal<boolean>;
    readonly showMs = 6000;
    /** The cards on screen, those leaving included, in their order on screen. */
    readonly toasts: WritableSignal<NotificationToast[]>;
    private readonly live;
    /** The notification list is open in place of the cards. */
    readonly listOpen: WritableSignal<boolean>;
    private readonly hovered;
    /** Something is expanded to fullscreen (tb-fullscreen). */
    private readonly fullscreen;
    readonly paused: import("@angular/core").Signal<boolean>;
    private readonly episode;
    /** Of those: the notifications that got a card, and the active alarms. */
    private readonly carded;
    private readonly alarms;
    /** The summary card of the running burst; its numbers stay as they are while it leaves. */
    private burst;
    readonly summaryCount: WritableSignal<number>;
    readonly summaryAlarms: WritableSignal<number>;
    readonly summaryTime: WritableSignal<number>;
    readonly summaryAlarmsKey: import("@angular/core").Signal<"notification.popup-summary-other-alarms" | "notification.popup-summary-alarms">;
    readonly more: import("@angular/core").Signal<number>;
    readonly canDismissAll: import("@angular/core").Signal<boolean>;
    private arrivals;
    private arrivedAt;
    /**
     * A burst was closed by hand: no cards until it is over (MUTE_QUIET_MS).
     * New Critical and Major alarms are never silenced: slow but steady
     * traffic can keep this on for hours.
     */
    private muted;
    private bursts;
    private readonly tracker;
    private readonly alarmTracker;
    /** Alarms handled already: each comes over both lists. */
    private readonly alarmsSeen;
    /** Where the notification list opens when no bell is on screen: the place of the cards. */
    private readonly listAnchor;
    private readonly detach;
    private readonly settingEnabled;
    private readonly desktop;
    private readonly mobileApp;
    readonly active: import("@angular/core").Signal<boolean>;
    private readonly subscription;
    private readonly alarmSubscription;
    private stopFollowing;
    constructor(notificationCount: NotificationCountService, notificationWsService: NotificationWebsocketService, store: Store<AppState>, breakpointObserver: BreakpointObserver, utils: UtilsService, router: Router, popoverService: TbPopoverService, renderer: Renderer2, viewContainerRef: ViewContainerRef, elementRef: ElementRef<HTMLElement>, overlayContainer: OverlayContainer, alarmDetailsOpener: AlarmDetailsOpener);
    ngOnDestroy(): void;
    /** Only new Critical and Major alarms get a card: in fullscreen, and after a burst was closed by hand. */
    private onlyAlarms;
    /** On a page that is shown, not one parked in the dashboard cache. */
    private onScreen;
    private onFullscreen;
    private onUnread;
    private onAlarms;
    /** The active alarms not handled yet, counted; returns the Critical and Major ones. */
    private newAlarms;
    /** The burst closed by hand is over once nothing arrived for a while. */
    private checkMuted;
    private arrive;
    private startBurst;
    private updateSummary;
    /**
     * Puts the new cards in their place: Critical, then Major alarms, then the
     * newest. Whatever is beyond the third leaves at once, for good.
     */
    private addCards;
    /** Takes cards away without an animation: others need their place. */
    private drop;
    private newToast;
    private toToast;
    /** Starts the time left of every card that does not run yet. */
    private schedule;
    /** Gives a card its full time again. */
    private restart;
    private stop;
    pause(): void;
    resume(): void;
    private hold;
    close(toast: NotificationToast): void;
    /** The next notification counts from zero again. */
    private startOver;
    animationEnd(toast: NotificationToast, event: AnimationEvent): void;
    private remove;
    private clear;
    /** Card or its button: read, then what the notification opens. */
    open(toast: NotificationToast, $event?: Event): void;
    dismiss(toast: NotificationToast, $event: Event): void;
    /** Clears the pop-ups only: the notifications stay unread. Alarms that arrive later still show. */
    dismissAll($event: Event): void;
    private closeAll;
    /** Opens the notification list: at a bell on screen, else in place of the cards. */
    openList($event?: Event): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<NotificationToastsComponent, [null, null, null, null, null, null, null, null, null, null, null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NotificationToastsComponent, "st-notification-toasts", never, { "alarmsOnly": { "alias": "alarmsOnly"; "required": false; "isSignal": true; }; }, {}, never, never, false, never>;
}
export {};
