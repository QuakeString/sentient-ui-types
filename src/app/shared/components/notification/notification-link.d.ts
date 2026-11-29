import { Router } from '@angular/router';
import { Notification } from '@shared/models/notification.models';
/** Where a notification's action button goes: an app path or an outside URL. Null without a button. */
export declare function notificationActionLink(notification: Notification): string | null;
/** Opens a notification action link: in the app for a path, in a new tab otherwise. */
export declare function openNotificationLink(router: Router, link: string): void;
