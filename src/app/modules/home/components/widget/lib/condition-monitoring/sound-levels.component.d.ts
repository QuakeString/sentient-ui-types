import { ChangeDetectorRef } from '@angular/core';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { CmChartBase } from './cm-chart-base';
import { SoundBands } from './sound-utils';
import * as i0 from "@angular/core";
/** Level per frequency of a clip beside the baseline, each over its whole length. */
export declare class SoundLevelsComponent extends CmChartBase {
    readonly clip: import("@angular/core").InputSignal<SoundBands>;
    readonly baseline: import("@angular/core").InputSignal<SoundBands>;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    protected render(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SoundLevelsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SoundLevelsComponent, "st-sound-levels", never, { "clip": { "alias": "clip"; "required": true; "isSignal": true; }; "baseline": { "alias": "baseline"; "required": true; "isSignal": true; }; }, {}, never, never, false, never>;
}
