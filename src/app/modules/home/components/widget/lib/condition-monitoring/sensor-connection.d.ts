import { WidgetContext } from '@home/models/widget-component.models';
/** What a sensor sent last. */
export interface SensorReading {
    ts: number;
    /** Latest value of every key listened to. */
    values: {
        [key: string]: number;
    };
}
/** The latest readings of a machine's sensors, live over the websocket. */
export declare class SensorConnection {
    private ctx;
    private arrived?;
    readonly readings: import("@angular/core").WritableSignal<{
        [deviceId: string]: SensorReading;
    }>;
    private subscriber;
    private updates;
    private watched;
    constructor(ctx: Pick<WidgetContext, 'telemetryWsService' | 'ngZone'>, arrived?: () => void);
    /** Listens to these keys of each sensor; the same again changes nothing. */
    watch(sensors: {
        id: string;
        keys: string[];
    }[]): void;
    stop(): void;
}
