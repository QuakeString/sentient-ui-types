import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RequestConfig } from '@core/http/http-utils';
import { PageLink } from '@shared/models/page/page-link';
import { PageData } from '@shared/models/page/page-data';
import { CameraClip, CameraClipQuery, CameraConfig, CameraForEntity, CameraInfo, CameraPlayback, CameraRecordings, CameraSaveResult, CameraSettings, CameraStream, CameraTestResult, CameraToken, DiscoverResult, ProbeResult } from '@shared/models/camera.models';
import * as i0 from "@angular/core";
/** CCTV cameras (`/api/camera…`). */
export declare class CameraService {
    private http;
    constructor(http: HttpClient);
    getSettings(config?: RequestConfig): Observable<CameraSettings>;
    getCameras(pageLink: PageLink, config?: RequestConfig): Observable<PageData<CameraInfo>>;
    getCamera(deviceId: string, config?: RequestConfig): Observable<CameraInfo>;
    saveCamera(deviceId: string, camera: CameraConfig, config?: RequestConfig): Observable<CameraSaveResult>;
    /** Removes the camera settings; the device stays. */
    deleteCamera(deviceId: string, config?: RequestConfig): Observable<{
        removed: boolean;
    }>;
    testCamera(camera: CameraConfig, deviceId?: string, stream?: CameraStream, config?: RequestConfig): Observable<CameraTestResult>;
    discover(ranges?: string[], config?: RequestConfig): Observable<DiscoverResult>;
    probe(request: {
        ip: string;
        xaddrs?: string[];
        username?: string;
        password?: string;
        rtspPort?: number;
        name?: string;
    }, config?: RequestConfig): Observable<ProbeResult>;
    /** The entity itself when it is a camera, and the cameras that monitor it. */
    camerasForEntity(entityType: string, entityId: string, config?: RequestConfig): Observable<CameraForEntity[]>;
    getToken(deviceId: string, stream: CameraStream, config?: RequestConfig): Observable<CameraToken>;
    /** What was recorded between two times (epoch ms). */
    getRecordings(deviceId: string, startTime: number, endTime: number, config?: RequestConfig): Observable<CameraRecordings>;
    /** Plays recorded video from `startTime` for `duration` seconds. */
    getPlayback(deviceId: string, startTime: number, duration: number, config?: RequestConfig): Observable<CameraPlayback>;
    /** A JPEG picture from the camera now. */
    getSnapshot(deviceId: string): Observable<Blob>;
    saveClip(deviceId: string, body: {
        startTime: number;
        endTime: number;
        reason?: string;
        alarmId?: string;
    }, config?: RequestConfig): Observable<CameraClip>;
    getClips(query: CameraClipQuery, config?: RequestConfig): Observable<PageData<CameraClip>>;
    getClip(clipId: string, config?: RequestConfig): Observable<CameraClip>;
    deleteClip(clipId: string, config?: RequestConfig): Observable<{
        removed: boolean;
    }>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CameraService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
