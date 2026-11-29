import { DestroyRef, EventEmitter, OnInit } from '@angular/core';
import { PageComponent } from '@shared/components/page.component';
import { TbPopoverComponent } from '@shared/components/popover.component';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { DataToValueType, GetValueAction, GetValueSettings } from '@shared/models/action-widget-settings.models';
import { MatDialog } from '@angular/material/dialog';
import { ValueType } from '@shared/models/constants';
import { TranslateService } from '@ngx-translate/core';
import { TargetDevice, widgetType } from '@shared/models/widget.models';
import { AttributeScope, DataKeyType } from '@shared/models/telemetry/telemetry.models';
import { IAliasController } from '@core/api/widget-api.models';
import { WidgetService } from '@core/http/widget.service';
import { AlarmSeverity } from '@shared/models/alarm.models';
import { EntityType } from '@shared/models/entity-type.models';
import { TbEditorCompleter } from '@shared/models/ace/completion.models';
import { AceHighlightRules } from '@shared/models/ace/ace.models';
import * as i0 from "@angular/core";
export declare class GetValueActionSettingsPanelComponent extends PageComponent implements OnInit {
    private fb;
    private widgetService;
    protected store: Store<AppState>;
    private destroyRef;
    private dialog;
    private translate;
    getValueSettings: GetValueSettings<any>;
    panelTitle: string;
    valueType: ValueType;
    trueLabel: string;
    falseLabel: string;
    stateLabel: string;
    aliasController: IAliasController;
    targetDevice: TargetDevice;
    widgetType: widgetType;
    popover: TbPopoverComponent<GetValueActionSettingsPanelComponent>;
    getValueSettingsApplied: EventEmitter<GetValueSettings<any>>;
    /** Which source card is open (-1: none). */
    expandedIndex: number;
    readonly sourceActions: GetValueAction[];
    getValueAction: typeof GetValueAction;
    getValueActions: GetValueAction[];
    getValueActionTranslationsMap: Map<GetValueAction, string>;
    telemetryTypeTranslationsMap: Map<import("@shared/models/telemetry/telemetry.models").TelemetryType, string>;
    attributeScopes: AttributeScope[];
    dataKeyType: typeof DataKeyType;
    dataToValueType: typeof DataToValueType;
    functionScopeVariables: string[];
    ValueType: typeof ValueType;
    getValueSettingsFormGroup: UntypedFormGroup;
    entityType: typeof EntityType;
    alarmSeverities: AlarmSeverity[];
    alarmSeverityTranslationMap: Map<AlarmSeverity, string>;
    constructor(fb: UntypedFormBuilder, widgetService: WidgetService, store: Store<AppState>, destroyRef: DestroyRef, dialog: MatDialog, translate: TranslateService);
    /** What the AI script assist is told about this converter. */
    readonly scriptAssistContext: () => {
        [label: string]: string;
    };
    /** Suggests the picked keys after `data.` in the converter. */
    readonly dataCompleter: TbEditorCompleter;
    /** Marks `data.key` and `data['key']` for the picked keys. */
    dataHighlightRules: AceHighlightRules;
    private completedKeys;
    /** An empty text is a value too: a text symbol then shows its own static text. */
    get valueRequired(): boolean;
    ngOnInit(): void;
    cancel(): void;
    applyGetValueSettings(): void;
    /** The keys picked for the current action (time series or attribute). */
    get selectedKeys(): string[];
    get multipleKeys(): boolean;
    get additionalSources(): UntypedFormArray;
    /** Source 1 is the top level of the form; sources 2..N are additionalSources. */
    get sourceGroups(): UntypedFormGroup[];
    get sourceCount(): number;
    /** More sources can be added while source 1 reads something they can be combined with. */
    get canAddSource(): boolean;
    /** The actions a source card offers: all of them for a lone source 1, else the combinable ones. */
    actionsFor(index: number): GetValueAction[];
    addSource(): void;
    /** Marks the form changed through a child, so a child's markAsPristine can't undo it. */
    private markChanged;
    removeSource(index: number): void;
    /** "Source: …" text of a card header. */
    sourceTitle(group: UntypedFormGroup): string;
    /** "Keys: …" text of a card header (key → alias). */
    sourceKeysText(group: UntypedFormGroup): string;
    /** Whether a card's source reads keys (time series or attributes). */
    isKeyed(group: UntypedFormGroup): boolean;
    /** The keys of a source that clash with an earlier source's names. */
    clashKeys(index: number): string[];
    /** The names `data` will hold, in source order, each once. */
    get dataNames(): {
        name: string;
        clash: boolean;
    }[];
    editAlias(index: number, key: string): void;
    private sourceGroup;
    /** The names a card's source puts in `data` (with its current form values). */
    private namesOf;
    private clashes;
    private clashValidator;
    getParseValueFunctionHelpId(): string;
    private updateValidators;
    private updateDataCompletions;
    static ɵfac: i0.ɵɵFactoryDeclaration<GetValueActionSettingsPanelComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<GetValueActionSettingsPanelComponent, "tb-get-value-action-settings-panel", never, { "getValueSettings": { "alias": "getValueSettings"; "required": false; }; "panelTitle": { "alias": "panelTitle"; "required": false; }; "valueType": { "alias": "valueType"; "required": false; }; "trueLabel": { "alias": "trueLabel"; "required": false; }; "falseLabel": { "alias": "falseLabel"; "required": false; }; "stateLabel": { "alias": "stateLabel"; "required": false; }; "aliasController": { "alias": "aliasController"; "required": false; }; "targetDevice": { "alias": "targetDevice"; "required": false; }; "widgetType": { "alias": "widgetType"; "required": false; }; "popover": { "alias": "popover"; "required": false; }; }, { "getValueSettingsApplied": "getValueSettingsApplied"; }, never, never, false, never>;
}
