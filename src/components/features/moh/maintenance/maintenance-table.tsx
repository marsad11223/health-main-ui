import { DataTable } from '@/components/common/data-table';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export interface MaintenanceTypes {
    id: string;
    facility: string;
    deviceName: string;
    modelNumber: string;
    status: 'Pending' | 'In Progress' | 'Resolved';
    reportedDate: string;
}

const MaintenanceTable = ({
    data,
}: {
    data: MaintenanceTypes[] | undefined;
}) => {
    const maintenanceCols = [
        {
            accessorKey: 'facility',
            header: 'Facility',
        },
        {
            accessorKey: 'deviceName',
            header: 'Device Name',
        },
        {
            accessorKey: 'modelNumber',
            header: 'Model Number',
        },
        {
            accessorKey: 'status',
            header: 'Status',

            cell: ({ row }: { row: { original: MaintenanceTypes } }) => {
                let variant: 'success' | 'warning' | 'destructive' | 'primary';
                switch (row.original.status) {
                    case 'Resolved':
                        variant = 'success';
                        break;
                    case 'Pending':
                        variant = 'destructive';
                        break;
                    case 'In Progress':
                        variant = 'primary';
                        break;
                    default:
                        variant = 'success';
                }
                return (
                    <StatusBadge variant={variant}>
                        {row.original.status}
                    </StatusBadge>
                );
            },
        },
        {
            accessorKey: 'reportedDate',
            header: 'Reported Date',
        },
        {
            accessorKey: 'action',
            header: 'Action',
            cell: ({ row }: { row: { original: MaintenanceTypes } }) => (
                <Link href={`maintenance/${row.original.id}`}>
                    <Button size="sm">View</Button>
                </Link>
            ),
        },
    ];

    return (
        <section>
            <DataTable
                columns={maintenanceCols}
                data={data || []}
                pagination={{
                    page: 1,
                    pageSize: 10,
                    totalCount: data?.length || 0,
                }}
            />
        </section>
    );
};

export default MaintenanceTable;
