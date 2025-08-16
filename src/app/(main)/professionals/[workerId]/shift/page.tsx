'use client';
import { Calendar, Views } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import CustomToolbar from '../../../../../components/features/professionals/shift/CustomToolBar';
import { Clock } from 'lucide-react';
import ShiftEvent from '@/components/features/professionals/shift/shift-event';
import './shift.css';
import { useSearchParams } from 'next/navigation';
import { useGetShiftsQuery } from '@/store/api-slices/facility/shift-api';
import { useMemo, useState } from 'react';

const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
    getDay,
    locales,
});

export default function DashboardShiftManagementPage() {
    const searchParams = useSearchParams();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [currentView, setCurrentView] = useState<'day' | 'week' | 'month'>(
        'day',
    );

    const { data: shifts, isFetching } = useGetShiftsQuery(
        {
            date: format(new Date(currentDate), 'yyyy-MM-dd'),
            search: searchParams.get('search') ?? undefined,
            range: currentView,
        },
        { refetchOnMountOrArgChange: true },
    );

    const events = useMemo(() => {
        const formattedEvents = shifts?.data?.map((shift) => {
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
        <div className="h-[calc(100vh-11rem)] w-full overflow-hidden">
            <div className="container flex h-full flex-col gap-4">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Shift Scheduling</h1>
                        <p className="font-semibold text-gray-500">
                            View and manage Shifts and Requests
                        </p>
                    </div>
                </div>
                <div className="relative grow overflow-hidden bg-white">
                    {isFetching && (
                        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                                <svg
                                    className="size-6 animate-spin text-blue-600"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                                <span className="text-sm font-medium text-blue-600">
                                    Loading shifts...
                                </span>
                            </div>
                        </div>
                    )}
                    <Calendar
                        className="h-full w-full overflow-x-auto"
                        key={currentView}
                        localizer={localizer}
                        events={events as any[]}
                        date={currentDate}
                        views={[Views.WEEK, Views.DAY, Views.MONTH]}
                        defaultView={Views.DAY}
                        view={currentView}
                        onNavigate={(date) => {
                            setCurrentDate(date);
                        }}
                        onView={(view) => {
                            setCurrentView(view as any);
                        }}
                        components={{
                            event: ShiftEvent,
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
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
