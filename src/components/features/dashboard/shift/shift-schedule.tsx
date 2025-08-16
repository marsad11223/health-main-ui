'use client';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './shift.css';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import { ShiftCard } from './shift-card';
import { useMemo } from 'react';
import { Clock } from 'lucide-react';
import CustomToolbar from '../../professionals/shift/CustomToolBar';
import { Shift } from '@/lib/constants/schema';

const locales = {
    'en-US': enUS,
};

const colors = [
    '#2EE6CA',
    '#FFCB33',
    '#FF6633',
    '#E62E7B',
    '#8833FF',
    '#4CC7FF',
];

const randomColor = () => {
    if (typeof window === 'undefined') return '';
    return colors[Math.floor(Math.random() * colors.length)];
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
    getDay,
    locales,
});

export function ShiftSchedule({
    shifts,
    setCurrentDate,
    setCurrentView,
}: {
    shifts: Shift[];
    setCurrentDate: (date: Date) => void;
    setCurrentView: (view: 'day' | 'week' | 'month') => void;
}) {
    const events = useMemo(() => {
        const formattedEvents = shifts.map((shift) => {
            const [year, month, day] = shift.startDate.split('-').map(Number);
            const [hours, minutes] = shift.startTime.split(':').map(Number);

            const [endYear, endMonth, endDay] = shift.endDate
                .split('-')
                .map(Number);
            const [endHours, endMinutes] = shift.endTime.split(':').map(Number);

            const start = new Date(year, month - 1, day, hours, minutes);
            const end = new Date(
                endYear,
                endMonth - 1,
                endDay,
                endHours,
                endMinutes,
            );

            return {
                ...shift,
                start,
                end,
                title: shift.shiftNote,
            };
        });

        return formattedEvents;
    }, [shifts]);

    return (
        <div className="flex size-full flex-col">
            <div className="w-full grow overflow-hidden rounded-b-md bg-white p-3 drop-shadow-sm sm:p-6">
                <Calendar
                    className="h-full w-full overflow-x-auto"
                    localizer={localizer}
                    events={events}
                    views={[Views.WEEK, Views.DAY, Views.MONTH]}
                    defaultView={Views.WEEK}
                    onNavigate={(date) => {
                        setCurrentDate(date);
                    }}
                    onView={(view) => {
                        setCurrentView(view as any);
                    }}
                    components={{
                        toolbar: CustomToolbar,
                        timeGutterHeader: () => (
                            <div className="flex size-full items-center justify-center p-2">
                                <Clock className="size-5" />
                            </div>
                        ),
                        header: ({ date }: any) => (
                            <div className="flex items-center justify-center gap-1 py-2">
                                <span className="hidden md:inline-flex">
                                    {format(date, 'EEEE')}
                                </span>
                                <span className="block md:hidden">
                                    {format(date, 'EEE')}
                                </span>

                                <span className="sr-only sm:not-sr-only">
                                    {format(date, 'dd')}
                                </span>
                            </div>
                        ),

                        event: ({ event }: any) => (
                            <ShiftCard
                                color={randomColor()}
                                shift={event}
                                className="h-full min-h-max w-full bg-white"
                            />
                        ),
                    }}
                />
            </div>
        </div>
    );
}
