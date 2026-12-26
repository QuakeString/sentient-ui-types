import { Notification } from '@shared/models/notification.models';
/** An alarm that is not cleared: shown in its severity colour. */
export declare const isActiveAlarm: (notification: Notification) => boolean;
/**
 * Rank of an active Critical (0) or Major (1) alarm, which keeps its own card
 * during a burst; 2 for everything else.
 */
export declare const notificationRank: (notification: Notification) => number;
