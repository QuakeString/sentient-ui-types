import { OnDestroy, WritableSignal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UtilsService } from '@core/services/utils.service';
import { NotificationWebsocketService } from '@core/ws/notification-websocket.service';
import { AlarmDetailsOpener, Notification } from '@shared/models/notification.models';
import { NotificationCountService } from './notification-count.service';
import * as i0 from "@angular/core";
/** One pop-up card. */
interface NotificationToast {
    id: string;
    notification: Notification;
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
    /** Shown: its time left runs (paused while the cards are hovered). */
    shown: boolean;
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
 * after a few seconds; hovering the cards pauses that. At most three are
 * shown, newest on top; the rest wait behind a "+N more" chip that opens the
 * bell. Not on narrow screens nor in the mobile app; the user turns them off
 * in the bell popover (user settings, `notificationToasts`).
 *
 * The cards come from the bells' shared unread subscription
 * (NotificationCountService): a notification id not seen before. The first
 * list after signing in or reconnecting only marks what is already there.
 */
export declare class NotificationToastsComponent implements OnDestroy {
    private notificationCount;
    private notificationWsService;
    private store;
    private breakpointObserver;
    private utils;
    private router;
    private alarmDetailsOpener;
    static readonly SHOW_MS = 6000;
    static readonly MAX_SHOWN = 3;
    /** Longest leave animation (ms); the card is removed after it even without animationend. */
    static readonly LEAVE_MS = 400;
    /** Older notifications (e.g. queued while offline) do not pop up. */
    static readonly FRESH_MS: number;
    readonly showMs = 6000;
    private readonly toasts;
    readonly paused: WritableSignal<boolean>;
    private seen;
    private readonly detach;
    private readonly settingEnabled;
    private readonly desktop;
    private readonly mobileApp;
    readonly active: import("@angular/core").Signal<boolean>;
    /** The cards on screen: the newest three still showing, plus those leaving. */
    readonly visible: import("@angular/core").Signal<NotificationToast[]>;
    readonly more: import("@angular/core").Signal<number>;
    private readonly subscription;
    constructor(notificationCount: NotificationCountService, notificationWsService: NotificationWebsocketService, store: Store<AppState>, breakpointObserver: BreakpointObserver, utils: UtilsService, router: Router, alarmDetailsOpener: AlarmDetailsOpener);
    ngOnDestroy(): void;
    trackById(index: number, toast: NotificationToast): string;
    private onList;
    private toToast;
    /** Starts the time left of every card that just came on screen. */
    private schedule;
    pause(): void;
    resume(): void;
    close(toast: NotificationToast): void;
    animationEnd(toast: NotificationToast, event: AnimationEvent): void;
    private remove;
    private clear;
    /** Card or its button: read, then what the notification opens. */
    open(toast: NotificationToast, $event?: Event): void;
    dismiss(toast: NotificationToast, $event: Event): void;
    openBell(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<NotificationToastsComponent, [null, null, null, null, null, null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<NotificationToastsComponent, "st-notification-toasts", never, {}, {}, never, never, false, never>;
}
export {};
