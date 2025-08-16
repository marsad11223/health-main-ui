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
    overviewId: string;
};

export default function DashboardStatsOverviewTable({
    data,
    pagination,
    children,
    loading,
    overviewId,
}: Props) {
    const columns: ColumnDef<any>[] = useMemo(() => {
        if (overviewId === 'healthFacilities') {
            return [
                {
                    accessorKey: 'name',
                    header: 'Name',
                },
                {
                    accessorKey: 'licenseNumber',
                    header: 'License Number',
                },
                {
                    accessorKey: 'country',
                    header: 'Country',
                },
                {
                    accessorKey: 'KEPHlevel',
                    header: 'KEPH Level',
                },
                {
                    accessorKey: 'city',
                    header: 'City',
                },
                {
                    accessorKey: 'status',
                    header: 'Status',
                },
            ];
        } else if (overviewId === 'healthProfessionals') {
            return [
                {
                    accessorKey: 'name',
                    header: 'Name',
                },
                {
                    accessorKey: 'licenseNumber',
                    header: 'License Number',
                },
                {
                    accessorKey: 'country',
                    header: 'Country',
                },
                {
                    accessorKey: 'profession',
                    header: 'Profession',
                },
                {
                    accessorKey: 'status',
                    header: 'Status',
                },
            ];
        } else {
            return []; // Default to empty if no matching overviewId
        }
    }, [overviewId]);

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
