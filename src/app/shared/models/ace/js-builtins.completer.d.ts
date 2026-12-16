/**
 * Standard JavaScript in the script editors: suggestions and colouring for the
 * built-in methods and functions (`x.toFixed(2)`, `Math.round`, `s.includes`,
 * `JSON.parse`, `parseFloat`, ...). Ace's JavaScript mode knows the keywords
 * but not these: its member list predates most of them and it has no
 * completions after a dot.
 *
 * The names come from the browser's own built-ins (the prototypes and static
 * members below), not from a hand list, so nothing standard is missing.
 */
import { Ace } from 'ace-builds';
/** Every built-in member name, for colouring `.name` as a standard function. */
export declare const jsBuiltinMemberNames: () => string[];
/** Highlight rules (Ace `start` state): `.toFixed`, `Math.round`, `parseFloat` as standard functions. */
export declare const jsBuiltinHighlightRules: () => {
    [state: string]: any[];
};
/**
 * Suggests the members after `x.` (statics after `Math.`, `JSON.`, ...; the
 * instance methods after anything else) and the global functions by name.
 *
 * Ace hands every completer the same prefix, and the platform's own completer
 * makes it include dots (`data.r_e1.toFix`), so each suggestion carries the
 * text before the last dot as its own and replaces the whole prefix.
 */
export declare class JsBuiltinsCompleter implements Ace.Completer {
    private knownPath;
    /**
     * @param knownPath whether the editor's own completer lists the members of a
     *   path (`data`, `ctx.args`): those get its list, not every built-in method.
     */
    constructor(knownPath?: (path: string) => boolean);
    getCompletions(_editor: Ace.Editor, _session: Ace.EditSession, _pos: Ace.Point, prefix: string, callback: Ace.CompleterCallback): void;
}
