import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { RuleNodeConfiguration, RuleNodeConfigurationComponent } from '@shared/models/rule-node.models';
import { EntityType } from '@shared/models/entity-type.models';
import * as i0 from "@angular/core";
/** Settings of the Camera clip rule node. */
export declare class CameraClipConfigComponent extends RuleNodeConfigurationComponent {
    private fb;
    readonly entityType: typeof EntityType;
    readonly cameraProfile = "Camera";
    readonly maxSeconds = 300;
    cameraClipConfigForm: UntypedFormGroup;
    constructor(fb: UntypedFormBuilder);
    protected configForm(): UntypedFormGroup;
    protected prepareInputConfig(configuration: RuleNodeConfiguration): RuleNodeConfiguration;
    protected onConfigurationSet(configuration: RuleNodeConfiguration): void;
    protected validatorTriggers(): string[];
    protected updateValidators(emitEvent: boolean): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraClipConfigComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CameraClipConfigComponent, "st-action-node-camera-clip-config", never, {}, {}, never, never, false, never>;
}
