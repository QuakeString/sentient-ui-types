import { DialogComponent } from '@shared/components/dialog.component';
import * as i0 from "@angular/core";
/** A dialog with a full-screen button in its title bar (on a phone it always
 *  fills the screen). */
export declare abstract class FullscreenDialog<T, R = any> extends DialogComponent<T, R> {
    readonly fullscreen: import("@angular/core").WritableSignal<boolean>;
    toggleFullscreen(): void;
    cancel(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FullscreenDialog<any, any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<FullscreenDialog<any, any>, never, never, {}, {}, never, never, true, never>;
}
