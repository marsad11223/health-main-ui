'use client';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { File, Plus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useMemo, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { DataTable } from '@/components/common/data-table';
import { StatusBadge } from '@/components/common/status-badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Loader from '@/components/ui/loader';

const FacilityOwnerPayments = () => {
    const PAGE_LIMIT = 10;
    const router = useRouter();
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
        currentTab: 'Payments',
        id: '',
    });

    // Handle edit action
    const onEdit = useCallback(
        (data: string) => {
            router.push(
                `${ROUTES.facility.dashboard('1').management.payments}/${data}`,
            );
        },
        [router],
    );

    const stats = [
        { title: 'Total Settlements Received', value: 85000 },
        { title: 'Pending Settlements', value: 50 },
        { title: 'Number of Settlements', value: 12 },
        { title: 'Overdue Settlements', value: 8 },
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
            { accessorKey: 'paymentId', header: 'Payment ID' },
            { accessorKey: 'invoiceNumber', header: 'Invoice Number' },
            { accessorKey: 'paymentDate', header: 'Payment Date' },
            { accessorKey: 'amount', header: 'Amount(KES)' },
            { accessorKey: 'paymentMethod', header: 'Payment Method ' },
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
                cell: ({
                    row,
                }: {
                    row: { original: { paymentId: string } };
                }) => (
                    <Button
                        size={'sm'}
                        onClick={() => onEdit(row.original.paymentId)}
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
                All Payments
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

export default FacilityOwnerPayments;
