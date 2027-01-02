import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { CameraService } from '@core/http/camera.service';
import { CamerasTableConfig } from './cameras-table-config';
import * as i0 from "@angular/core";
export declare class CamerasTableConfigResolver {
    private cameraService;
    private translate;
    private datePipe;
    private dialog;
    private router;
    private store;
    constructor(cameraService: CameraService, translate: TranslateService, datePipe: DatePipe, dialog: MatDialog, router: Router, store: Store<AppState>);
    resolve(): CamerasTableConfig;
    static ɵfac: i0.ɵɵFactoryDeclaration<CamerasTableConfigResolver, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
