export const persistState = (storageKey: string, value: any): void => {
    if (typeof window !== 'undefined') {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
    }
};

export const getInitialState = (storageKey: string): any => {
    if (typeof window === 'undefined') return undefined;

    const savedState = window.localStorage.getItem(storageKey);
    try {
        if (!savedState) {
            return undefined;
        }
        return JSON.parse(savedState ?? `{}`);
    } catch (_e) {
        console.error(`Error loading state : ${storageKey}`);
        return undefined;
    }
};

export const removeState = (storageKey: string): void => {
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.removeItem(storageKey);
        } catch (e) {
            console.log(e);
        }
    }
};
