import { Observable } from 'rxjs';
import { WidgetContext } from '@home/models/widget-component.models';
import { EntityId } from '@shared/models/id/entity-id';
/** Id of the dashboard's page `wanted` (given by name or id), null when it has none. */
export declare const dashboardPage: (ctx: WidgetContext, wanted: string) => string | null;
/** Opens the machine's page: back to it when it is where the user came from,
 *  else in the place of this page, so the path at the top stays short. */
export declare const openMachinePage: (ctx: WidgetContext, wanted: string, machine: {
    entityType: string;
    id: string;
    name: string;
}) => void;
/** The asset an entity is in ("Contains"): a sensor's machine, a machine's area. */
export declare const containerOf: (ctx: WidgetContext, entity: EntityId) => Observable<{
    entityType: string;
    id: string;
    name: string;
} | null>;
/** A sensor's machine, with the area the machine is in. */
export declare const machineOf: (ctx: WidgetContext, sensor: EntityId) => Observable<{
    entityType: string;
    id: string;
    name: string;
    area: string;
} | null>;
