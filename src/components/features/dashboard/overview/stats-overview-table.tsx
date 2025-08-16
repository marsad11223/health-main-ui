'use client';

import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { TablePagination } from '@/types/types';

type Props = {
    data: any[];
    pagination?: TablePagination;
    children?: React.ReactNode;
    loading: boolean;
};

export default function DashboardStatsOverviewTable({
    data,
    pagination,
    children,
    loading,
}: Props) {
    const columns: ColumnDef<any>[] = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: 'Name',
            },
            {
                accessorKey: 'licenseNumber',
                header: 'License Number',
            },
            {
                accessorKey: 'facility',
                header: 'Facility',
            },
            {
                accessorKey: 'profession',
                header: 'Profession',
            },
            {
                accessorKey: 'status',
                header: 'Status',
            },
        ],
        [],
    );

    return (
        <DataTable
            loading={loading}
            data={data}
            columns={columns}
            pagination={pagination}
        >
            {children}
        </DataTable>
    );
}
