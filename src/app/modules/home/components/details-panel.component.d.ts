import { ChangeDetectorRef, ElementRef, EventEmitter, OnDestroy } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { UntypedFormGroup } from '@angular/forms';
import { StDiscardChangesConfirm } from '@shared/models/unsaved-changes.models';
import * as i0 from "@angular/core";
export declare class DetailsPanelComponent extends PageComponent implements OnDestroy {
    protected store: Store<AppState>;
    private cd;
    private elementRef;
    private discardConfirm;
    headerHeightPx: number;
    headerTitle: string;
    headerSubtitle: string;
    isReadOnly: boolean;
    isAlwaysEdit: boolean;
    isShowSearch: boolean;
    /** No header of its own: a page that shows the panel's toolbar elsewhere (the
     *  dashboard's top bar, for the add-widget drawer). */
    hideHeader: boolean;
    backgroundColor: string;
    /**
     * When set, leaving edit mode with its X first asks the standard "Discard
     * changes?" if it says there are unsaved changes (entities that opt in).
     */
    unsavedCheck: (() => boolean) | null;
    showCloseDetails: boolean;
    private theFormValue;
    private formSubscription;
    set theForm(value: UntypedFormGroup);
    get theForm(): UntypedFormGroup;
    closeDetails: EventEmitter<void>;
    toggleDetailsEditMode: EventEmitter<boolean>;
    applyDetails: EventEmitter<void>;
    closeSearch: EventEmitter<void>;
    isEditValue: boolean;
    showSearchPane: boolean;
    isEditChange: EventEmitter<boolean>;
    get isEdit(): boolean;
    set isEdit(val: boolean);
    constructor(store: Store<AppState>, cd: ChangeDetectorRef, elementRef: ElementRef<HTMLElement>, discardConfirm: StDiscardChangesConfirm);
    ngOnDestroy(): void;
    onCloseDetails(): void;
    onToggleDetailsEditMode(): void;
    private toggleEditMode;
    onApplyDetails(): void;
    onToggleSearch(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<DetailsPanelComponent, [null, null, null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DetailsPanelComponent, "tb-details-panel", never, { "headerHeightPx": { "alias": "headerHeightPx"; "required": false; }; "headerTitle": { "alias": "headerTitle"; "required": false; }; "headerSubtitle": { "alias": "headerSubtitle"; "required": false; }; "isReadOnly": { "alias": "isReadOnly"; "required": false; }; "isAlwaysEdit": { "alias": "isAlwaysEdit"; "required": false; }; "isShowSearch": { "alias": "isShowSearch"; "required": false; }; "hideHeader": { "alias": "hideHeader"; "required": false; }; "backgroundColor": { "alias": "backgroundColor"; "required": false; }; "unsavedCheck": { "alias": "unsavedCheck"; "required": false; }; "showCloseDetails": { "alias": "showCloseDetails"; "required": false; }; "theForm": { "alias": "theForm"; "required": false; }; "isEdit": { "alias": "isEdit"; "required": false; }; }, { "closeDetails": "closeDetails"; "toggleDetailsEditMode": "toggleDetailsEditMode"; "applyDetails": "applyDetails"; "closeSearch": "closeSearch"; "isEditChange": "isEditChange"; }, never, [".prefix-header", ".prefix-title-buttons", ".header-pane", ".search-pane", ".details-buttons", "*"], false, never>;
}
