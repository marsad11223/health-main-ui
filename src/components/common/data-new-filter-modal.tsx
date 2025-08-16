'use client';

import { ReactNode, useCallback, useEffect, useState } from 'react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { ChevronRight, ListFilter } from 'lucide-react';
import { Separator } from '../ui/separator';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Checkbox } from '../ui/checkbox';

export interface DataFilterOption<T> {
    label: string;
    key: keyof T;
    options: {
        label: string;
        value: string;
    }[];
}

export interface DataFilterModalProps<T> {
    trigger?: ReactNode;
    filters: DataFilterOption<T>[];
}

export function DataNewFilterModal<T>({
    trigger,
    filters,
}: DataFilterModalProps<T>) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();
    const [activeFilter, setActiveFilter] = useState<keyof T | null>(null);

    /** Extract only filters prefixed with "filter_" */
    const getFiltersFromSearchParams = useCallback(() => {
        const filters: Record<string, string[]> = {};
        searchParams.forEach((value, key) => {
            if (key.startsWith('filter_')) {
                filters[key] = value.split(',');
            }
        });
        return filters;
    }, [searchParams]);

    const updateSearchParams = useCallback(
        (key: keyof T, values: string[]) => {
            const params = new URLSearchParams(searchParams);

            if (values.length > 0) {
                params.set(`filter_${key as string}`, values.join(','));
            } else {
                params.delete(`filter_${key as string}`);
            }

            replace(`${pathname}?${params.toString()}`);
        },
        [searchParams, pathname, replace],
    );

    const getSelectedFilters = useCallback(
        (key: keyof T): string[] => {
            return (
                searchParams.get(`filter_${key as string}`)?.split(',') || []
            );
        },
        [searchParams],
    );

    const handleFilterChange = (
        key: keyof T,
        value: string,
        checked: boolean,
    ) => {
        const existingValues = getSelectedFilters(key);
        const updatedValues = checked
            ? [...new Set([...existingValues, value])]
            : existingValues.filter((v) => v !== value);
        updateSearchParams(key, updatedValues);
    };

    const clearFilters = () => {
        const params = new URLSearchParams(searchParams);

        // Remove only filters, keeping other params like `tab`, `page`, etc.
        [...params.keys()].forEach((key) => {
            if (key.startsWith('filter_')) {
                params.delete(key);
            }
        });

        replace(`${pathname}?${params.toString()}`);
    };

    useEffect(() => {
        // Trigger effect when search params change
    }, [searchParams]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                {trigger || (
                    <Button size={'sm'} variant={'outline'}>
                        <ListFilter strokeWidth={2.5} />
                        <span>Filter</span>
                    </Button>
                )}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mr-3 w-40 rounded-2xl md:mr-2 md:w-56">
                {activeFilter ? (
                    // Show second-level options
                    <div className="w-56 pr-4">
                        <Button
                            onClick={() => setActiveFilter(null)}
                            variant="ghost"
                            size="sm"
                            className="h-8 justify-start px-2 text-xs hover:bg-white"
                        >
                            ← Back
                        </Button>
                        <Separator className="" />
                        {filters
                            ?.find((f) => f.key === activeFilter)
                            ?.options?.map((option) => {
                                const isChecked =
                                    activeFilter !== null
                                        ? getSelectedFilters(
                                              activeFilter,
                                          ).includes(option.value)
                                        : false;
                                return (
                                    <DropdownMenuCheckboxItem
                                        key={option.value}
                                        onCheckedChange={(checked) =>
                                            activeFilter !== null &&
                                            handleFilterChange(
                                                activeFilter,
                                                option.value,
                                                checked,
                                            )
                                        }
                                        className="flex cursor-pointer items-center gap-5 pb-3 pl-1"
                                    >
                                        <Checkbox
                                            checked={isChecked}
                                            tabIndex={-1}
                                        />
                                        {option.label}
                                    </DropdownMenuCheckboxItem>
                                );
                            })}
                    </div>
                ) : (
                    // Show top-level filter list
                    filters?.map((filter) => (
                        <Button
                            key={filter.key as string}
                            variant="ghost"
                            className="h-8 w-full justify-start px-2 pr-4"
                            onClick={() => setActiveFilter(filter.key)}
                        >
                            {' '}
                            {filter.label}
                            <ChevronRight className="ml-auto" />
                        </Button>
                    ))
                )}

                {Object.keys(getFiltersFromSearchParams()).length > 0 && (
                    <>
                        <Separator />
                        <Button
                            size={'sm'}
                            variant={'outline'}
                            onClick={clearFilters}
                            className="mr-4"
                        >
                            Clear all filters
                        </Button>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
