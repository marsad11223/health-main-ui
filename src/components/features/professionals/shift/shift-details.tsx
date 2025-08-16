import { Shift } from '@/types/types';
import React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useMakeRequestMutation } from '@/store/api-slices/professionals/shift-api';

export default function ShiftRequestModal({
    shift,
    onOpenChange,
}: {
    shift: Shift;
    onOpenChange: (open: boolean) => void;
}) {
    const [requestType, setRequestType] = useState<string>('');
    const [note, setNote] = useState<string>('');
    const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});

    const [makeRequest, { isLoading }] = useMakeRequestMutation();

    const handleSubmit = async () => {
        if (
            requestType === 'Shift Reschedule' &&
            (!dateRange.from || !dateRange.to)
        ) {
            alert('Please select a date range for rescheduling');
            return;
        }

        if (requestType === 'Others' && !note.trim()) {
            alert('Please leave a note for your request');
            return;
        }

        const res = await makeRequest({
            shiftId: shift.id,
        });

        if (res) {
            toast.success(
                `Your request for ${requestType} has been submitted successfully!`,
            );
        } else {
            toast.error(
                `Failed to submit your request for ${requestType}. Please try again.`,
            );
        }

        // Reset form and close modal
        setRequestType('');
        setNote('');
        setDateRange({});
        onOpenChange(false);
    };

    return (
        <>
            <div className="grid gap-4 px-1 py-4">
                <div className="space-y-2">
                    <p className="text-sm font-light">
                        Shift type:{' '}
                        <span className="font-medium">{shift.title}</span>{' '}
                    </p>
                    <p className="text-sm font-light">
                        Department:{' '}
                        <span className="font-medium">{shift.department}</span>
                    </p>
                    <p className="text-sm font-light">
                        Shift duration:{' '}
                        <span className="font-medium">
                            {' '}
                            {shift.duration} Time Slot: {shift.startTime} -{' '}
                            {shift.endTime}
                        </span>
                    </p>
                    <p className="text-sm font-light">
                        Shift date:{' '}
                        <span className="font-medium"> {shift.date}</span>
                    </p>
                    <p className="text-sm font-medium">Others on call:</p>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="requestType">
                            Select a request type
                        </Label>
                        <Select
                            onValueChange={setRequestType}
                            value={requestType}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select request type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Shift Reschedule">
                                    Shift Reschedule
                                </SelectItem>
                                <SelectItem value="Others">Others</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {requestType === 'Others' && (
                        <div className="space-y-2">
                            <Label htmlFor="note">Leave a note</Label>
                            <Textarea
                                id="note"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Enter your request details..."
                            />
                        </div>
                    )}

                    {requestType === 'Shift Reschedule' && (
                        <div className="space-y-2">
                            <Label>Select Date Range</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start text-left font-normal"
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateRange.from ? (
                                            dateRange.to ? (
                                                <>
                                                    {format(
                                                        dateRange.from,
                                                        'LLL dd, y',
                                                    )}{' '}
                                                    -{' '}
                                                    {format(
                                                        dateRange.to,
                                                        'LLL dd, y',
                                                    )}
                                                </>
                                            ) : (
                                                format(
                                                    dateRange.from,
                                                    'LLL dd, y',
                                                )
                                            )
                                        ) : (
                                            <span>Pick a date range</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                    className="w-auto p-0"
                                    align="start"
                                >
                                    <Calendar
                                        mode="range"
                                        selected={dateRange as any}
                                        onSelect={(range) =>
                                            setDateRange(range || {})
                                        }
                                        numberOfMonths={2}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                    Cancel
                </Button>
                <Button onClick={handleSubmit} disabled={isLoading}>
                    Make a request
                </Button>
            </div>
        </>
    );
}
