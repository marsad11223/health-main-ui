export function debounce<T extends (...args: any[]) => void>(
    func: T,
    wait: number,
    options: { leading?: boolean; trailing?: boolean } = {
        leading: false,
        trailing: true,
    },
) {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    let lastArgs: Parameters<T> | null = null;

    const debouncedFunction = (...args: Parameters<T>) => {
        lastArgs = args;

        if (timeout) {
            clearTimeout(timeout);
        }

        timeout = setTimeout(() => {
            if (options.trailing && lastArgs) {
                func(...lastArgs);
            }
            timeout = null;
        }, wait);
    };

    // Add `.cancel()` method to cancel the debounced function
    debouncedFunction.cancel = () => {
        if (timeout) {
            clearTimeout(timeout);
            timeout = null;
        }
    };

    return debouncedFunction;
}
