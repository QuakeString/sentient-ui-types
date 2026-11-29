import * as i0 from "@angular/core";
import * as i1 from "@home/components/notification/notification-bell.component";
import * as i2 from "@home/components/notification/show-notification-popover.component";
import * as i3 from "@home/components/notification/notification-toasts.component";
import * as i4 from "@angular/common";
import * as i5 from "@shared/shared.module";
/** The notification bell: used by the app bar (HomeModule) and the dashboard toolbar (HomeComponentsModule).
 *  Also the desktop pop-up notifications (HomeModule). */
export declare class NotificationBellModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<NotificationBellModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NotificationBellModule, [typeof i1.NotificationBellComponent, typeof i2.ShowNotificationPopoverComponent, typeof i3.NotificationToastsComponent], [typeof i4.CommonModule, typeof i5.SharedModule], [typeof i1.NotificationBellComponent, typeof i3.NotificationToastsComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NotificationBellModule>;
}
