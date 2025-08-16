class EventBus {
    eventTarget: EventTarget;
    constructor() {
        this.eventTarget = new EventTarget();
    }

    dispatch(eventName: string, data?: any) {
        this.eventTarget.dispatchEvent(
            new CustomEvent(eventName, { detail: data }),
        );
    }

    listen(eventName: string, callback: (e: Event) => void) {
        this.eventTarget.addEventListener(eventName, (event) =>
            callback((event as CustomEvent).detail),
        );
    }

    remove(eventName: string, callback: (data: any) => void) {
        this.eventTarget.removeEventListener(eventName, callback);
    }
}

export const eventBus = new EventBus();
