'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { AffiliationRecord } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';

type Props = {
    data: AffiliationRecord[];
    pagination: any;
    module?: string;
    children?: React.ReactNode;
};

export default function AffiliationRecordTable({
    data,
    pagination,
    module = 'facility',
    children,
}: Props) {
    const columns: ColumnDef<AffiliationRecord>[] = useMemo(
        () => [
            { accessorKey: 'name', header: 'Name' },
            { accessorKey: 'licenseNumber', header: 'License No.' },
            { accessorKey: 'facility', header: 'Facility' },
            { accessorKey: 'kephLevel', header: 'KEPH Level' },
            { accessorKey: 'subCounty', header: 'Sub County' },
            {
                accessorKey: 'status',
                header: 'Consent Status',
                cell({ row }) {
                    return (
                        <StatusBadge
                            variant={
                                row.original.status === 'Active'
                                    ? 'success'
                                    : row.original.status === 'Pending'
                                      ? 'warning'
                                      : 'destructive'
                            }
                        >
                            <div className="size-1.5 rounded-xl bg-[currentColor]"></div>
                            {row.original.status}
                        </StatusBadge>
                    );
                },
            },
        ],
        [module],
    );

    return (
        <>
            <DataTable data={data} columns={columns} pagination={pagination}>
                {children}
            </DataTable>
        </>
    );
}
