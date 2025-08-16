'use client';

import { ReactNode, useCallback, useEffect } from 'react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { ListFilter } from 'lucide-react';
import { Separator } from '../ui/separator';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuPortal,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';

export interface DataFilterOption<T> {
    label: string;
    key: keyof T;
    type?: string;
    options: {
        label: string;
        value: string;
    }[];
}

export interface DataFilterModalProps<T> {
    trigger?: ReactNode;
    filters: DataFilterOption<T>[];
}

export function DataFilterModal<T>({
    trigger,
    filters,
}: DataFilterModalProps<T>) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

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
                {filters?.map((filter) => (
                    <DropdownMenuSub key={filter.key as string}>
                        <DropdownMenuSubTrigger>
                            {filter.label}
                        </DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent
                                className="w-36 rounded-xl p-1 md:w-56 md:rounded-2xl md:p-4"
                                sideOffset={30}
                            >
                                {filter?.options &&
                                    filter?.options.map((option) => (
                                        <DropdownMenuCheckboxItem
                                            key={`${filter.key as string}-${option.value}`}
                                            checked={getSelectedFilters(
                                                filter.key,
                                            ).includes(option.value)}
                                            onCheckedChange={(checked) =>
                                                handleFilterChange(
                                                    filter.key,
                                                    option.value,
                                                    checked,
                                                )
                                            }
                                        >
                                            {option.label}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                ))}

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
