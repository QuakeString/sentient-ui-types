import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { WidgetSettings, WidgetSettingsComponent } from '@shared/models/widget.models';
import * as i0 from "@angular/core";
/** Settings of the camera widget. */
export declare class CameraWidgetSettingsComponent extends WidgetSettingsComponent {
    protected store: Store<AppState>;
    private fb;
    cameraSettingsForm: UntypedFormGroup;
    constructor(store: Store<AppState>, fb: UntypedFormBuilder);
    protected settingsForm(): UntypedFormGroup;
    protected defaultSettings(): WidgetSettings;
    protected onSettingsSet(settings: WidgetSettings): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraWidgetSettingsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraWidgetSettingsComponent, "st-camera-widget-settings", never, {}, {}, never, never, false, never>;
}
