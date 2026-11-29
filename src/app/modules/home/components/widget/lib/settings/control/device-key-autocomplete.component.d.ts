import { DestroyRef, ElementRef, OnChanges, OnInit, SimpleChanges, EventEmitter } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { PageComponent } from '@shared/components/page.component';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { AttributeScope, DataKeyType } from '@shared/models/telemetry/telemetry.models';
import { Observable } from 'rxjs';
import { IAliasController } from '@core/api/widget-api.models';
import { TargetDevice } from '@shared/models/widget.models';
import { EntityService } from '@core/http/entity.service';
import { MatChipEditedEvent, MatChipInputEvent } from '@angular/material/chips';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import * as i0 from "@angular/core";
export declare class DeviceKeyAutocompleteComponent extends PageComponent implements OnInit, ControlValueAccessor, OnChanges {
    protected store: Store<AppState>;
    private entityService;
    private fb;
    private destroyRef;
    keyInput: ElementRef;
    disabled: boolean;
    aliasController: IAliasController;
    targetDevice: TargetDevice;
    keyType: DataKeyType;
    attributeScope: AttributeScope;
    attributeLabel: string;
    timeseriesLabel: string;
    requiredText: string;
    required: boolean;
    inlineField: boolean;
    multiple: boolean;
    withAlias: boolean;
    aliases: {
        [key: string]: string;
    };
    errorKeys: string[];
    chipsAppearance: 'fill' | 'outline';
    chipsLabel: string;
    aliasEdit: EventEmitter<string>;
    readonly separatorKeysCodes: number[];
    dataKeyType: typeof DataKeyType;
    private modelValue;
    private propagateChange;
    deviceKeyFormGroup: UntypedFormGroup;
    filteredKeys: Observable<Array<string>>;
    keySearchText: string;
    /**
     * A key with a malformed parameter (`${.run_fb}`): the part at fault, shown
     * next to the field. Keys may hold ${name} / ${name|default} parameters,
     * filled from the dashboard state params when the widget runs.
     */
    readonly badToken: import("@angular/core").WritableSignal<string>;
    private optionJustSelected;
    private latestKeySearchResult;
    private keysFetchObservable$;
    constructor(store: Store<AppState>, entityService: EntityService, fb: UntypedFormBuilder, destroyRef: DestroyRef);
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: string | string[]): void;
    get keys(): string[];
    addKey(event: MatChipInputEvent): void;
    keySelected(event: MatAutocompleteSelectedEvent): void;
    /**
     * Leaving the field keeps what was typed as a key, as Enter does (a typed
     * key was lost on blur and the field then showed "key required"). Waits a
     * moment so a click on a suggestion is not added twice.
     */
    onKeyInputBlur(): void;
    /** A malformed ${...} in the single key field. */
    private paramTokenValidator;
    get singleKeyBadToken(): string | null;
    /** Esc while renaming a chip: drop what was typed and keep the key. */
    cancelChipEdit(chip: any, key: string): void;
    /** Double-click a chip to rename its key; an empty name removes it. */
    editKey(key: string, event: MatChipEditedEvent): void;
    removeKey(key: string): void;
    private pushKey;
    clearKey(): void;
    onFocus(): void;
    private updateModel;
    private clearKeysCache;
    private fetchKeys;
    private getKeys;
    private fetchEntityKeys;
    private createKeyFilter;
    static ɵfac: i0.ɵɵFactoryDeclaration<DeviceKeyAutocompleteComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DeviceKeyAutocompleteComponent, "tb-device-key-autocomplete", never, { "disabled": { "alias": "disabled"; "required": false; }; "aliasController": { "alias": "aliasController"; "required": false; }; "targetDevice": { "alias": "targetDevice"; "required": false; }; "keyType": { "alias": "keyType"; "required": false; }; "attributeScope": { "alias": "attributeScope"; "required": false; }; "attributeLabel": { "alias": "attributeLabel"; "required": false; }; "timeseriesLabel": { "alias": "timeseriesLabel"; "required": false; }; "requiredText": { "alias": "requiredText"; "required": false; }; "required": { "alias": "required"; "required": false; }; "inlineField": { "alias": "inlineField"; "required": false; }; "multiple": { "alias": "multiple"; "required": false; }; "withAlias": { "alias": "withAlias"; "required": false; }; "aliases": { "alias": "aliases"; "required": false; }; "errorKeys": { "alias": "errorKeys"; "required": false; }; "chipsAppearance": { "alias": "chipsAppearance"; "required": false; }; "chipsLabel": { "alias": "chipsLabel"; "required": false; }; }, { "aliasEdit": "aliasEdit"; }, never, never, false, never>;
}
