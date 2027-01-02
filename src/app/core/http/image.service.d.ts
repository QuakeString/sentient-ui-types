import { HttpClient } from '@angular/common/http';
import { PageLink } from '@shared/models/page/page-link';
import { RequestConfig } from '@core/http/http-utils';
import { Observable } from 'rxjs';
import { PageData } from '@shared/models/page/page-data';
import { ImageExportData, ImageResourceInfo, ImageResourceType, ResourceSubType } from '@shared/models/resource.models';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ResourcesService } from '@core/services/resources.service';
import * as i0 from "@angular/core";
export declare class ImageService {
    private http;
    private sanitizer;
    private resourcesService;
    private imagesLoading;
    private imageStringCache;
    private imageBlobCache;
    private static readonly BLOB_CACHE_MAX;
    private static readonly BLOB_CACHE_MAX_BYTES;
    private clearImageStringCache;
    constructor(http: HttpClient, sanitizer: DomSanitizer, resourcesService: ResourcesService);
    uploadImage(file: File, title: string, imageSubType?: ResourceSubType, config?: RequestConfig): Observable<ImageResourceInfo>;
    updateImage(type: ImageResourceType, key: string, file: File, config?: RequestConfig): Observable<ImageResourceInfo>;
    updateImageInfo(imageInfo: ImageResourceInfo, config?: RequestConfig): Observable<ImageResourceInfo>;
    updateImagePublicStatus(imageInfo: ImageResourceInfo, isPublic: boolean, config?: RequestConfig): Observable<ImageResourceInfo>;
    getImages(pageLink: PageLink, includeSystemImages?: boolean, imageSubType?: ResourceSubType, config?: RequestConfig): Observable<PageData<ImageResourceInfo>>;
    getImageInfo(type: ImageResourceType, key: string, config?: RequestConfig): Observable<ImageResourceInfo>;
    getImageDataUrl(imageUrl: string, preview?: boolean, asString?: boolean, emptyUrl?: string, still?: boolean): Observable<SafeUrl | string>;
    private loadImageDataUrl;
    getImageString(imageUrl: string): Observable<string>;
    /**
     * @param still show an animated picture (SVG, GIF) as one frame; previews always are
     */
    resolveImageUrl(imageUrl: string, preview?: boolean, asString?: boolean, emptyUrl?: string, still?: boolean): Observable<SafeUrl | string>;
    downloadImage(type: ImageResourceType, key: string): Observable<any>;
    deleteImage(type: ImageResourceType, key: string, force?: boolean, config?: RequestConfig): Observable<Object>;
    exportImage(type: ImageResourceType, key: string, config?: RequestConfig): Observable<ImageExportData>;
    importImage(imageData: ImageExportData, config?: RequestConfig): Observable<ImageResourceInfo>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ImageService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
