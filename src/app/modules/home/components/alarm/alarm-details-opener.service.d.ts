import { Injector } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { AppState } from '@core/core.state';
import { AlarmService } from '@core/http/alarm.service';
import { AlarmDetailsOpener } from '@shared/models/notification.models';
import * as i0 from "@angular/core";
/**
 * Opens an alarm's details dialog by id, for places outside the alarm table
 * (a notification card or pop-up, the command palette). Says so when the
 * alarm no longer exists.
 *
 * Provided in HomeModule, and the dialog is opened with that module's
 * injector: from the root injector the dialog (and its comment list) did not
 * get the shared module's pipes, failed to create (NG0201) and left only the
 * dimmed backdrop.
 */
export declare class AlarmDetailsOpenerService implements AlarmDetailsOpener {
    private dialog;
    private alarmService;
    private store;
    private translate;
    private injector;
    constructor(dialog: MatDialog, alarmService: AlarmService, store: Store<AppState>, translate: TranslateService, injector: Injector);
    open(alarmId: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<AlarmDetailsOpenerService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
