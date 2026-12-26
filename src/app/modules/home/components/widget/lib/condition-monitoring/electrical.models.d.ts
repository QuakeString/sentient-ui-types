import { TranslateService } from '@ngx-translate/core';
import { ElectricalCheckState, ElectricalReadingName, ElectricalStatus, ElectricalUnit } from './condition-monitoring.models';
export interface ElectricalReadingField {
    name: ElectricalReadingName;
    units: ElectricalUnit[];
}
export declare const ELECTRICAL_READINGS: ElectricalReadingField[];
/** Factor to A, V and kW, and of a power factor in percent. */
export declare const electricalFactor: (unit?: ElectricalUnit) => number;
/** Proposes the readings of a meter by the names its keys usually have. */
export declare const matchElectricalKeys: (keys: string[]) => {
    found: { [k in ElectricalReadingName]?: string; };
    neutral: boolean;
};
/** The unit a matched key most likely has, from its name, its value and the rated power. */
export declare const guessElectricalUnit: (name: ElectricalReadingName, key: string, value: number | undefined, ratedKw: number | undefined) => ElectricalUnit | undefined;
export declare const checkColor: (s: ElectricalCheckState) => string;
/** One of the figures at the top. */
export interface ElectricalFigure {
    id: 'load' | 'current' | 'currentUnbalance' | 'voltage' | 'voltageUnbalance' | 'powerFactor' | 'power' | 'cost';
    label: string;
    value: string;
    note: string;
    css: string;
}
/** The words and numbers of the electrical page, the same on every card. */
export declare class ElectricalTexts {
    private translate;
    private locale;
    constructor(translate: TranslateService, locale: string);
    t(key: string, params?: object): string;
    n(v: number | null | undefined, digits: number, unit?: string): string;
    money(e: ElectricalStatus): string;
    figures(e: ElectricalStatus): ElectricalFigure[];
    /** Why a finding that was seen before is not judged now. */
    notJudged(e: ElectricalStatus): string;
    /** The line on top: what stands out, or how the motor is. */
    headline(e: ElectricalStatus): {
        text: string;
        color: string;
    };
    /** What a check looks at: its value, or what is missing. */
    checkNote(e: ElectricalStatus, c: {
        id: string;
        state: ElectricalCheckState;
        why?: string;
    }): string;
}
