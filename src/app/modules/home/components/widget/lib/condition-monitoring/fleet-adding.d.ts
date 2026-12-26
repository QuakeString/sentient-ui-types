import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '@core/core.state';
import { PermissionService } from '@core/services/permission.service';
import { WidgetContext } from '@home/models/widget-component.models';
import { FleetMachine } from './condition-monitoring.models';
/** Adding machines from a card that lists them: one by one, or many from a CSV. */
export declare class FleetAdding {
    private ctx;
    private dialog;
    private store;
    private destroy$;
    private openSetup;
    /** The user may create assets: the card offers to add machines. */
    readonly canAdd: import("@angular/core").WritableSignal<boolean>;
    /** The user may change a machine's setup. */
    readonly canSetUp: import("@angular/core").WritableSignal<boolean>;
    constructor(ctx: WidgetContext, dialog: MatDialog, permissions: PermissionService, store: Store<AppState>, destroy$: Observable<void>, openSetup: (m: Pick<FleetMachine, 'entityType' | 'id' | 'name' | 'label'>) => void);
    /** The plant the card shows, when it shows one. */
    private get plant();
    addMachine(): void;
    importMachines(): void;
    downloadTemplate(): void;
    notify(message: string, type?: 'success' | 'error'): void;
}
