import { Shift } from '@/types/types';
import { cn } from '@/lib/utils';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ViewShiftModal from './view-shift-modal';
import { useState } from 'react';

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

interface Props {
    event: Shift;
}
const ShiftEvent: React.FC<Props> = ({ event }) => {
    const [open, setOpen] = useState(false);

    const color = event?.color || randomColor();

    return (
        <>
            <Card
                className={cn(
                    'relative rounded-md border border-gray-300 bg-white p-0 shadow-md',
                )}
                style={{ borderColor: color }}
                onClick={() => setOpen(true)}
            >
                <CardHeader className="p-1">
                    <div className="flex w-full items-center justify-between">
                        <div className="flex items-center justify-start gap-2">
                            <Badge
                                variant={'outline'}
                                className="px-1 py-0 text-xs font-light"
                                style={{
                                    backgroundColor: color,
                                }}
                            >
                                {event?.startTime}
                            </Badge>
                            <Badge
                                variant={'outline'}
                                className="px-1 py-0 text-xs font-light"
                                style={{
                                    backgroundColor: color,
                                }}
                            >
                                {event?.endTime}
                            </Badge>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-0 px-2">
                    <CardTitle className="text-sm font-semibold">
                        {event?.title ? event?.title : 'Morning Shift'}
                    </CardTitle>
                    <CardDescription className="text-xs text-gray-500">
                        Department:
                        <span className="font-medium text-gray-800">
                            {event?.department}
                        </span>
                    </CardDescription>

                    <CardDescription className="text-xs text-gray-500">
                        Shift Duration:
                        <span className="font-medium text-gray-800">2 hrs</span>
                    </CardDescription>

                    <CardDescription className="text-xs text-gray-500">
                        Other on Call:
                    </CardDescription>
                </CardContent>
            </Card>
            <ViewShiftModal
                open={open}
                onOpenChange={() => setOpen(false)}
                shift={event}
            />
        </>
    );
};
export default ShiftEvent;
