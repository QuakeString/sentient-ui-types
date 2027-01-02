/**
 * The picture without its motion: one frame of an animated SVG or a GIF, any
 * other image as it is. A browser repaints an animated image in an <img> on
 * every frame, so a page full of preview cards would keep the processor busy.
 */
export declare const stillImage: (blob: Blob) => Promise<Blob>;
/** `stillImage` for an image held in a data URL. */
export declare const stillDataUrlBlob: (dataUrl: string) => Promise<Blob>;
export declare const isAnimatableDataUrl: (url: string) => boolean;
