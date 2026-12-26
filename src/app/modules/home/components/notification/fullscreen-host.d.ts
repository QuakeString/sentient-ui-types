/**
 * Keeps an element of the page in sight when something is expanded to
 * fullscreen (tb-fullscreen: a dashboard, a widget, an editor). Fullscreen is
 * a CDK overlay in the browser's top layer, so nothing outside it shows above
 * it, whatever its z-index: the element moves into the newest fullscreen pane
 * and back home afterwards. Dialogs and popovers opened later stay above it.
 *
 * @param container the CDK overlay container
 * @param changed called after each move, with whether it is in fullscreen now
 * @returns stops following
 */
export declare const followFullscreen: (el: HTMLElement, container: HTMLElement, changed: (fullscreen: boolean) => void) => () => void;
