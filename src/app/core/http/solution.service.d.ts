import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { RequestConfig } from '@core/http/http-utils';
import { CollectRequest, InstalledSolution, PackageCodeCheck, PackageExportOptions, PackagePreflight, PreparedPackage, PackageSource, RelatedItems, SolutionAdded, SolutionDraft, SolutionDraftInfo, SolutionItemSummary, SolutionItemType, SolutionJob, SolutionMatching, SolutionMatchRow, SolutionPreview, SolutionTemplateSummary, SolutionValidation } from '@shared/models/solution.models';
import * as i0 from "@angular/core";
/** The Solution hub (`/api/solution…`): templates, drafts, installs, packages. */
export declare class SolutionService {
    private http;
    private translate;
    constructor(http: HttpClient, translate: TranslateService);
    /** The UI language: texts SENTIENT ships a translation for come back in it. */
    private get lang();
    getTemplates(config?: RequestConfig): Observable<SolutionTemplateSummary[]>;
    /** The template list last seen (in that language), kept for this session. */
    private templatesSeen;
    /**
     * The template list for the hub's pages: the one last seen at once (if
     * any), then the server's — emitted only when it differs. A page opened
     * again shows without waiting; changes still arrive.
     */
    getTemplatesCached(): Observable<SolutionTemplateSummary[]>;
    getTemplate(id: string, config?: RequestConfig): Observable<any>;
    /** Deletes a template or a single item the tenant added; the ones that come with SENTIENT are refused. */
    deleteTemplate(id: string, config?: RequestConfig): Observable<void>;
    /** `matching`: for a template made from a running server, what each of its items becomes here. */
    createDraft(name: string, templateId: string, parameters: any, matching?: SolutionMatching, config?: RequestConfig): Observable<SolutionDraft>;
    /** Everything the tenant has and how it hangs together. */
    getRelatedItems(config?: RequestConfig): Observable<RelatedItems>;
    /** Saves a selection of the tenant's items as a template, in the background: the job's result is the template saved. */
    collectTemplate(request: CollectRequest, config?: RequestConfig): Observable<{
        jobId: string;
    }>;
    /** Makes a package of a selection of the tenant's items, without saving a template, in the background. */
    collectPackage(request: CollectRequest, config?: RequestConfig): Observable<{
        jobId: string;
    }>;
    /** What each item of a template made from a running server becomes on this one. */
    matchTemplate(id: string, request: {
        name: string;
        matching: SolutionMatching;
    }, config?: RequestConfig): Observable<{
        rows: SolutionMatchRow[];
        installed: boolean;
    }>;
    /** A draft from a blueprint (blank: `{}`). */
    createBlankDraft(name: string, blueprint?: any, config?: RequestConfig): Observable<SolutionDraft>;
    getDrafts(config?: RequestConfig): Observable<SolutionDraftInfo[]>;
    getDraft(id: string, config?: RequestConfig): Observable<SolutionDraft>;
    /** One of the tenant's entities (a rule chain, an analytics pipeline) as a new entry for the draft. */
    getDraftEntry(draftId: string, section: string, entityId: string, config?: RequestConfig): Observable<any>;
    /** Saves the edited blueprint; a save made meanwhile (e.g. by the assistant) answers 409. */
    saveDraft(draft: SolutionDraft, config?: RequestConfig): Observable<SolutionDraft>;
    /** A draft of an installed solution: to edit and apply it, or (with `copyAs`) to start a new one from it. */
    draftFromInstalled(name: string, copyAs?: string, config?: RequestConfig): Observable<{
        draft: SolutionDraft;
        missing: string[];
    }>;
    renameSolution(name: string, newName: string, config?: RequestConfig): Observable<any>;
    /** Saves an installed solution (or a draft) as a template of this tenant. */
    saveAsTemplate(body: {
        name: string;
        version?: string;
        category?: string;
        description?: string;
        solution?: string;
        draftId?: string;
    }, config?: RequestConfig): Observable<any>;
    deleteDraft(id: string, config?: RequestConfig): Observable<void>;
    /** The blueprint's dashboards as they will look, built before installing, with simulated values. */
    previewDashboards(blueprint: any, config?: RequestConfig): Observable<SolutionPreview>;
    validateDraft(id: string, config?: RequestConfig): Observable<SolutionValidation>;
    /** Installs (or applies) a draft; `activationMail` e-mails the solution's new users an activation link. */
    installDraft(id: string, options?: {
        activationMail?: boolean;
    }, config?: RequestConfig): Observable<{
        jobId: string;
    }>;
    getJob(id: string, config?: RequestConfig): Observable<SolutionJob>;
    /** Single items (dashboards, widgets, rule chains, calculated fields, device profiles), optionally of one type. */
    getItems(itemType?: SolutionItemType, config?: RequestConfig): Observable<SolutionItemSummary[]>;
    getItem(id: string, config?: RequestConfig): Observable<any>;
    /** Saves one of the tenant's entities as a Solution hub item. */
    saveItem(request: {
        itemType: SolutionItemType;
        entityId: string;
        name?: string;
        version?: string;
        category?: string;
        summary?: string;
        description?: string;
        tags?: string[];
    }, config?: RequestConfig): Observable<any>;
    /** Creates the item in the tenant; a calculated field needs the `target` it belongs to. */
    installItem(id: string, request: {
        name?: string;
        target?: {
            entityType: string;
            id: string;
        };
    }, config?: RequestConfig): Observable<{
        entityType: string;
        id: string;
        name: string;
    }>;
    /** A draft updating an installed solution to its template's current version (same parameters). */
    updateDraft(name: string, config?: RequestConfig): Observable<SolutionDraft>;
    /** The solution's items changed or deleted since it was last installed or applied. */
    editedItems(name: string, config?: RequestConfig): Observable<{
        section: string;
        name: string;
        state: 'edited' | 'deleted';
    }[]>;
    getInstalled(config?: RequestConfig): Observable<InstalledSolution[]>;
    /** What was added to an installed solution since its install (machines, sensors): its uninstall removes the
     *  assets and devices too, and only detaches the devices that existed before. */
    addedSince(name: string, config?: RequestConfig): Observable<SolutionAdded>;
    uninstall(name: string, keep?: string[], config?: RequestConfig): Observable<any>;
    emulator(name: string, action: 'START' | 'STOP', config?: RequestConfig): Observable<any>;
    /** Whether this server may sign official packages. */
    getPackageSigning(config?: RequestConfig): Observable<{
        official: boolean;
    }>;
    /** Makes the package of a template or an installed solution; it waits on the server to be exported. */
    preparePackage(source: PackageSource, config?: RequestConfig): Observable<PreparedPackage>;
    /** The code in a prepared (or collected) package, with what to review. */
    checkPreparedPackage(jobId: string, config?: RequestConfig): Observable<PackageCodeCheck>;
    /** The prepared (or collected) package file, signed and encrypted as asked. */
    exportPreparedPackage(jobId: string, options: PackageExportOptions, config?: RequestConfig): Observable<{
        blob: Blob;
        fileName: string;
    }>;
    private fileOptions;
    private file;
    preflightPackage(file: Blob, password: string | null, config?: RequestConfig): Observable<PackagePreflight>;
    /**
     * `installOnly`: the answer's template is not added to the templates. It is
     * there to be installed; the caller deletes it afterwards.
     */
    importPackage(file: Blob, password: string | null, acceptUnsigned: boolean, replace: boolean, installOnly?: boolean, config?: RequestConfig): Observable<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
