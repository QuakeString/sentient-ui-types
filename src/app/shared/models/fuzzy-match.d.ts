/**
 * Forgiving word matching for in-page searches (the widget properties search):
 * a typed word matches a word of the text exactly, as a prefix, inside it
 * (3+ letters), or with a typo or two (colr, lgend, treshold). Every typed
 * word must match. The server-side widget search ranks the same way.
 */
/** Letters and digits: Latin (Vietnamese included), Greek and Cyrillic. Plain
 *  ranges, not Unicode property escapes, which the app's runtime mishandles. */
export declare const WORD_CHARS = "0-9a-zA-Z\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u1E00-\u1EFF";
export declare const searchWords: (text: string) => string[];
/** Whether the typed word `query` matches the word `word` (both lower case). */
export declare const wordMatches: (query: string, word: string) => boolean;
/** Whether every typed word matches some word of the text. */
export declare const textMatches: (queryWords: string[], textWords: string[]) => boolean;
/**
 * Which of `texts` (as words) match what was typed: those that have it as it
 * is typed, and only when none does those that match with a typing error. So
 * "pump 001" does not bring up pump 101, and "boler" still finds the boiler.
 */
export declare const exactFirst: (query: string, texts: () => string[][]) => (words: string[]) => boolean;
export interface KeyMatch {
    /** Lower is better: 0 the same name, 1 the name starts with what was
     *  typed, 2 a word of the name starts with it (after _ - . / : or a space,
     *  or at a camelCase hump), 3 the name contains it, 4 the name has its
     *  letters in order with gaps (3+ letters typed, e.g. "bqtz" finds
     *  bhutan_qtz_1). */
    rank: number;
    /** Where the typed letters are in the name, for bold. */
    positions: number[];
}
/**
 * How a key name matches what was typed (case ignored), or null. Words
 * typed with spaces between them ("pri i", "holder e2") each have to match
 * the name, in any order; the match is as good as the worst word's.
 */
export declare const matchKeyName: (query: string, name: string) => KeyMatch | null;
/**
 * The items whose key name matches what was typed, best first (see
 * KeyMatch.rank); equally good matches go shorter name first, then A to Z.
 * With nothing typed the list is returned as it is.
 */
export declare const filterByKeyName: <T>(items: T[], query: string, nameOf?: (item: T) => string) => T[];
/**
 * The items one of whose names matches what was typed: by the first name
 * (filterByKeyName), then those only a further name brings (e.g. the id).
 * When none does, those that match with a typing error (textMatches).
 */
export declare const searchByNames: <T>(items: T[], query: string, ...namesOf: ((item: T) => string)[]) => T[];
