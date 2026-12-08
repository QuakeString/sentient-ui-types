/**
 * The `${argument}` placeholders of an alarm details template: which are
 * arguments of the rule, which are not, and which are written wrongly
 * (`$(name}`), for the template editor's highlighting and notes.
 */
export type TemplatePartKind = 'text' | 'valid' | 'unknown' | 'broken' | 'typing';
export interface TemplatePart {
    kind: TemplatePartKind;
    text: string;
    /** Where the part starts in the template. */
    start: number;
}
export interface TemplateProblem {
    kind: 'unknown' | 'broken';
    /** 1-based line of the placeholder. */
    line: number;
    token: string;
    name: string;
    /** The argument it most likely means. */
    suggestion?: string;
}
export interface ParsedTemplate {
    parts: TemplatePart[];
    problems: TemplateProblem[];
    /** The `${…` being typed at the caret, when there is one. */
    typing?: {
        start: number;
        prefix: string;
    };
}
export declare function parseTemplate(text: string, args: string[] | null, caret?: number): ParsedTemplate;
/** The argument closest to `name` (by edit distance), when one is close enough. */
export declare function closest(name: string, args: string[] | null): string | undefined;
