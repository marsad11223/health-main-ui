'use client';

import { File } from '@/assets/svgs';
import { DataTable } from '@/components/common/data-table';
import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import Loader from '@/components/ui/loader';
import { useGetHealthQualificationsQuery } from '@/store/api-slices/moh/settings/qualification-api';
import { ColumnDef } from '@tanstack/react-table';
import { Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { useMemo, useState } from 'react';

const HealthProfessionalsQualifications = () => {
    const PAGE_LIMIT = 5;

    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');

    const [showAdd, setShowAdd] = useState(false);

    console.log(showAdd);

    const { data, isLoading, isFetching } = useGetHealthQualificationsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        search: search ?? undefined,
    });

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
                accessorKey: 'qualification',
                header: 'Certificate',
            },
            {
                accessorKey: 'duration',
                header: 'Duration',
            },
            {
                accessorKey: 'cirriculum',
                header: 'Curriculum Overview',
            },

            {
                accessorKey: 'action',
                header: 'Action',
                cell() {
                    return <Button size={'sm'}>View</Button>;
                },
            },
        ],
        [],
    );

    return (
        <div>
            <Loader visible={isLoading || isFetching} />

            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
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

            {data && data.success && data.data && data.data.length > 0 && (
                <DataTable
                    data={data?.data}
                    columns={columns}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            )}
        </div>
    );
};

export default HealthProfessionalsQualifications;
