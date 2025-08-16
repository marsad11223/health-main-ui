'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';
import { useParams } from 'next/navigation';

interface Device {
    id: number;
    facilityName: string;
    deviceName: string;
    modelNumber: string;
    status: string;
    dateAdded: string;
    workflowStatus: string;
}

type Props = {
    data: Device[];
    pagination?: TablePagination;
};

export function DevicesTable({ data, pagination }: Props) {
    const params = useParams();
    const mohId = params.mohId as string;

    const columns: ColumnDef<Device>[] = [
        {
            accessorKey: 'facilityName',
            header: 'Facility Assigned',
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
            cell({ row }) {
                let variant = '';
                switch (row.original.status) {
                    case 'Assigned':
                        variant = 'success';
                        break;
                    case 'Under Maintenance':
                        variant = 'warning';
                        break;
                    case 'Pending Assignment':
                        variant = 'disabled';
                        break;
                    case 'Decommissioned':
                        variant = 'destructive';
                        break;
                    default:
                        variant = 'disabled';
                        break;
                }
                return (
                    <StatusBadge variant={variant as any}>
                        {row.original.status}
                    </StatusBadge>
                );
            },
        },
        {
            accessorKey: 'dateAdded',
            header: 'Date Added',
        },
        {
            accessorKey: 'action',
            header() {
                return <div className="text-right">Action</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end gap-1">
                        <Button asChild>
                            <Link
                                href={ROUTES.moh
                                    .dashboard(mohId)
                                    .programs.uhc.deviceDetails(
                                        row.original.id.toString(),
                                    )}
                            >
                                View
                            </Link>
                        </Button>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
