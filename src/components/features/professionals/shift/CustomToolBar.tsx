// components/CustomToolbar.tsx
import { Views } from 'react-big-calendar';
import { Calendar } from '@/components/ui/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SearchInput } from '@/components/common/search-input';
// import { Shift } from '@/types/types';
// Removed incorrect import

const CustomToolbar: any = ({ label, onNavigate, onView, view, date }: any) => {
    return (
        <div className="flex w-full flex-col items-center justify-start gap-4 p-4 md:flex-row">
            {/* Left Section - Navigation */}
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate('TODAY')}
                >
                    Today
                </Button>

                <div className="col-span-3 flex items-center sm:col-span-2 sm:columns-2 md:items-stretch">
                    <Button
                        type="button"
                        size={'sm'}
                        variant={'ghost'}
                        onClick={() => onNavigate('PREV')}
                        className="w-9 rounded-xl border-0 bg-white text-gray-400 shadow-none hover:text-gray-500 focus:relative md:hover:bg-gray-50"
                    >
                        <span className="sr-only">Previous</span>
                        <ChevronLeftIcon
                            className="h-5 w-5"
                            aria-hidden="true"
                        />
                    </Button>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button type="button" size={'sm'} variant={'ghost'}>
                                <span className="flex gap-2">
                                    <span className="hidden md:block">
                                        {label}{' '}
                                    </span>
                                    <span className="md:hidden">{label}</span>
                                </span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={(selectedDate) => {
                                    if (selectedDate) {
                                        onNavigate('DATE', selectedDate);
                                    }
                                }}
                                autoFocus
                            />
                        </PopoverContent>
                    </Popover>

                    <Button
                        type="button"
                        size={'sm'}
                        variant={'ghost'}
                        onClick={() => onNavigate('NEXT')}
                        className="w-9 rounded-xl border-0 bg-white text-gray-400 shadow-none hover:text-gray-500 focus:relative md:hover:bg-gray-50"
                    >
                        <span className="sr-only">Next</span>
                        <ChevronRightIcon
                            className="h-5 w-5"
                            aria-hidden="true"
                        />
                    </Button>
                </div>
            </div>
            {/* Middle Section - Views */}

            <div className="relative z-0 col-span-full grid h-9 grid-cols-3 overflow-hidden rounded-lg border shadow-sm sm:col-span-2">
                {['day', 'week', 'month'].map((v, index) => (
                    <button
                        key={v}
                        type="button"
                        onClick={() => onView(v as keyof typeof Views)}
                        className={cn(
                            'px-4 capitalize duration-200',
                            {
                                'border-l': index > 0,
                            },
                            {
                                'bg-gray-100 text-gray-900': v === view,
                            },
                        )}
                    >
                        {v}
                    </button>
                ))}
            </div>

            {/* Right Section - Search */}

            <SearchInput placeholder="Search your calendar" className="h-9" />
        </div>
    );
};

export default CustomToolbar;
