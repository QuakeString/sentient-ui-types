import type { Notification } from '@shared/models/notification.models';
/** The latest unread notifications (newest first) with the count of all unread ones. */
export interface UnreadUpdate {
    notifications: Notification[];
    total: number;
}
/** What is new in an unread update. */
export interface UnreadArrivals {
    /** The new notifications the list shows, newest first. */
    fresh: Notification[];
    /** How many arrived: also those the short list no longer holds. */
    arrived: number;
}
/**
 * Tells what arrived from one unread update to the next. The list holds the
 * latest few only, so in a burst most arrivals show up in the count alone. A
 * count that falls (read here, in another tab, or all at once) is no arrival,
 * nor are the older notifications that move up into the list then.
 */
export declare class UnreadTracker {
    /** A lower count this soon after an arrival, with nothing seen to be read, is a late update (ms). */
    static readonly SETTLE_MS = 2000;
    private seen;
    private previous;
    private total;
    private newest;
    private arrivedAt;
    private readonly limit;
    private readonly freshMs;
    /**
     * @param limit how many notifications the list holds at most
     * @param freshMs older notifications (e.g. queued while offline) are no arrivals
     */
    constructor(limit: number, freshMs: number);
    /** The next update is a fresh start: it only marks what is already there. */
    reset(): void;
    knows(id: string): boolean;
    next({ notifications: list, total }: UnreadUpdate, now?: number): UnreadArrivals;
    /** Something of the last list is gone, though it would still have its place in this one. */
    private someRead;
}
