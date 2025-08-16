declare module 'react-big-calendar' {
    import * as React from 'react';

    export interface CalendarProps<TEvent = object, _TResource = object> {
        localizer: any;
        events: TEvent[];
        startAccessor?: string | ((event: TEvent) => Date);
        endAccessor?: string | ((event: TEvent) => Date);
        titleAccessor?: string | ((event: TEvent) => string);
        date?: Date;
        view?: string;
        views?: string[] | { [key: string]: boolean };
        onView?: (view: string) => void;
        onNavigate?: (date: Date) => void;
        components?: any;
        [key: string]: any;
    }

    export const Calendar: React.FC<CalendarProps>;
    export const Views: { [key: string]: string };

    // 👇 Add this line for the localizer
    export function dateFnsLocalizer(config: any): any;
}
