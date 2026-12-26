import { NgZone } from '@angular/core';
import { Store } from '@ngrx/store';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { AppState } from '@core/core.state';
import { NotificationWebsocketService } from '@core/ws/notification-websocket.service';
import { Notification } from '@shared/models/notification.models';
import { UnreadUpdate } from './unread-tracker';
import * as i0 from "@angular/core";
/**
 * One unread subscription for every notification bell on screen.
 *
 * The bell is rendered in the app bar and in each dashboard toolbar, and
 * dashboards kept alive in the route cache keep their toolbar (and its bell)
 * while parked. They all share one websocket subscription: the latest unread
 * notifications (as many as the popover lists) with the unread count, pushed
 * again by the server on every change. It is open while at least one bell is
 * attached and the user is signed in, so the popover opens already filled and
 * stays live while open.
 */
export declare class NotificationCountService {
    private notificationWsService;
    private zone;
    private store;
    /** How many unread notifications the popover lists. */
    static readonly LATEST = 6;
    private countSubject;
    private notificationsSubject;
    private unreadSubject;
    private users;
    private authenticated;
    private subscriber;
    private subscriptions;
    readonly count$: Observable<number>;
    /** The latest unread notifications, live; the current list at once. */
    readonly notifications$: Observable<Notification[] | null>;
    /** The latest unread notifications with their count, live; null when signed out. */
    readonly unread$: Observable<UnreadUpdate | null>;
    /** How many unread alarms `alarms$` lists. */
    static readonly LATEST_ALARMS = 10;
    /**
     * The latest unread alarms, live: in a burst an alarm can leave the short
     * list above before it is ever pushed. Its own subscription, open only
     * while someone listens.
     */
    readonly alarms$: Observable<UnreadUpdate | null>;
    constructor(notificationWsService: NotificationWebsocketService, zone: NgZone, store: Store<AppState>);
    /** Requests to open the bell popover (the pop-up "+N more" chip). */
    readonly openRequests: Subject<{
        handled: boolean;
    }>;
    /** Opens the bell popover of the first bell on screen; false when there is none. */
    openBell(): boolean;
    /** Counter the popover updates while it is open. */
    get counter(): BehaviorSubject<number>;
    /** A bell is shown; call the returned function when it goes away. */
    attach(): () => void;
    private watchAlarms;
    private updates;
    private hold;
    private update;
    static ɵfac: i0.ɵɵFactoryDeclaration<NotificationCountService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
