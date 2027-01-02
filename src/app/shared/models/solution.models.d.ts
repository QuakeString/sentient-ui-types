/** One field of a list parameter's items (e.g. a machine's name, cell, type). */
export interface SolutionParameterField {
    name: string;
    label?: string;
    type?: 'string' | 'number' | 'boolean';
    options?: any[];
}
/** A template parameter, as the form shows it. */
export interface SolutionParameter {
    name: string;
    type: 'string' | 'number' | 'boolean' | 'list';
    label?: string;
    help?: string;
    default?: any;
    required?: boolean;
    min?: number;
    max?: number;
    options?: any[];
    /** Object items of a list parameter. */
    itemFields?: SolutionParameterField[];
}
/** Where an imported template came from. */
export interface SolutionPackageOrigin {
    verified: boolean;
    /** Signed by INVENIA SYSTEMS. */
    official?: boolean;
    signer?: string;
    importedAt?: number;
    createdWith?: string;
}
/** A template card in the gallery. */
export interface SolutionTemplateSummary {
    id: string;
    name: string;
    /** `name` in the UI language, when SENTIENT ships a translation of it. */
    displayName?: string;
    summary?: string;
    description?: string;
    category?: string;
    tags: string[];
    icon?: string;
    author?: string;
    version?: string;
    /** Day of that version (YYYY-MM-DD). */
    versionDate?: string;
    createdWith?: string;
    /** Ships with SENTIENT (system resource). */
    system: boolean;
    package?: SolutionPackageOrigin;
    parameters: SolutionParameter[];
    /** Items per section with the defaults. */
    creates: {
        [section: string]: number;
    } | null;
    /** Made from a running server's own items: install matches them with what the server has. */
    collected?: boolean;
    /** Dashboard screenshots (system image keys); the first is the gallery card's cover. */
    screenshots?: SolutionScreenshot[];
}
export interface SolutionScreenshot {
    image: string;
    /** The same page in the dark theme. */
    dark?: string;
    /** A close view of the page for the template's card, and its dark one. */
    cover?: string;
    coverDark?: string;
    caption?: string;
}
/** A title with its text in a template's description. */
export interface SolutionDetail {
    title: string;
    text?: string;
    icon?: string;
    link?: string;
    linkText?: string;
}
/** A key the devices of a solution send. */
export interface SolutionDataKey {
    profile?: string;
    key: string;
    unit?: string;
    text?: string;
    required?: boolean;
}
/** The sections of a template's description; every one is optional. */
export interface SolutionDetails {
    overview?: string[];
    highlights?: SolutionDetail[];
    features?: SolutionDetail[];
    applications?: SolutionDetail[];
    connections?: SolutionDetail[];
    notifications?: string;
    emulator?: string;
    /** Texts for the pages, alarms and keys; the server puts them into {@link SolutionHighlights}. */
    pages?: any[];
    alarms?: any[];
    dataKeys?: SolutionDataKey[];
}
export type SolutionChangeKind = 'added' | 'changed' | 'fixed';
export declare const solutionChangeKinds: SolutionChangeKind[];
/** What changed in one version of a template. */
export interface SolutionRelease {
    version: string;
    /** YYYY-MM-DD */
    date?: string;
    /** The SENTIENT release it came with. */
    release?: string;
    added?: string[];
    changed?: string[];
    fixed?: string[];
}
/** What a template gives, for its details dialog (with its default parameters). */
export interface SolutionHighlights {
    /** `texts` says what each of the `pages` shows. */
    dashboards: {
        title: string;
        pages: string[];
        texts?: string[];
    }[];
    alarms: {
        name: string;
        severities: string[];
        conditions?: {
            severity: string;
            text: string;
        }[];
    }[];
    dataKeys?: SolutionDataKey[];
    calculations: string[];
    deviceTypes: string[];
    notifications: string[];
    emulator: boolean;
}
/** "1.2.0" > "1.10.0"? Compared part by part as numbers. */
export declare function newerVersion(a: string, b: string): boolean;
/** Dashboards built from a blueprint before it is installed, with simulated values. */
export interface SolutionPreview {
    dashboards: {
        ref: string;
        title: string;
        dashboard: any;
    }[];
    errors: string[];
}
/** The image URL of a screenshot (served as a system image). */
export declare function screenshotUrl(s: SolutionScreenshot, dark?: boolean): string;
/** The picture on a template's card: its close view, else the page's preview. */
export declare function screenshotCoverUrl(s: SolutionScreenshot, dark?: boolean): string;
/** A screenshot's preview (at most 400 px; for cards and covers, not the slideshow). */
export declare function screenshotPreviewUrl(s: SolutionScreenshot, dark?: boolean): string;
/** A mark on a draft item the assistant (or the user) changed. */
export interface SolutionDraftChange {
    section: string;
    ref: string;
    op: 'added' | 'changed' | 'removed';
    by?: string;
    at?: number;
}
export interface SolutionDraft {
    id: string;
    name: string;
    /** SCRATCH, TEMPLATE, COPY or INSTALLED. */
    source: string;
    templateId?: string;
    /** The installed solution this draft updates (install = apply changes). */
    installedName?: string;
    parameters?: any;
    blueprint: any;
    changes?: SolutionDraftChange[] | null;
    version: number;
    createdTime?: number;
    updatedTime?: number;
}
/** A draft in the list (without its blueprint). */
export interface SolutionDraftInfo {
    id: string;
    name: string;
    source: string;
    installedName?: string;
    templateId?: string;
    version: number;
    createdTime: number;
    updatedTime: number;
    counts: {
        [section: string]: number;
    };
}
/** The blueprint's sections with `ref`ed items, as the creator lists them (the server decides the install order). */
export declare const solutionSections: string[];
export interface SolutionValidation {
    valid: boolean;
    errors: string[];
    warnings: string[];
    limits?: string[];
    summary?: {
        [section: string]: number;
    };
}
export interface SolutionJob {
    id: string;
    status: 'RUNNING' | 'DONE' | 'FAILED';
    error?: string;
    log?: string[];
    sections?: [string, {
        total: number;
        done: number;
    }][];
    result?: any;
}
/** One of the tenant's items, for choosing what to copy to another server. */
export interface RelatedItem {
    id: string;
    type: string;
    name: string;
    /** Comes along with what uses it (widgets, images): not selected by itself. */
    auto?: boolean;
}
/** All the tenant's items and how they hang together. */
export interface RelatedItems {
    items: RelatedItem[];
    /** From and to (places in `items`), the kind of link, 1 when "from" works without "to". */
    links: [number, number, string, number][];
}
/** A selection of the tenant's items, to be made into a template or a package. */
export interface CollectRequest {
    name: string;
    category?: string;
    summary?: string;
    description?: string;
    details?: SolutionDetails;
    changelog?: SolutionRelease[];
    version?: string;
    items: string[];
    /** `historyDays`: past telemetry of that many days, 0 for all there is, left out for none. */
    options: {
        attributes: boolean;
        tokens: boolean;
        historyDays?: number;
    };
}
/** The past telemetry in a template: how many values, and the interval when they are averages. */
export interface SolutionHistory {
    days: number;
    values: number;
    everyMs?: number;
    /** After an install: values written here, or why there are none. */
    written?: number;
    error?: string;
}
export type SolutionMatchAction = 'CREATE' | 'USE' | 'REPLACE' | 'UPDATE' | 'COPY' | 'NONE';
/** What was chosen in the Install dialog for a template made from a running server. */
export interface SolutionMatching {
    /** In front of every new name. */
    prefix: string;
    items: {
        [key: string]: {
            action: SolutionMatchAction;
            id?: string;
        };
    };
}
/** What becomes of one item of the package on this server. */
export interface SolutionMatchRow {
    key: string;
    section: string;
    type: string;
    name: string;
    newName: string;
    status: 'NEW' | 'SAME' | 'DIFFERS' | 'MISSING' | 'INSTALLED';
    action: SolutionMatchAction;
    /** Only named in the package: it was not selected. */
    external: boolean;
    required: boolean;
    /** The item of this server. */
    id?: string;
    here?: string;
}
/** A thing left to do by hand after an install. */
export interface SolutionTodo {
    kind: 'credential' | 'secret' | 'actionPassword' | 'provisioning' | 'password' | 'token';
    name: string;
    type?: string;
    detail?: string;
}
/** Names of what was added to an installed solution since its install. */
export interface SolutionAdded {
    assets: string[];
    devices: string[];
    /** Devices that existed before: an uninstall keeps them. */
    attached: string[];
}
export interface InstalledSolution {
    name: string;
    description?: string;
    installedAt?: number;
    template?: {
        id?: string;
        name?: string;
        version?: string;
        parameters?: any;
    };
    counts: {
        [section: string]: number;
    };
    dashboards: {
        id: string;
        name: string;
    }[];
    /** The solution's own users (sign in as one of them to see what they see). */
    users?: {
        id: string;
        name: string;
    }[];
    hasEmulator: boolean;
    emulatorRunning?: boolean;
}
export interface PackageDependency {
    type: 'widgetType' | 'image';
    id: string;
    source: 'system' | 'bundled';
    status: 'present' | 'bundled' | 'missing' | 'conflict';
}
/** What the server found checking a package before importing it. */
export interface PackagePreflight {
    manifest?: {
        name: string;
        slug: string;
        version: string;
        category?: string;
        summary?: string;
        author?: string;
        createdWith?: string;
        minSentientVersion?: string;
        creates?: {
            [section: string]: number;
        };
    };
    signature?: {
        status: 'OFFICIAL' | 'VERIFIED' | 'UNSIGNED' | 'UNKNOWN_KEY' | 'INVALID';
        keyId?: string;
        reason?: string;
        /** What the license server says of an official package. */
        licenseServer?: 'CONFIRMED' | 'REVOKED' | 'UNKNOWN' | 'UNREACHABLE';
    };
    /** The package needs its password first; nothing else is in the report then. */
    encrypted?: boolean;
    wrongPassword?: boolean;
    codeCheck?: PackageCodeCheck;
    server?: string;
    dependencies?: PackageDependency[];
    existing?: {
        templateId: string;
        version: string;
        package: 'newer' | 'same' | 'older';
    } | null;
    template?: {
        valid: boolean;
        errors?: string[];
        warnings?: string[];
    };
    canImport: boolean;
    blockers: string[];
    warnings: string[];
}
export type PackageCodeSeverity = 'HIGH' | 'REVIEW' | 'PASSED';
/** Something in a package's code to look at before it is signed or imported. */
export interface PackageCodeFinding {
    severity: PackageCodeSeverity;
    code: string;
    /** The address or the name it is about. */
    detail: string;
    path: string;
    sample: string;
}
/** A widget, dashboard, rule chain, … of a package that has code or sends data out. */
export interface PackageCodeItem {
    section: string;
    name: string;
    severity: PackageCodeSeverity;
    findings: PackageCodeFinding[];
    code: {
        path: string;
        text: string;
    }[];
}
export interface PackageCodeCheck {
    items: PackageCodeItem[];
    high: number;
    review: number;
}
/** A package made on the server, waiting there to be checked and exported. */
export interface PreparedPackage {
    jobId: string;
    name: string;
    version: string;
    creates?: {
        [section: string]: number;
    };
}
export interface PackageExportOptions {
    official: boolean;
    reviewed?: boolean;
    password?: string;
}
/** What a package is made from: a template, or an installed solution. */
export interface PackageSource {
    templateId?: string;
    installedName?: string;
}
/** Section names as the UI shows them. */
export declare const solutionSectionLabels: {
    [section: string]: string;
};
/** A single Solution hub item: one dashboard, widget, rule chain, calculated field (alarm rule), device profile or analytics pipeline. */
export type SolutionItemType = 'DASHBOARD' | 'WIDGET_TYPE' | 'RULE_CHAIN' | 'CALCULATED_FIELD' | 'DEVICE_PROFILE' | 'ANALYTICS_PIPELINE';
export interface SolutionItemSummary {
    id: string;
    name: string;
    /** `name` in the UI language, when SENTIENT ships a translation of it. */
    displayName?: string;
    itemType: SolutionItemType;
    /** A calculated field's type (ALARM = an alarm rule), a rule chain's type, a widget's type. */
    subType?: string;
    summary?: string;
    description?: string;
    category?: string;
    tags: string[];
    icon?: string;
    author?: string;
    version?: string;
    createdWith?: string;
    system: boolean;
    package?: SolutionPackageOrigin;
    screenshots?: SolutionScreenshot[];
}
/** The hub's kinds of content as the gallery and the pages show them (alarm rules are ALARM calculated fields). */
export interface SolutionHubKind {
    kind: string;
    itemType?: SolutionItemType;
    subType?: string;
    label: string;
    icon: string;
}
export declare const solutionHubKinds: SolutionHubKind[];
/** Whether an item belongs to a kind (calculated fields leave out the alarm rules, which have their own kind). */
export declare function itemOfKind(item: SolutionItemSummary, kind: SolutionHubKind): boolean;
