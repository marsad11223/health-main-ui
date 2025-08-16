import { DataTable } from '@/components/common/data-table';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export interface AssetTypes {
    id: string;
    equipmentName: string;
    serialNumber: string;
    model: string;
    utilization: string;
    status: string;
}

const AssetsTableData = ({ data }: { data: AssetTypes[] | undefined }) => {
    const assetsCols = [
        {
            accessorKey: 'equipmentName',
            header: 'Equipment Name',
        },
        {
            accessorKey: 'serialNumber',
            header: ' Serial Number',
        },
        {
            accessorKey: 'model',
            header: 'Model',
        },
        {
            accessorKey: 'utilizationRate',
            header: 'Utilization Rate',
        },

        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }: { row: { original: AssetTypes } }) => {
                return <StatusBadge>{row.original.status}</StatusBadge>;
            },
        },
        {
            accessorKey: 'action',
            header: 'Action',
            cell({ row }: { row: { original: AssetTypes } }) {
                return (
                    <div className="flex items-center justify-start gap-2">
                        <Link href={`assets/asset/${row.original.id}`}>
                            <Button size={'sm'}>
                                {row.original.status === 'Assigned'
                                    ? 'View'
                                    : 'Assign'}
                            </Button>
                        </Link>
                    </div>
                );
            },
        },
    ];

    return (
        <section>
            <DataTable columns={assetsCols} data={data || []} />
        </section>
    );
};

export default AssetsTableData;
