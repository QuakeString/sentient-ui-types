import { RendererFactory2 } from '@angular/core';
/**
 * Loads the styles of the Material dialog once, at start, ahead of all others.
 *
 * Material gives the outer element of every dialog `display: contents`; a
 * dialog with a width of its own sets another display with the same CSS
 * weight, so the later stylesheet wins. Angular removes the Material styles
 * with the last open dialog and adds them again at the end with the next one.
 * If the page already held the dialog's stylesheet (a widget that shares it),
 * Material's came later, the width was lost and the dialog shrank to its title.
 */
export declare const loadDialogStylesFirst: (rendererFactory: RendererFactory2) => void;
