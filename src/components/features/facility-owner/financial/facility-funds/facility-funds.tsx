'use clients';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { File, Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { useMemo, useState } from 'react';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { DataTable } from '@/components/common/data-table';
import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Loader from '@/components/ui/loader';

const FacilityOwnerFacilityFunds = () => {
    const PAGE_LIMIT = 10;
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const filters = getFiltersFromSearchParams(searchParams);

    const [showAdd, setShowAdd] = useState(false);
    console.log(showAdd);

    // Fetch Health Professionals - Temporary to just remove errors
    const { data, isLoading, isFetching } = useGetOwnerFinancialDetailsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: searchParams.get('search') || '',
        currentTab: 'funds',
        id: '',
    });
    const stats = [
        { title: 'Total FIF Balance', value: 8500000 },
        { title: 'Total Amount Disbursed', value: 4500000 },
        { title: 'Improvement Projects', value: 5 },
        { title: 'FIF Utilization Rate', value: '33%' },
    ];

    // columns

    const columns: ColumnDef<any>[] = useMemo(
        () => [
            {
                id: 'select',
                header: ({ table }: { table: any }) => (
                    <Checkbox
                        checked={
                            table.getIsAllPageRowsSelected() ||
                            (table.getIsSomePageRowsSelected() &&
                                'indeterminate')
                        }
                        onCheckedChange={(value) =>
                            table.toggleAllPageRowsSelected(!!value)
                        }
                        aria-label="Select all"
                    />
                ),
                cell: ({ row }: { row: any }) => (
                    <Checkbox
                        checked={row.getIsSelected()}
                        onCheckedChange={(value) => row.toggleSelected(!!value)}
                        aria-label="Select row"
                    />
                ),
                enableSorting: false,
                enableHiding: false,
            },
            { accessorKey: 'fifaccount', header: 'FIF account' },
            {
                accessorKey: 'facilityName',
                header: 'Facilty Name',
            },
            {
                accessorKey: 'credit',
                header: 'Credit (KES)',
            },
            { accessorKey: 'debit', header: 'Debit (KES)' },
            { accessorKey: 'balance', header: 'Balance (KES)' },
            { accessorKey: 'utilization', header: 'Utilization rate %' },
            {
                id: 'action',
                header: 'Action',
                cell: () => (
                    <Button size={'sm'} onClick={() => {}}>
                        View
                    </Button>
                ),
            },
        ],
        [],
    );

    return (
        <section>
            {!isLoading && !isFetching && !data && (
                <EmptyState
                    title="No Health Professional Found"
                    description="Click on “+ Add ” to input new Employees and their details"
                    icon={<File className="size-40" />}
                    button={
                        <Button
                            onClick={() => {
                                setShowAdd(true);
                            }}
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add</span>
                        </Button>
                    }
                />
            )}
            <section className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
                {stats?.map(
                    (
                        stat: { title: string; value: number | string },
                        index: number,
                    ) => (
                        <DashboardStatsCard
                            key={index}
                            title={stat.title}
                            value={stat.value.toString()} // Ensuring string conversion
                        />
                    ),
                )}
            </section>

            <h2 className="mb-3 font-bold capitalize text-black">All funds</h2>

            <Loader visible={isLoading || isFetching} />

            {data && data?.success && Array.isArray(data.data) && (
                <DataTable
                    data={data?.data || []}
                    columns={columns}
                    pagination={{
                        page: data?.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data?.totalItems,
                    }}
                />
            )}
        </section>
    );
};

export default FacilityOwnerFacilityFunds;
