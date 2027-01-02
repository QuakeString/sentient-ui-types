/** What a camera is to SENTIENT: a device with stream addresses (`/api/camera…`). */
export type CameraTransport = 'tcp' | 'udp' | 'auto';
export type CameraStream = 'main' | 'sub';
export interface CameraStreamInfo {
    url: string;
    encoding?: string;
    width?: number;
    height?: number;
    fps?: number;
}
export interface CameraConfig {
    mainStreamUrl: string;
    subStreamUrl?: string;
    username?: string;
    /** Masked when read back; sending the mask keeps the stored password. */
    password?: string;
    transport: CameraTransport;
    onvifAddress?: string;
    nvrChannel?: number;
    make?: string;
    model?: string;
    /** onvif, rtsp-path or manual. */
    source?: string;
    mainInfo?: CameraStreamInfo;
    subInfo?: CameraStreamInfo;
    /** Reserved for video analytics (a separate node reads the relay). */
    analytics?: any;
    /** What the relay records: alarm (rolling buffer for clips, default), continuous or off. */
    recording?: CameraRecording;
    /** Hours of continuous recording kept (default 48). */
    recordKeepHours?: number;
    /** HTTP address of a JPEG picture; the login above is used. */
    snapshotUrl?: string;
    /** A channel of a recorder: hikvision, dahua or onvif. */
    recorderKind?: RecorderKind;
    /** Areas hidden in every picture, as fractions of the width and height. */
    privacyMasks?: PrivacyMask[];
}
export type CameraRecording = 'alarm' | 'continuous' | 'off';
export type RecorderKind = 'hikvision' | 'dahua' | 'onvif';
export interface PrivacyMask {
    x: number;
    y: number;
    w: number;
    h: number;
}
/** Recorders SENTIENT can ask for their own recordings. */
export declare const recorderPlaysBack: (kind?: string) => kind is "hikvision" | "dahua";
export interface CameraInfo {
    deviceId: string;
    name: string;
    label?: string;
    customerId?: string;
    configuration: CameraConfig;
    createdTime?: number;
    updatedTime?: number;
}
export interface CameraSettings {
    /** Cameras switched on for this server (video relay running). */
    enabled: boolean;
    relayReachable: boolean;
    mediaPort: number;
    scanRanges: string[];
    tokenSeconds: number;
    /** Camera cap of the licence: 0 = unlimited, -1 = none. */
    maxCameras?: number;
    /** Minutes of the rolling buffer alarm clips are cut from. */
    bufferMinutes?: number;
    clipKeepDays?: number;
}
export interface CameraSaveResult extends CameraInfo {
    relayError?: string;
}
export interface CameraTestResult {
    ok: boolean;
    reason?: 'login' | 'no-video' | 'not-found' | 'unreachable';
    message?: string;
    codec?: string;
    width?: number;
    height?: number;
    connectMs?: number;
    /** H.264: every browser plays it. */
    browserPlays?: boolean;
    preview?: {
        token: string;
        expiresAt: number;
        tracks: string[];
    };
    relayError?: string;
}
export interface FoundDevice {
    ip: string;
    xaddrs: string[];
    onvif: boolean;
    rtsp: boolean;
    name?: string;
    hardware?: string;
    make?: string;
    kind: 'camera' | 'nvr';
    /** Cameras already in SENTIENT at this address. */
    added: {
        deviceId: string;
        name: string;
    }[];
}
export interface DiscoverResult {
    ranges: string[];
    found: FoundDevice[];
    tookMs: number;
}
export interface CameraChannel {
    index: number;
    name?: string;
    suggestedName?: string;
    main: CameraStreamInfo;
    sub?: CameraStreamInfo;
    /** HTTP address of a JPEG picture (ONVIF). */
    snapshot?: string;
}
export interface ProbeResult {
    ip: string;
    make?: string;
    model?: string;
    serial?: string;
    kind: 'camera' | 'nvr';
    source: 'onvif' | 'rtsp-path';
    onvifAddress?: string;
    channels: CameraChannel[];
    status: 'ok' | 'login-failed' | 'onvif-off' | 'not-found';
    message?: string;
    /** For a recorder: which kind, so its own recordings can be played. */
    recorderKind?: RecorderKind;
}
export interface CameraForEntity {
    deviceId: string;
    name: string;
    label?: string;
    canView: boolean;
    /** The camera has a sub stream (smaller picture for grids). */
    hasSub?: boolean;
}
export interface CameraToken {
    token: string;
    expiresAt: number;
    stream: CameraStream;
    whep: string;
    hls: string;
    privacyMasks?: PrivacyMask[];
}
export interface RecordingSpan {
    start: number;
    end: number;
}
export interface CameraRecordings {
    /** relay: SENTIENT's relay recorded it; recorder: the camera's recorder keeps it. */
    /** `site`: a camera at an Edge site, recorded at the plant. */
    source: 'relay' | 'recorder' | 'site';
    recording?: CameraRecording;
    spans: RecordingSpan[];
}
/** A stretch of recorded video: an MP4 file, or a live stream from the recorder. */
export interface CameraPlayback {
    kind: 'file' | 'live';
    token: string;
    expiresAt: number;
    url?: string;
    whep?: string;
    hls?: string;
    privacyMasks?: PrivacyMask[];
}
export type CameraClipStatus = 'pending' | 'ready' | 'failed' | 'recorder';
export interface CameraClip {
    id: string;
    tenantId: string;
    deviceId: string;
    alarmId?: string;
    startTs: number;
    endTs: number;
    status: CameraClipStatus;
    sizeBytes: number;
    reason?: string;
    error?: string;
    createdTime: number;
    cameraName: string;
    hasSnapshot: boolean;
    videoUrl?: string;
    snapshotUrl?: string;
    /** The video stays on the recorder: play it from there. */
    playOnRecorder?: boolean;
    privacyMasks?: PrivacyMask[];
}
export interface CameraClipQuery {
    deviceId?: string;
    alarmId?: string;
    startTime?: number;
    endTime?: number;
    page?: number;
    pageSize?: number;
}
/** Link to a clip on the Clips page (the rule node puts it in the message). */
export declare const clipPageUrl: (clipId: string) => string;
/** Name of the device profile cameras get. */
export declare const CAMERA_PROFILE_NAME = "Camera";
/** Relation from a camera to the machine or area it watches. */
export declare const CAMERA_MONITORS_RELATION = "Monitors";
export declare const whepUrl: (token: string) => string;
export declare const hlsUrl: (token: string) => string;
/** "H.264 1280×720 25 fps" */
export declare function streamText(info?: CameraStreamInfo): string;
/** Host of a stream address, without login or port. */
export declare function streamHost(url: string): string;
