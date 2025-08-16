'use client';
import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';
import {
    useAddShiftMutation,
    useGetShiftsQuery,
} from '@/store/api-slices/facility/shift-api';
import { format } from 'date-fns';
import { ViewShiftModal } from '@/components/features/dashboard/shift/view-shift-modal';
import { useState } from 'react';
import { toast } from 'sonner';
import { ShiftSchedule } from '@/components/features/dashboard/shift/shift-schedule';
import { useSearchParams } from 'next/navigation';
import { Shift } from '@/lib/constants/schema';

export default function DashboardShiftManagementPage() {
    const searchParams = useSearchParams();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [currentView, setCurrentView] = useState<'day' | 'week' | 'month'>(
        'day',
    );
    const [open, setOpen] = useState(false);
    const [addShift] = useAddShiftMutation();

    const { data: shifts } = useGetShiftsQuery(
        {
            date: format(new Date(currentDate), 'yyyy-MM-dd'),
            search: searchParams.get('search') ?? undefined,
            range: currentView,
        },
        { refetchOnMountOrArgChange: true },
    );

    const createShift = async (shift: Shift) => {
        try {
            const res = await addShift(shift).unwrap();
            if (res.success) {
                setOpen(false);
                toast.success(res.message ?? 'Shift created successfully');
            } else {
                toast.error(res.message ?? 'Failed to create shift');
            }
        } catch (_error: any) {
            // error is already being handled by middleware
        }
    };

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
                    <Button
                        size={'sm'}
                        variant={'default'}
                        onClick={() => setOpen(true)}
                        className="!w-auto sm:inline-flex"
                    >
                        <PlusIcon /> <span>Create Shift</span>
                    </Button>

                    <ViewShiftModal
                        open={open}
                        onOpenChange={setOpen}
                        handler={(data) => createShift(data as any)}
                    />
                </div>
                <div className="grow overflow-hidden">
                    <ShiftSchedule
                        setCurrentDate={setCurrentDate}
                        setCurrentView={setCurrentView}
                        shifts={shifts?.data ?? []}
                    />
                </div>
            </div>
        </div>
    );
}
