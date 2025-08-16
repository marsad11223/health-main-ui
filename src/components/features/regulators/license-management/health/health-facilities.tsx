'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import React, { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import { useGethealthFacilitiesQuery } from '@/store/api-slices/regulators/license/health-api';
import { ROUTES } from '@/lib/constants/routes';
import { getFiltersFromSearchParams } from '@/lib/utils';

export default function HealthFacilities() {
    const PAGE_LIMIT = 5;
    const searchParams = useSearchParams();
    const router = useRouter();

    const filters = getFiltersFromSearchParams(searchParams);
    const [showAdd, setShowAdd] = React.useState(false);
    console.log(showAdd);

    const { data, isLoading, isFetching } = useGethealthFacilitiesQuery({
        page: searchParams.get('page') ?? '1',
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
        filters,
    });

    const onEdit = React.useCallback(
        (id: string) => {
            router.push(
                `${ROUTES.regulator.dashboard('1').licenseManagement.healthProfessionals}/health-facility/${id}`,
            );
        },
        [router],
    );

    const columns: ColumnDef<any>[] = useMemo(
        () => [
            {
                id: 'select',
                header: ({ table }) => (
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
                cell: ({ row }) => (
                    <Checkbox
                        checked={row.getIsSelected()}
                        onCheckedChange={(value) => row.toggleSelected(!!value)}
                        aria-label="Select row"
                    />
                ),
                enableSorting: false,
                enableHiding: false,
            },
            {
                accessorKey: 'facilityName',
                header: 'Facility Name',
            },
            {
                accessorKey: 'category',
                header: 'Category',
            },
            {
                accessorKey: 'owner',
                header: 'Owner',
            },
            {
                accessorKey: 'facilityType',
                header: 'Facility Type',
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }) {
                    return (
                        <StatusBadge>
                            <div className="size-1.5 rounded-xl bg-[currentColor]"></div>
                            {row.original.status}
                        </StatusBadge>
                    );
                },
            },
            {
                accessorKey: 'action',
                header: 'Action',
                cell({ row }) {
                    return (
                        <Button
                            size={'sm'}
                            onClick={() => onEdit(row.original.id)}
                        >
                            View
                        </Button>
                    );
                },
            },
        ],
        [onEdit],
    );

    return (
        <section>
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Community Health Partner Found"
                        description="Click on “+ Add ” to input new CHP and their details"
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

            <Loader visible={isLoading || isFetching} />
            {data && data.success && data.data && data.data?.length > 0 && (
                <DataTable
                    columns={columns}
                    data={data.data as any[]}
                    pagination={{
                        page: data?.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data?.totalItems,
                    }}
                />
            )}
        </section>
    );
}
