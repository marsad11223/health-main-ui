import { X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { StatusBadge } from './status-badge';

function ActiveFilters() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const handleRemoveFilter = (keyToRemove: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete(keyToRemove);

        // Handle date range removal - remove both from and to parameters
        if (
            keyToRemove === 'filter_dateRange_from' ||
            keyToRemove === 'filter_dateRange_to'
        ) {
            params.delete('filter_dateRange_from');
            params.delete('filter_dateRange_to');
        }

        router.push(`?${params.toString()}`);
    };

    const handleClearAll = () => {
        const params = new URLSearchParams(searchParams.toString());
        Array.from(params.keys()).forEach((key) => {
            if (key.startsWith('filter_')) {
                params.delete(key);
            }
        });
        router.push(`?${params.toString()}`);
    };

    const filterChips = Array.from(searchParams.entries()).reduce(
        (acc: any[], [key, value]) => {
            // 1. Handle date ranges with new format
            if (key === 'filter_dateRange_from') {
                const from = value;
                const to = searchParams.get('filter_dateRange_to');

                if (from && to) {
                    acc.push({
                        key: 'filter_dateRange_from', // Use from key for removal
                        label: `Date Range: ${from} - ${to}`,
                        isDateRange: true,
                        isWorkflowStatus: false,
                    });
                }

                return acc; // ✅ exit after handling
            }

            // 2. Skip _to — handled with _from
            if (key === 'filter_dateRange_to') return acc;

            // 3. Handle regular filters (including workflowStatus)
            if (key.startsWith('filter_')) {
                const filterName = key.replace('filter_', '');
                acc.push({
                    key,
                    label: value.replace(/_/g, ' '),
                    isWorkflowStatus:
                        filterName === 'workflowStatus' ||
                        filterName === 'status',
                });
            }

            return acc;
        },
        [],
    );

    if (filterChips.length === 0) return null;

    console.log('Active Filters:', filterChips);

    return (
        <div className="flex flex-wrap items-center gap-2">
            {filterChips.map((chip) => {
                // Default style for non-status filters

                return (
                    <div
                        key={chip.key}
                        className="flex items-center rounded-md border bg-muted bg-white px-2 py-1 text-sm"
                    >
                        <span className="mr-1 capitalize">
                            {' '}
                            {chip?.isWorkflowStatus ? (
                                <StatusBadge
                                    variant={
                                        chip.label === 'Pending DHA Approval'
                                            ? 'warning'
                                            : 'success'
                                    }
                                >
                                    {chip.label}
                                </StatusBadge>
                            ) : (
                                <>{chip.label} </>
                            )}{' '}
                        </span>
                        <button
                            onClick={() => handleRemoveFilter(chip.key)}
                            className="ml-1 text-gray-500 hover:text-black"
                        >
                            <X size={12} />
                        </button>
                    </div>
                );
            })}
            <button
                className="ml-2 text-sm text-blue-600 hover:underline"
                onClick={handleClearAll}
            >
                Clear All
            </button>
        </div>
    );
}

export default ActiveFilters;
