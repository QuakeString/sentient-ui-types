import { EventInput } from '@fullcalendar/core';
import { SchedulerEvent } from '@home/pages/reporting/models/report.models';
export declare function expandOccurrences(events: SchedulerEvent[], rangeStart: Date, rangeEnd: Date, timed?: boolean): EventInput[];
