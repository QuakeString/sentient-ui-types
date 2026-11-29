import { EventEmitter, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HelpService } from '@core/services/help.service';
import * as i0 from "@angular/core";
export declare class HelpMarkdownComponent implements OnDestroy, OnInit, OnChanges {
    private help;
    helpId: string;
    helpContent: string;
    helpContentBase64: string;
    asyncHelpContent: Observable<string>;
    visible: boolean;
    style: {
        [klass: string]: any;
    };
    markdownReady: EventEmitter<void>;
    markdownText: BehaviorSubject<string>;
    /** The help's first heading, shown in the fixed header instead of the text. */
    title: string;
    markdownText$: Observable<string>;
    private loadHelpPending;
    constructor(help: HelpService);
    ngOnInit(): void;
    ngOnDestroy(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private loadHelpWhenVisible;
    private loadHelp;
    /**
     * Takes a leading heading (and the divider and line break right after it)
     * out of the text: it is shown in the header row, on the line of the
     * popover's buttons, and stays there while the text scrolls.
     */
    private takeTitle;
    onMarkdownReady(): void;
    markdownClick($event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<HelpMarkdownComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<HelpMarkdownComponent, "tb-help-markdown", never, { "helpId": { "alias": "helpId"; "required": false; }; "helpContent": { "alias": "helpContent"; "required": false; }; "helpContentBase64": { "alias": "helpContentBase64"; "required": false; }; "asyncHelpContent": { "alias": "asyncHelpContent"; "required": false; }; "visible": { "alias": "visible"; "required": false; }; "style": { "alias": "style"; "required": false; }; }, { "markdownReady": "markdownReady"; }, never, never, false, never>;
}
