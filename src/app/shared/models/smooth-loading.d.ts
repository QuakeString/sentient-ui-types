import { MonoTypeOperatorFunction } from 'rxjs';
/** Loads shorter than this never show the bar. */
export declare const LOADING_BAR_SHOW_DELAY_MS = 200;
/** Once shown, the bar stays at least this long, so it never just blinks. */
export declare const LOADING_BAR_MIN_VISIBLE_MS = 400;
/**
 * Turns a raw "loading" flag into when a loading bar should be on screen:
 * it comes on only after the load has run for `showDelay`, and once on it
 * stays for at least `minVisible`. A fast page switch on a local server
 * shows nothing instead of a one-frame flash; a slow one looks as before.
 */
export declare const smoothLoading: (showDelay?: number, minVisible?: number) => MonoTypeOperatorFunction<boolean>;
