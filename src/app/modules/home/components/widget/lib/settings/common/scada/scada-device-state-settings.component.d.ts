import { OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormGroup } from '@angular/forms';
import { IAliasController } from '@core/api/widget-api.models';
import { TargetDevice, widgetType } from '@shared/models/widget.models';
import { ValueType } from '@shared/models/constants';
import { ScadaDeviceStateSettings } from '@home/components/widget/lib/scada/scada-symbol-widget.models';
import * as i0 from "@angular/core";
/**
 * The SCADA widget's Device state: where the device's online state comes
 * from, and how an offline device shows over the symbol.
 */
export declare class ScadaDeviceStateSettingsComponent implements OnInit, ControlValueAccessor {
    aliasController: IAliasController;
    targetDevice: TargetDevice;
    widgetType: widgetType;
    readonly ValueType: typeof ValueType;
    form: UntypedFormGroup;
    private fb;
    private destroyRef;
    private propagateChange;
    ngOnInit(): void;
    registerOnChange(fn: any): void;
    registerOnTouched(_fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    writeValue(value: ScadaDeviceStateSettings): void;
    /** Options of a part that is off are greyed out. */
    private updateEnabled;
    static ɵfac: i0.ɵɵFactoryDeclaration<ScadaDeviceStateSettingsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ScadaDeviceStateSettingsComponent, "st-scada-device-state-settings", never, { "aliasController": { "alias": "aliasController"; "required": false; }; "targetDevice": { "alias": "targetDevice"; "required": false; }; "widgetType": { "alias": "widgetType"; "required": false; }; }, {}, never, never, false, never>;
}
