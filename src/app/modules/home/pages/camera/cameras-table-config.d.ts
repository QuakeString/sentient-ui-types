import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { EntityTableConfig } from '@home/models/entity/entities-table-config.models';
import { BaseData, HasId } from '@shared/models/base-data';
import { CameraService } from '@core/http/camera.service';
import { CameraInfo, CameraSettings } from '@shared/models/camera.models';
/** A row of the Cameras page: the camera with the id shape entity tables expect. */
export interface CameraRow extends BaseData<HasId> {
    deviceId: string;
    name: string;
    label?: string;
    customerId?: string;
    configuration: CameraInfo['configuration'];
    updatedTime?: number;
}
/**
 * Entities › Cameras: every device that has camera settings. "+" offers
 * Find cameras (scan the plant network) and Add camera (type the address).
 */
export declare class CamerasTableConfig extends EntityTableConfig<CameraRow> {
    private cameraService;
    private translate;
    private datePipe;
    private dialog;
    private router;
    readonly canCreate: boolean;
    settings: CameraSettings;
    constructor(cameraService: CameraService, translate: TranslateService, datePipe: DatePipe, dialog: MatDialog, router: Router, canCreate: boolean);
    private openSettings;
    private findCameras;
}
