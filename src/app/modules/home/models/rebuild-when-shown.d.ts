/**
 * A widget that is kept for a dashboard state that is not shown must not be
 * built again: the state entity is that of the state on screen, so it would ask
 * for the readings of an entity it was not made for. It waits until its own
 * state is back.
 */
export declare class RebuildWhenShown {
    private readonly hidden;
    private waiting;
    private again;
    constructor(hidden: () => boolean);
    /** `again` asks anew once the widget is shown. */
    request(build: () => void, again: () => void): void;
    shown(): void;
    cancel(): void;
}
