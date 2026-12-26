import { Renderer2, ViewContainerRef } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TbPopoverService } from '@shared/components/popover.service';
/** Opens the unread notification list under `trigger`: the bell, or the place of the pop-ups. */
export declare const openNotificationList: (popoverService: TbPopoverService, trigger: Element, renderer: Renderer2, viewContainerRef: ViewContainerRef, counter: BehaviorSubject<number>, visibleFn?: (visible: boolean) => void, arrow?: boolean) => void;
