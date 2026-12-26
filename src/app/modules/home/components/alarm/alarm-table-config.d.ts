import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { TimePageLink } from '@shared/models/page/page-link';
import { Observable } from 'rxjs';
import { PageData } from '@shared/models/page/page-data';
import { EntityId } from '@shared/models/id/entity-id';
import { AlarmInfo, AlarmsMode } from '@app/shared/models/alarm.models';
import { AlarmService } from '@app/core/http/alarm.service';
import { DialogService } from '@core/services/dialog.service';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { ChangeDetectorRef, ViewContainerRef } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { UtilsService } from '@core/services/utils.service';
import { AlarmFilterConfig } from '@shared/models/query/query.models';
import { EntityService } from '@core/http/entity.service';
import { RequestConfig } from '@core/http/http-utils';
export declare class AlarmTableConfig extends EntityTableConfig<AlarmInfo, TimePageLink> {
    private alarmService;
    private entityService;
    private dialogService;
    private translate;
    private datePipe;
    private dialog;
    private alarmsMode;
    entityId: EntityId;
    private defaultAlarmFilterConfig;
    private store;
    private viewContainerRef;
    private overlay;
    private cd;
    private utilsService;
    private authUser;
    alarmFilterConfig: AlarmFilterConfig;
    /** Same object per assignee, so st-user-avatar sees no change between checks. */
    private readonly assigneeAvatars;
    constructor(alarmService: AlarmService, entityService: EntityService, dialogService: DialogService, translate: TranslateService, datePipe: DatePipe, dialog: MatDialog, alarmsMode: AlarmsMode, entityId: EntityId, defaultAlarmFilterConfig: AlarmFilterConfig, store: Store<AppState>, viewContainerRef: ViewContainerRef, overlay: Overlay, cd: ChangeDetectorRef, utilsService: UtilsService, pageMode?: boolean);
    fetchAlarms(pageLink: TimePageLink, config?: RequestConfig): Observable<PageData<AlarmInfo>>;
    showAlarmDetails(entity: AlarmInfo): void;
    getAssigneeTemplate(entity: AlarmInfo): string;
    /** The assignee for st-user-avatar (photo, or initials), with the user id. */
    private assigneeAvatar;
    openAlarmAssigneePanel($event: Event, entity: AlarmInfo): void;
    ackAlarms($event: Event, alarms: Array<AlarmInfo>): void;
    clearAlarms($event: Event, alarms: Array<AlarmInfo>): void;
    deleteAlarms($event: Event, alarms: Array<AlarmInfo>): void;
}
