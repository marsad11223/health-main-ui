'use client';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { File, Plus, PlusIcon } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useMemo } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import { DataTable } from '@/components/common/data-table';
import Loader from '@/components/ui/loader';
import { useGetEmployeeLicenseDataQuery } from '@/store/api-slices/professionals/license/license-api';
import { ROUTES } from '@/lib/constants/routes';

const LicenseManagement = () => {
    const PAGE_LIMIT = 3;
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');

    // Fetch Health Professionals - Temporary to just remove errors
    const { data, isLoading, isFetching } = useGetEmployeeLicenseDataQuery({
        page,
        limit: PAGE_LIMIT,
        id: '',
    });

    // Handle edit action
    const onEdit = React.useCallback(
        ({ id }: { id: string }) => {
            router.push(ROUTES.professionals.dashboard('1').licenseDetails(id));
        },
        [router],
    );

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
            { accessorKey: 'licenseNo', header: 'License No.' },
            { accessorKey: 'IdNumber', header: 'ID Number' },
            { accessorKey: 'licenseType', header: 'License Type' },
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
            <div className="flex justify-end">
                <Button size={'lg'} disabled>
                    <PlusIcon size={20} />
                    Make New Application
                </Button>
            </div>
            <h2 className="mb-3 font-bold capitalize text-black">My License</h2>

            <Loader visible={isLoading || isFetching} />

            {!isLoading && !isFetching && !data && (
                <EmptyState
                    title="No License Found"
                    description="Click on “+ Add ” to input new License and their details"
                    icon={<File className="size-40" />}
                    button={
                        <Button onClick={() => {}} disabled>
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

export default LicenseManagement;
