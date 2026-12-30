import { DestroyRef } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { FormGroupDirective, NgForm, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogComponent } from '@app/shared/components/dialog.component';
import { EntityAlias, EntityAliases } from '@shared/models/alias.models';
import { Widget } from '@shared/models/widget.models';
import { AliasEntityType, EntityType } from '@shared/models/entity-type.models';
import { TranslateService } from '@ngx-translate/core';
import { DialogService } from '@core/services/dialog.service';
import { DashboardUtilsService } from '@core/services/dashboard-utils.service';
import * as i0 from "@angular/core";
export interface EntityAliasesDialogData {
    entityAliases: EntityAliases;
    widgets: Array<Widget>;
    isSingleEntityAlias?: boolean;
    isSingleWidget?: boolean;
    allowedEntityTypes?: Array<EntityType | AliasEntityType>;
    disableAdd?: boolean;
    singleEntityAlias?: EntityAlias;
    customTitle?: string;
    /**
     * Offers "Change to aliases" for the devices picked directly in the widgets. Called on Save, before the
     * dialog closes, with the alias (id) that takes the place of each device; the caller changes the widgets.
     */
    devicesToAliases?: (aliasIds: {
        [deviceId: string]: string;
    }) => void;
}
/** A device picked directly in widgets, offered an alias. */
interface DirectDevice {
    id: string;
    /** null: the device is gone, there is nothing to make an alias for. */
    name: string | null;
    widgets: Array<Widget>;
    alias: string;
    on: boolean;
}
export declare class EntityAliasesDialogComponent extends DialogComponent<EntityAliasesDialogComponent, EntityAliases> implements ErrorStateMatcher {
    protected store: Store<AppState>;
    protected router: Router;
    data: EntityAliasesDialogData;
    private errorStateMatcher;
    dialogRef: MatDialogRef<EntityAliasesDialogComponent, EntityAliases>;
    private fb;
    private dashboardUtils;
    private translate;
    private dialogs;
    private dialog;
    private destroyRef;
    title: string;
    disableAdd: boolean;
    allowedEntityTypes: Array<EntityType | AliasEntityType>;
    aliasToWidgetsMap: {
        [aliasId: string]: Array<string>;
    };
    entityAliasesFormGroup: UntypedFormGroup;
    submitted: boolean;
    readonly directDevices: import("@angular/core").WritableSignal<DirectDevice[]>;
    readonly directOffered: import("@angular/core").Signal<boolean>;
    readonly directWidgets: import("@angular/core").Signal<number>;
    readonly directSelected: import("@angular/core").Signal<DirectDevice[]>;
    readonly directSelectedWidgets: import("@angular/core").Signal<number>;
    readonly directOpen: import("@angular/core").WritableSignal<boolean>;
    /** Widgets that use an alias once this is saved; 0: nothing changed yet. */
    readonly directChanged: import("@angular/core").WritableSignal<number>;
    private deviceAliasIds;
    private readonly deviceService;
    constructor(store: Store<AppState>, router: Router, data: EntityAliasesDialogData, errorStateMatcher: ErrorStateMatcher, dialogRef: MatDialogRef<EntityAliasesDialogComponent, EntityAliases>, fb: UntypedFormBuilder, dashboardUtils: DashboardUtilsService, translate: TranslateService, dialogs: DialogService, dialog: MatDialog, destroyRef: DestroyRef);
    private findDirectDevices;
    private widgetCount;
    /** An alias that already stands for exactly this device. */
    private aliasOfDevice;
    directWidgetNames(device: DirectDevice): string;
    updateDirect(device: DirectDevice, change: Partial<DirectDevice>): void;
    changeToAliases(): void;
    private addWidgetTitleToWidgetsMap;
    private createEntityAliasFormControl;
    entityAliasesFormArray(): UntypedFormArray;
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean;
    removeAlias(index: number): void;
    addAlias(): void;
    editAlias(index: number): void;
    private openAliasDialog;
    cancel(): void;
    save(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<EntityAliasesDialogComponent, [null, null, null, { skipSelf: true; }, null, null, null, null, null, null, null]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EntityAliasesDialogComponent, "tb-entity-aliases-dialog", never, {}, {}, never, never, false, never>;
}
export {};
