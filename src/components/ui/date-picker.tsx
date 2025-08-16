'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import 'react-day-picker/style.css';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

export interface Props {
    id?: string;
    label?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    className?: string;
    labelClasses?: string;
    calendarType?: 'month' | 'date';
    value?: Date; // Value from react-hook-form
    onChange?: (date: Date | undefined) => void; // onChange handler from react-hook-form
}

export function DatePicker({
    className,
    label,
    id,
    required,
    labelClasses,
    calendarType = 'date',
    error,
    value,
    onChange,
}: Props) {
    const [date, setDate] = React.useState<Date | undefined>(value);

    const handleDateSelect = (selectedDate: Date | undefined) => {
        setDate(selectedDate);
        onChange?.(selectedDate);
    };

    // Helper to safely format the date (falling back to new Date() if invalid)
    const safeFormat = (d: Date | undefined) => {
        if (d instanceof Date && !isNaN(d.getTime())) {
            return format(d, 'dd/MM/yyyy');
        }
        return 'Select a date';
    };

    return (
        <div className="flex-1 space-y-1">
            {label && (
                <label
                    htmlFor={id}
                    className={`block dark:text-gray-100 ${labelClasses}`}
                >
                    {label}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
            )}
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant={'outline'}
                        className={cn('px-3 py-1 font-normal', className)}
                    >
                        {safeFormat(date)}
                        <CalendarIcon className="ml-2" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect} // Use onSelect for single mode
                        calendarType={calendarType}
                    />
                </PopoverContent>
            </Popover>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
}
