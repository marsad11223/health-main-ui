import { MoreVertical } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn, getShiftDurationInMinutes } from '@/lib/utils';
import { ViewShiftModal } from './view-shift-modal';
import {
    useDeleteShiftMutation,
    useUpdateShiftMutation,
} from '@/store/api-slices/facility/shift-api';
import { toast } from 'sonner';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { Shift } from '@/lib/constants/schema';

interface Props {
    shift: any; // temporarily using any, replace with Shift type when available
    className?: string;
    color?: string;
}
export function ShiftCard({ shift, className, color }: Props) {
    const [open, setOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const duration = useMemo(() => getShiftDurationInMinutes(shift), [shift]);

    const [updateShift] = useUpdateShiftMutation();
    const [deleteShift] = useDeleteShiftMutation();

    const updateItem = async (shift: Shift) => {
        try {
            const res = await updateShift(shift).unwrap();
            if (res.success) {
                setOpen(false);
                toast.success(res.message ?? 'Shift created successfully');
            } else {
                toast.error(res.message ?? 'Failed to create shift');
            }
        } catch (_error: any) {
            // error is already being handled by middleware
            // toast.error(
            //     error.data?.message ||
            //         error.message ||
            //         'Failed to update asset',
            // );
        }
    };
    function getContrastColor() {
        if (color) {
            const hex = color.replace('#', '');

            const r = parseInt(hex.substring(0, 2), 16);
            const g = parseInt(hex.substring(2, 4), 16);
            const b = parseInt(hex.substring(4, 6), 16);

            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

            return luminance > 186 ? '#000000' : '#FFFFFF';
        }
        return '#000000';
    }

    const handleShiftDelete = async (shift: Shift) => {
        try {
            const res = await deleteShift(shift).unwrap();
            if (res.success) {
                toast.success(res.message ?? 'Shift deleted successfully');
            } else {
                toast.error(res.message ?? 'Failed to delete shift');
            }
        } catch (_error: any) {
            // error is already being handled by middleware
        }
    };

    return (
        <Card
            className={cn(
                'relative rounded-md border border-gray-300 bg-white p-0 shadow-md',
                className,
            )}
            style={{ borderColor: color }}
        >
            <CardHeader className="p-1">
                <div className="flex w-full items-center justify-between">
                    <div className="flex items-center justify-start gap-2">
                        <Badge
                            variant={'outline'}
                            className="px-1 py-0 text-xs font-light"
                            style={{
                                backgroundColor: color,
                                color: getContrastColor(),
                            }}
                        >
                            {shift.startTime}
                        </Badge>
                        <Badge
                            variant={'outline'}
                            className="px-1 py-0 text-xs font-light"
                            style={{
                                backgroundColor: color,
                                color: getContrastColor(),
                            }}
                        >
                            {shift.endTime}
                        </Badge>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 p-0 text-[0.8rem] text-gray-500 hover:text-gray-800"
                        onClick={() => setOpen(true)}
                    >
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                    <ViewShiftModal
                        open={open}
                        onOpenChange={setOpen}
                        shift={shift}
                        handler={(data) =>
                            updateItem({ ...data, id: shift.id } as any)
                        }
                        deleteShift={() => setIsDeleteOpen(true)}
                    />
                </div>
            </CardHeader>

            <CardContent className="p-0 px-2">
                <CardTitle className="text-sm font-semibold">
                    {shift.shiftNote}
                </CardTitle>
                <CardDescription className="text-xs text-gray-500">
                    Department:
                    <span className="font-medium text-gray-800">
                        {shift.department}
                    </span>
                </CardDescription>
                <p className="text-xs text-gray-500">
                    Duration:{' '}
                    <span className="font-medium text-gray-800">
                        {duration < 60
                            ? `${duration}min`
                            : duration % 60 === 0
                              ? `${Math.floor(duration / 60)}Hrs`
                              : `${Math.floor(duration / 60)}Hrs ${duration % 60}min`}
                    </span>
                </p>

                <div>
                    <span className="block text-xs font-medium text-gray-700">
                        Employees:
                    </span>

                    <div className="mt-1 flex space-x-1">
                        <Avatar className="size-3 md:size-8">
                            <AvatarImage src="https://randomuser.me/api/portraits/women/1.jpg" />
                            <AvatarFallback className="text-xs">
                                AA
                            </AvatarFallback>
                        </Avatar>
                        <Avatar className="size-3 md:size-8">
                            <AvatarImage src="https://randomuser.me/api/portraits/women/2.jpg" />
                            <AvatarFallback className="text-xs">
                                BB
                            </AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            </CardContent>

            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this Shift?"
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () => handleShiftDelete(shift),
                    variant: 'destructive',
                }}
            />
        </Card>
    );
}
