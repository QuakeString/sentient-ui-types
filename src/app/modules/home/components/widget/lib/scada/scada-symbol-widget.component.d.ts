import { AfterViewInit, ChangeDetectorRef, ElementRef, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import { ImagePipe } from '@shared/pipe/image.pipe';
import { DomSanitizer } from '@angular/platform-browser';
import { ScadaSymbolObject, ScadaSymbolObjectCallbacks, ScadaSymbolOperateRequest } from '@home/components/widget/lib/scada/scada-symbol.models';
import { ScadaDeviceStateSettings } from '@home/components/widget/lib/scada/scada-symbol-widget.models';
import { Observable } from 'rxjs';
import { ComponentStyle } from '@shared/models/widget-settings.models';
import { ImageService } from '@core/http/image.service';
import { WidgetComponent } from '@home/components/widget/widget.component';
import { WidgetContext } from '@home/models/widget-component.models';
import { MatIconRegistry } from '@angular/material/icon';
import { RafService } from '@core/services/raf.service';
import * as i0 from "@angular/core";
export declare class ScadaSymbolWidgetComponent implements OnInit, AfterViewInit, OnDestroy, ScadaSymbolObjectCallbacks {
    widgetComponent: WidgetComponent;
    protected imagePipe: ImagePipe;
    protected sanitizer: DomSanitizer;
    private imageService;
    private iconRegistry;
    private raf;
    protected cd: ChangeDetectorRef;
    scadaSymbolShape: ElementRef<HTMLElement>;
    ctx: WidgetContext;
    widgetTitlePanel: TemplateRef<any>;
    private loadingSubject;
    private releaseFirstLoad;
    private settings;
    private scadaSymbolContent$;
    backgroundStyle$: Observable<ComponentStyle>;
    overlayStyle: ComponentStyle;
    padding: string;
    loading$: Observable<boolean>;
    scadaSymbolObject: ScadaSymbolObject;
    noScadaSymbol: boolean;
    private lastContent;
    private operatePopover;
    compactError: string;
    /** The device reads offline and the widget draws the offline look. */
    offline: boolean;
    /** Where the offline look goes: the symbol's box in the content area. */
    offlineBox: {
        left: number;
        top: number;
        width: number;
        height: number;
    } | null;
    offlineHatch: string;
    private offlineResize;
    constructor(widgetComponent: WidgetComponent, imagePipe: ImagePipe, sanitizer: DomSanitizer, imageService: ImageService, iconRegistry: MatIconRegistry, raf: RafService, cd: ChangeDetectorRef);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    applyOrientation(rotation: number, flipHorizontal: boolean, flipVertical: boolean): void;
    private static readonly CONTENT_PROP_TYPES;
    contentPropertyIds(): string[];
    applyStyleUpdate(scadaStyle: {
        properties?: {
            [id: string]: any;
        };
        background?: any;
        padding?: string;
    }): void;
    onInit(): void;
    onScadaSymbolObjectFirstLoad(): void;
    onScadaSymbolObjectLoadingState(loading: boolean): void;
    onScadaSymbolObjectError(error: string): void;
    private showCompactError;
    private liftWidget;
    dismissCompactError(): void;
    get deviceState(): ScadaDeviceStateSettings;
    onScadaSymbolObjectDeviceState(offline: boolean, ownLook: boolean): void;
    get iconColor(): string;
    /** The symbol's drawn box, in the content area's own (unzoomed) pixels. */
    private measureOffline;
    onScadaSymbolObjectMessage(message: string): void;
    /** Switchgear: the operate dialog, next to the clicked part of the symbol. */
    onScadaSymbolObjectOperate(event: Event, request: ScadaSymbolOperateRequest): void;
    private initObject;
    static ɵfac: i0.ɵɵFactoryDeclaration<ScadaSymbolWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ScadaSymbolWidgetComponent, "tb-scada-symbol-widget", never, { "ctx": { "alias": "ctx"; "required": false; }; "widgetTitlePanel": { "alias": "widgetTitlePanel"; "required": false; }; }, {}, never, never, false, never>;
}
