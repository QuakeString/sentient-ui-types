import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { WidgetContext } from '@home/models/widget-component.models';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { WaveformMeta } from './condition-monitoring.models';
import { SoundBands } from './sound-utils';
import * as i0 from "@angular/core";
export interface SoundPlayerWidgetSettings {
    kind: 'sound';
    /** Sound key when the widget shows a device without a machine setup. */
    soundKey: string;
    /** Look-back of the clip list, days. */
    days: number;
    /** Highest frequency of the spectrogram, Hz (0 = up to half the rate). */
    maxHz: number;
}
export declare const soundPlayerDefaultSettings: SoundPlayerWidgetSettings;
interface SoundPoint {
    name: string;
    deviceId: string;
    soundKey: string;
}
/** What is drawn: the clip, and the baseline on the same scales. */
interface SoundPicture {
    clip: SoundBands;
    baseline: SoundBands | null;
    min: number;
    max: number;
    seconds: number;
}
type Playing = 'baseline' | 'clip';
/** Sound player: the clips of a machine's sensors with their level against a
 *  baseline clip from when the machine was healthy, both to listen to one
 *  after the other, and both as spectrograms and level per frequency. */
export declare class SoundPlayerWidgetComponent implements OnInit, OnDestroy {
    widgetComponent: WidgetComponent;
    private cd;
    ctx: WidgetContext;
    /** Shown inside another card (the Vibration charts tabs): no title row of its own. */
    embedded: boolean;
    readonly clipColor: string;
    settings: SoundPlayerWidgetSettings;
    readonly points: import("@angular/core").WritableSignal<SoundPoint[]>;
    readonly pointIndex: import("@angular/core").WritableSignal<number>;
    readonly clips: import("@angular/core").WritableSignal<WaveformMeta[]>;
    readonly clipId: import("@angular/core").WritableSignal<string>;
    readonly baselineId: import("@angular/core").WritableSignal<string>;
    /** The baseline when it is older than the look-back of the list. */
    private readonly oldBaseline;
    /** The marked baseline is not stored any more. */
    readonly baselineGone: import("@angular/core").WritableSignal<boolean>;
    private readonly limits;
    readonly showAll: import("@angular/core").WritableSignal<boolean>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    /** The clip is on its way, or being worked out. */
    readonly drawing: import("@angular/core").WritableSignal<boolean>;
    readonly message: import("@angular/core").WritableSignal<string>;
    readonly clipFailed: import("@angular/core").WritableSignal<boolean>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly uploading: import("@angular/core").WritableSignal<boolean>;
    readonly uploadError: import("@angular/core").WritableSignal<string>;
    readonly picture: import("@angular/core").WritableSignal<SoundPicture>;
    readonly playing: import("@angular/core").WritableSignal<Playing>;
    readonly paused: import("@angular/core").WritableSignal<boolean>;
    readonly muted: import("@angular/core").WritableSignal<boolean>;
    /** Length of the clip in the player, s (0 = not here yet). */
    readonly duration: import("@angular/core").WritableSignal<number>;
    readonly canMark: import("@angular/core").WritableSignal<boolean>;
    readonly canUpload: import("@angular/core").WritableSignal<boolean>;
    readonly point: import("@angular/core").Signal<SoundPoint>;
    readonly clip: import("@angular/core").Signal<WaveformMeta>;
    readonly baseline: import("@angular/core").Signal<WaveformMeta>;
    readonly isBaseline: import("@angular/core").Signal<boolean>;
    /** The baseline to compare with: another clip whose level has the same unit. */
    readonly compared: import("@angular/core").Signal<WaveformMeta>;
    readonly otherUnit: import("@angular/core").Signal<boolean>;
    readonly items: import("@angular/core").Signal<{
        unit: string;
        change: number;
        css: string;
        baseline: boolean;
        id: string;
        entityId: string;
        key: string;
        captureTs: number;
        sampleRateHz: number;
        sampleCount: number;
        metadata?: any;
    }[]>;
    /** The newest ones, the others, and the baseline when it is none of the newest: it is always in sight. */
    readonly first: import("@angular/core").Signal<{
        unit: string;
        change: number;
        css: string;
        baseline: boolean;
        id: string;
        entityId: string;
        key: string;
        captureTs: number;
        sampleRateHz: number;
        sampleCount: number;
        metadata?: any;
    }[]>;
    readonly others: import("@angular/core").Signal<{
        unit: string;
        change: number;
        css: string;
        baseline: boolean;
        id: string;
        entityId: string;
        key: string;
        captureTs: number;
        sampleRateHz: number;
        sampleCount: number;
        metadata?: any;
    }[]>;
    readonly pinned: import("@angular/core").Signal<{
        unit: string;
        change: number;
        css: string;
        baseline: boolean;
        id: string;
        entityId: string;
        key: string;
        captureTs: number;
        sampleRateHz: number;
        sampleCount: number;
        metadata?: any;
    }[]>;
    readonly figures: import("@angular/core").Signal<{
        label: string;
        value: string;
        note: string;
        css?: string;
    }[]>;
    private readonly all;
    private readonly fill;
    private readonly thumb;
    private readonly time;
    private readonly clipPicture;
    private readonly basePicture;
    private api;
    private readonly permissions;
    private readonly store;
    private readonly destroy$;
    private readonly points$;
    private readonly clips$;
    private readonly loaded;
    private audio;
    private frame;
    private seeking;
    /** Counts what was asked for: a late answer for something else is dropped. */
    private drawn;
    private played;
    constructor(widgetComponent: WidgetComponent, cd: ChangeDetectorRef);
    get titled(): boolean;
    ngOnInit(): void;
    ngOnDestroy(): void;
    onDataUpdated(): void;
    refresh(): void;
    selectPoint(i: number): void;
    selectClip(id: string): void;
    markBaseline(): Promise<void>;
    upload(field: HTMLInputElement): void;
    download(): Promise<void>;
    /** Plays the clip, or pauses what plays and goes on with it. */
    toggle(): void;
    /** The baseline, then the clip. */
    compare(): void;
    mute(): void;
    seekStart(e: PointerEvent): void;
    seekMove(e: PointerEvent): void;
    seekEnd(): void;
    seekKey(e: KeyboardEvent): void;
    /** Where the next play starts, s. */
    private at;
    private seekTo;
    private start;
    private resume;
    private setPaused;
    /** Ends the playing; the player shows the chosen clip again. */
    private stop;
    /** Moves the bar and the line in the picture with the sound, without a change detection per frame. */
    private follow;
    private show;
    private loadClips;
    private readClips;
    private baselines;
    /** The clip as sound and as samples, downloaded once. */
    private fetch;
    /** Works out the pictures of the clip and of the baseline beside it. */
    private draw;
    /** Level against the baseline, dB (positive = louder); none for another unit. */
    private change;
    /** Colour of a level: only the limits set for the sensor's sound level say what is too loud. */
    private levelCss;
    private makeFigures;
    signed(v: number): string;
    level(v: number): string;
    private t;
    private notify;
    static ɵfac: i0.ɵɵFactoryDeclaration<SoundPlayerWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SoundPlayerWidgetComponent, "st-sound-player-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; "embedded": { "alias": "embedded"; "required": false; }; }, {}, never, never, false, never>;
}
export {};
