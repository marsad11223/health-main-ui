'use client';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { File, Plus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useMemo, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import { DataTable } from '@/components/common/data-table';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Loader from '@/components/ui/loader';

const FacilityOwnerClaims = () => {
    const PAGE_LIMIT = 10;
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');

    const [showAdd, setShowAdd] = useState(false);
    const filters = getFiltersFromSearchParams(searchParams);

    console.log(showAdd);

    // Fetch Health Professionals - Temporary to just remove errors
    const { data, isLoading, isFetching } = useGetOwnerFinancialDetailsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: searchParams.get('search') || '',
        currentTab: 'Claims',
        id: '',
    });

    // Handle edit action
    const onEdit = React.useCallback(
        (data: string) => {
            router.push(
                `${ROUTES.facility.dashboard('1').management.payments}/${data}`,
            );
        },
        [router],
    );

    const stats = [
        { title: 'Total Number of Claims', value: 250 },
        { title: 'Total Value of Claims', value: 50 },
        { title: 'Approved Claims Value', value: 12 },
        { title: 'Pending Claims Value', value: 8 },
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
            { accessorKey: 'facilityName', header: 'Facility Name' },
            {
                accessorKey: 'patient',
                header: 'Patient',
            },
            { accessorKey: 'amount', header: 'Amount' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }: { row: { original: { status: string } } }) {
                    return <StatusBadge>{row.original.status}</StatusBadge>;
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: { original: { id: string } } }) => (
                    <Button size={'sm'} onClick={() => onEdit(row.original.id)}>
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

            <h2 className="mb-3 font-bold capitalize text-black">All Claims</h2>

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
                    data={(data?.data as any) || []}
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

export default FacilityOwnerClaims;
