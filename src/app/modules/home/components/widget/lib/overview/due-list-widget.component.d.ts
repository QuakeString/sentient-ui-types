import { OverviewWidgetBase } from './overview-widget-base';
import { OverviewEntity, OverviewTone } from './overview.models';
import * as i0 from "@angular/core";
export interface DueListItem {
    title: string;
    /** Key with the days left (negative: late). */
    daysKey: string;
    /** Key that is empty until the work was done once. */
    doneKey: string;
    /** Text after the entity's name, e.g. "every 30 days". */
    text: string;
}
export interface DueListSettings {
    items: DueListItem[];
    /** Amber from this many days before. */
    soonDays: number;
    maxRows: number;
    targetState: string;
}
/** Inspections, services and renewals of many devices in one list, the most
 *  urgent first. */
export declare class DueListWidgetComponent extends OverviewWidgetBase<DueListSettings> {
    protected defaults(): DueListSettings;
    readonly rows: import("@angular/core").Signal<{
        id: string;
        entity: OverviewEntity;
        title: string;
        text: string;
        days: number;
        missing: boolean;
        due: string;
        tone: OverviewTone;
    }[]>;
    readonly loaded: import("@angular/core").Signal<boolean>;
    get canOpen(): boolean;
    open(entity: OverviewEntity): void;
    private dueText;
    static ɵfac: i0.ɵɵFactoryDeclaration<DueListWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<DueListWidgetComponent, "st-due-list-widget", never, {}, {}, never, never, false, never>;
}
