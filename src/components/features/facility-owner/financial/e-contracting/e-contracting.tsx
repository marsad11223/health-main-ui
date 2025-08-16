'use client';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { File, Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { useMemo, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import { DataTable } from '@/components/common/data-table';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Loader from '@/components/ui/loader';

const FacilityOwnerEContracting = () => {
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
        currentTab: 'EContracting',
        id: '',
    });

    // Handle edit action
    const onEdit = React.useCallback(({ id }: { id: string }) => {
        console.log('Edit action clicked', id);
    }, []);

    const stats = [
        { title: 'Total Contracts', value: 250 },
        { title: 'Active Contracts', value: 50 },
        { title: 'Expired Contracts', value: 12 },
        { title: 'Expiring this Quarter', value: 8 },
    ];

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
            { accessorKey: 'contractId', header: 'Contract ID' },
            { accessorKey: 'facilityName', header: 'Facility Name' },
            { accessorKey: 'contractTerm', header: 'Contract Term' },
            { accessorKey: 'startDate', header: 'Start Date' },
            { accessorKey: 'endDate', header: 'End Date' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }: { row: { original: { status: string } } }) {
                    return (
                        <div>
                            <StatusBadge>{row?.original?.status}</StatusBadge>
                        </div>
                    );
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: { original: { id: string } } }) => (
                    <Button
                        size={'sm'}
                        onClick={() => onEdit({ id: row.original.id })}
                    >
                        View
                    </Button>
                ),
            },
        ],
        [onEdit],
    );

    return (
        <section>
            <section className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
                {stats?.map(
                    (stat: { title: string; value: number }, index: number) => (
                        <DashboardStatsCard
                            key={index}
                            title={stat.title}
                            value={stat.value.toString()} // Ensuring string conversion
                        />
                    ),
                )}
            </section>

            <h2 className="mb-3 font-bold capitalize text-black">
                All EContracting
            </h2>

            <Loader visible={isLoading || isFetching} />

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

            {data && data?.success && data.data && (
                <DataTable
                    data={data?.data as any}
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

export default FacilityOwnerEContracting;
