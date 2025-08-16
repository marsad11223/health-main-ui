'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/common/status-badge';
import { ListFilter } from 'lucide-react';
import React, { ReactNode, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export interface BaseFilter {
    key: string;
    label: string;
    type: 'select' | 'text' | 'dateRange';
}

export interface SelectFilter extends BaseFilter {
    type: 'select';
    options: { label: string; value: string }[];
}

export interface TextFilter extends BaseFilter {
    type: 'text';
}

export interface DateRangeFilter extends BaseFilter {
    type: 'dateRange';
}

export type FilterOption = SelectFilter | TextFilter | DateRangeFilter;

type Props = {
    filters: FilterOption[];
    trigger?: ReactNode;
};

export function CommonFilter({ filters, trigger }: Props) {
    const [open, setOpen] = useState(false);
    const [localValues, setLocalValues] = useState<any>({});
    const router = useRouter();
    const searchParams = useSearchParams();

    // Initialize filter values from query params
    useEffect(() => {
        const initialValues: any = {};

        filters?.forEach((filter) => {
            if (filter.type === 'dateRange') {
                initialValues[filter.key] = {
                    from: searchParams.get(`filter_dateRange_from`) || '',
                    to: searchParams.get(`filter_dateRange_to`) || '',
                };
            } else {
                initialValues[filter.key] =
                    searchParams.get(`filter_${filter.key}`) || '';
            }
        });

        setLocalValues(initialValues);
    }, [searchParams, filters]);

    // Apply filters by updating URL query params
    const handleApplyFilters = () => {
        const params = new URLSearchParams(searchParams.toString());

        filters?.forEach((filter) => {
            const value = localValues[filter.key];

            // Clear existing filter params first
            params.delete(`filter_${filter.key}`);
            if (filter.type === 'dateRange') {
                params.delete(`filter_${filter.key}_from`);
                params.delete(`filter_${filter.key}_to`);
            }

            // Handle empty or invalid values
            if (!value || (typeof value === 'string' && value.trim() === '')) {
                return;
            }

            if (filter.type === 'dateRange') {
                const from = value.from?.trim?.();
                const to = value.to?.trim?.();

                // Only add if both dates are valid
                if (from && to) {
                    params.set(`filter_${filter.key}_from`, from);
                    params.set(`filter_${filter.key}_to`, to);
                }
            } else {
                // Only add if non-empty string
                if (typeof value === 'string' && value.trim() !== '') {
                    params.set(`filter_${filter.key}`, value.trim());
                }
            }
        });

        router.push(`?${params.toString()}`);
        setOpen(false);
    };

    const updateValue = (key: string, value: any) => {
        setLocalValues((prev: any) => ({ ...prev, [key]: value }));
    };

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                {trigger || (
                    <Button size="sm" variant="outline">
                        <ListFilter strokeWidth={2.5} />
                        <span>Filter</span>
                    </Button>
                )}
            </DropdownMenuTrigger>

            <DropdownMenuContent className="mb-4 mr-20 max-h-[27rem] overflow-auto">
                <div className="space-y-4">
                    <div>
                        <h2 className="text-xl font-semibold">Filters</h2>
                        <p className="text-sm text-muted-foreground">
                            Apply filters to refine data
                        </p>
                    </div>

                    {filters?.map((filter) => {
                        const value = localValues[filter.key];

                        switch (filter.type) {
                            case 'select':
                                return (
                                    <div key={filter.key}>
                                        <div className="flex w-full items-center justify-between">
                                            <label className="text-sm font-medium">
                                                {filter.label}
                                            </label>

                                            <Button
                                                variant={'ghost'}
                                                size={'sm'}
                                                className="text-blue-600"
                                                onClick={() =>
                                                    updateValue(filter.key, '')
                                                }
                                            >
                                                Reset
                                            </Button>
                                        </div>
                                        {filter.label === 'Workflow State' ||
                                        filter.label === 'status' ? (
                                            <Select
                                                value={value}
                                                onValueChange={(val) =>
                                                    updateValue(filter.key, val)
                                                }
                                            >
                                                <SelectTrigger>
                                                    {value ? (
                                                        <StatusBadge
                                                            variant={
                                                                value ===
                                                                'Pending DHA Approval'
                                                                    ? 'warning'
                                                                    : 'success'
                                                            }
                                                        >
                                                            {
                                                                filter.options.find(
                                                                    (opt) =>
                                                                        opt.value ===
                                                                        value,
                                                                )?.label
                                                            }
                                                        </StatusBadge>
                                                    ) : (
                                                        <span className="text-muted-foreground">
                                                            {`Select ${filter.label}`}
                                                        </span>
                                                    )}
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {filter.options.map(
                                                        (opt) => (
                                                            <SelectItem
                                                                key={opt.value}
                                                                value={
                                                                    opt.value
                                                                }
                                                            >
                                                                <StatusBadge
                                                                    variant={
                                                                        opt.value ===
                                                                        'Pending DHA Approval'
                                                                            ? 'warning'
                                                                            : opt.value ===
                                                                                'rejected'
                                                                              ? 'destructive'
                                                                              : 'success'
                                                                    }
                                                                >
                                                                    {opt.label}
                                                                </StatusBadge>
                                                            </SelectItem>
                                                        ),
                                                    )}
                                                </SelectContent>
                                            </Select>
                                        ) : (
                                            <Select
                                                value={value}
                                                onValueChange={(val) =>
                                                    updateValue(filter.key, val)
                                                }
                                            >
                                                <SelectTrigger>
                                                    <SelectValue
                                                        placeholder={`Select ${filter.label}`}
                                                    />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {filter.options.map(
                                                        (opt) => (
                                                            <SelectItem
                                                                key={opt.value}
                                                                value={
                                                                    opt.value
                                                                }
                                                            >
                                                                {opt.label}
                                                            </SelectItem>
                                                        ),
                                                    )}
                                                </SelectContent>
                                            </Select>
                                        )}
                                    </div>
                                );

                            case 'text':
                                return (
                                    <div key={filter.key}>
                                        <div className="flex w-full items-center justify-between">
                                            <label className="text-sm font-medium">
                                                {filter.label}
                                            </label>

                                            <Button
                                                variant={'ghost'}
                                                size={'sm'}
                                                className="text-blue-600"
                                                onClick={() =>
                                                    updateValue(filter.key, '')
                                                }
                                            >
                                                Reset
                                            </Button>
                                        </div>
                                        <Input
                                            value={value || ''}
                                            onChange={(e) =>
                                                updateValue(
                                                    filter.key,
                                                    e.target.value,
                                                )
                                            }
                                            placeholder={`Enter ${filter.label}`}
                                        />
                                    </div>
                                );

                            case 'dateRange':
                                return (
                                    <div key={filter.key}>
                                        <div className="flex w-full items-center justify-between">
                                            <label className="text-sm font-medium">
                                                {filter.label}
                                            </label>

                                            <Button
                                                variant={'ghost'}
                                                size={'sm'}
                                                className="text-blue-600"
                                                onClick={() =>
                                                    updateValue(filter.key, '')
                                                }
                                            >
                                                Reset
                                            </Button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div>
                                                <label className="text-xs font-medium">
                                                    From
                                                </label>
                                                <Input
                                                    type="date"
                                                    value={value?.from || ''}
                                                    onChange={(e) =>
                                                        updateValue(
                                                            filter.key,
                                                            {
                                                                ...value,
                                                                from: e.target
                                                                    .value,
                                                            },
                                                        )
                                                    }
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-medium">
                                                    To
                                                </label>
                                                <Input
                                                    type="date"
                                                    value={value?.to || ''}
                                                    onChange={(e) =>
                                                        updateValue(
                                                            filter.key,
                                                            {
                                                                ...value,
                                                                to: e.target
                                                                    .value,
                                                            },
                                                        )
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );

                            default:
                                return null;
                        }
                    })}
                </div>

                <div className="mt-4 flex justify-end gap-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button size="sm" onClick={handleApplyFilters}>
                        Apply
                    </Button>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
