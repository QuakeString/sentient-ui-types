import { Params } from '@angular/router';
import { MenuId } from '@core/services/menu.models';
import { GlobalSearchEntityType, GlobalSearchItem } from '@core/http/global-search.service';
import { Authority } from '@shared/models/authority.enum';
export interface FuzzyMatch {
    score: number;
    /** Indices of the matched characters in the original text (for highlighting). */
    indices: number[];
}
/** Scores of the match kinds, best first. */
export declare const MatchScore: {
    exact: number;
    prefix: number;
    wordPrefix: number;
    initials: number;
    substring: number;
    subsequence: number;
};
/**
 * A page match at least this good is listed before the entities: a whole
 * initials match ("rc") or better, after its small length penalty; a synonym's
 * word match (weighted 0.85) stays below it.
 */
export declare const STRONG_MATCH: number;
/** Lower-cased, accent-free, same length as the input (index i maps to i). */
export declare const foldText: (text: string) => string;
/**
 * How well query matches text: exact > prefix > word prefix > initials
 * ("rc" → "Rule chains") > substring > subsequence. Both are compared
 * case- and accent-insensitively. Returns null when it does not match.
 */
export declare const fuzzyMatch: (rawQuery: string, text: string) => FuzzyMatch | null;
export interface TextPart {
    text: string;
    match: boolean;
}
/** Splits text into runs of matched and unmatched characters. */
export declare const highlightParts: (text: string, indices?: number[]) => TextPart[];
/**
 * Extra words a page is found by (English and Vietnamese, accents optional).
 * Matched like a label, but never highlighted.
 */
export declare const pageKeywords: Partial<Record<MenuId | string, string>>;
/**
 * A part of a page that people look for by its own name ("API keys" lives on
 * the AI / MCP settings page). Listed under its host page, only where the
 * host page is in the user's menu.
 */
export interface PageSection {
    id: string;
    /** Translation key of the section's name. */
    name: string;
    /** Menu id of the page that holds it. */
    host: MenuId;
    icon: string;
    keywords: string;
    /** A page of its own under the host page (opened instead of scrolling the host). */
    path?: string;
}
export declare const pageSections: PageSection[];
/**
 * Every query word is the start of a word somewhere in text, in any order
 * ("key api" → "… api key …"). Null when a word is missing.
 */
export declare const allWordsMatch: (rawQuery: string, text: string) => number | null;
/**
 * Once the page has opened, scrolls to the element named text and flashes it;
 * a tab of that name is selected first. Gives up after about 4 s (the page
 * loads its settings from the server).
 */
export declare const revealSection: (doc: Document, text: string) => void;
/** Pages with no menu entry that every signed-in user may open. */
export interface ExtraPage {
    id: string;
    name: string;
    path: string;
    icon: string;
    /** Route guard: the authorities its route admits. */
    auth: Authority[];
}
/** account-routing.module.ts (profile, security and notification settings routes). */
export declare const extraPages: ExtraPage[];
export interface PaletteEntityType {
    type: GlobalSearchEntityType;
    /** The list page; the type is searched only when this menu entry is available. */
    menuId: MenuId;
    /** RBAC resource (role.model.ts), checked for READ; none for sysadmin-only types. */
    resource?: string;
    /** Route guard of the details page (only these authorities can open it). */
    auth: Authority[];
    /** Group title. */
    title: string;
    icon: string;
    detailsUrl: (id: string) => string;
    /** The full list; its table takes ?textSearch=. */
    listUrl: string;
    /** Where a hit opens, when not `detailsUrl(id)` (a list filtered by its name, an editor keyed by more than the id). */
    target?: (item: GlobalSearchItem) => PaletteTarget;
    /** Prefix of its scope (filter chip), for "Show all". */
    prefix?: string;
}
export interface PaletteTarget {
    url: string;
    queryParams?: Params;
}
/** The page of an item's owner (Alt+Enter), for the owner types that have one. */
export declare const ownerTarget: (item: GlobalSearchItem) => PaletteTarget | null;
/** Each type's details route, as declared by its routing module. */
export declare const paletteEntityTypes: PaletteEntityType[];
/** One item's kind, singular ("Dashboard"), for the recent list; titles are plural. */
export declare const paletteEntitySingular: Record<string, string>;
export type PaletteScopeKind = 'commands' | 'pages' | 'entity';
export interface PaletteScope {
    /** What the user types ("d:"). */
    prefix: string;
    kind: PaletteScopeKind;
    entityType?: GlobalSearchEntityType;
    /** Devices that are gateways only. */
    gateways?: boolean;
    /** Chip text. */
    label: string;
    icon: string;
}
export declare const paletteScopes: PaletteScope[];
export type PaletteItemKind = 'page' | 'entity' | 'command' | 'recent' | 'more' | 'ai' | 'scope';
export interface PaletteItem {
    /** Unique within the list (also the option's DOM id suffix). */
    key: string;
    kind: PaletteItemKind;
    icon: string;
    label: string;
    /** Characters of label to highlight. */
    matches?: number[];
    /** Muted path before the label ("Entities ›"). */
    context?: string;
    /** Muted text after the label (entity label, kind). */
    secondary?: string;
    /** Second line. */
    subtitle?: string;
    /** Small chip after the label ("gateway"). */
    chip?: string;
    /** Devices: connection dot (true online, false offline, null unknown → none). */
    online?: boolean | null;
    /** Starred dashboard. */
    starred?: boolean;
    /** Right-hand hint ("Page", "Command", shortcut). */
    hint?: string;
    /** Alt+Enter: the item's owner (a calculated field's device …), and its name for the hint. */
    ownerTarget?: PaletteTarget;
    ownerName?: string;
    /** Opens itself (alarm details) instead of a URL. */
    open?: () => void;
    /** Navigation target; such items can also open in a new tab. */
    url?: string;
    queryParams?: Params;
    /** After opening url: the name of the panel or setting to scroll to. */
    reveal?: string;
    /** Commands. */
    run?: () => void;
    /** Recorded in the recent list when opened. */
    recent?: PaletteRecent;
    score?: number;
}
export interface PaletteGroup {
    key: string;
    title: string;
    items: PaletteItem[];
}
/** A place opened from the palette, kept per user in localStorage. */
export interface PaletteRecent {
    kind: 'page' | 'entity';
    /** Menu id (pages) or entity type. */
    type: string;
    id: string;
    name: string;
    url: string;
    /** Opens the item itself on its page (?openId=, ?skill=, a dashboard state). */
    queryParams?: Params;
    icon: string;
}
/** A recent place's URL with its parameters. */
export declare const recentKey: (r: {
    url: string;
    queryParams?: Params;
}) => string;
/**
 * A recent place's identity: the entity (type and id; the name too where
 * several share an id), else the page's URL. One entry per entity, however
 * it was opened (starred, last visited, from the search).
 */
export declare const recentIdentity: (r: PaletteRecent) => string;
export declare const MAX_RECENT = 8;
export declare const MAX_PAGES = 8;
export declare const recentStorageKey: (userId: string) => string;
