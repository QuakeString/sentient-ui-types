import { Ace } from 'ace-builds';
export type tbMetaType = 'object' | 'function' | 'service' | 'property' | 'argument' | 'constant' | 'module';
export type TbEditorCompletions = {
    [name: string]: TbEditorCompletion;
};
export interface FunctionArgType {
    type?: string;
    description?: string;
}
export interface FunctionArg extends FunctionArgType {
    name: string;
    type?: string;
    description?: string;
    optional?: boolean;
}
export interface TbEditorCompletion {
    meta: tbMetaType;
    description?: string;
    type?: string;
    args?: FunctionArg[];
    return?: FunctionArgType;
    children?: TbEditorCompletions;
    /** The text to insert instead of `parent.name`, e.g. `data['a.b']` for a name that isn't an identifier. */
    insert?: string;
}
interface TbEditorAceCompletion extends Ace.SnippetCompletion {
    isTbEditorAceCompletion: true;
    title: string;
    description?: string;
    type?: string;
    args?: FunctionArg[];
    return?: FunctionArgType;
}
export declare class TbEditorCompleter implements Ace.Completer {
    private editorCompletions;
    identifierRegexps: RegExp[];
    constructor(editorCompletions: TbEditorCompletions);
    updateCompletions(completions: TbEditorCompletions): void;
    getCompletions(editor: Ace.Editor, session: Ace.EditSession, position: Ace.Point, prefix: string, callback: Ace.CompleterCallback): void;
    /** Whether `path` (e.g. `data` or `ctx.args`) names an entry with members. */
    hasMembers(path: string): boolean;
    private resolvePath;
    private prepareCompletions;
    private toAceCompletionsList;
    private toAceCompletion;
    getDocTooltip(completion: TbEditorAceCompletion): TbEditorAceCompletion;
    private createDocHTML;
}
export {};
