'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Checkbox } from '@/components/ui/checkbox';
import { FacilityLicense, TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';

type Props = {
    data: FacilityLicense[];
    pagination?: TablePagination;
    onView?: (licenseId: string) => void;
};

export default function FacilityLicenseTable({
    data,
    pagination,
    onView,
}: Props) {
    const columns: ColumnDef<FacilityLicense>[] = [
        {
            id: 'select',
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && 'indeterminate')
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
            accessorKey: 'number',
            header: 'License Number',
        },
        {
            accessorKey: 'type',
            header: 'License Type',
        },
        {
            accessorKey: 'issuedDate',
            header: 'Date of Issuance',
            cell({ row }) {
                return (
                    <div>{format(row.original.issuedDate, 'd MMM yyyy')}</div>
                );
            },
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell({ row }) {
                let variant:
                    | 'primary'
                    | 'success'
                    | 'destructive'
                    | 'warning'
                    | undefined;
                switch (row.original.status) {
                    case 'Active':
                        variant = 'success';
                        break;
                    case 'Expired':
                        variant = 'destructive';
                        break;
                    case 'Pending':
                        variant = 'warning';
                        break;
                    default:
                        variant = 'primary';
                }
                return (
                    <StatusBadge variant={variant}>
                        {row.original.status}
                    </StatusBadge>
                );
            },
        },
        {
            accessorKey: 'action',
            header() {
                return <div className="text-right">Action</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end gap-1">
                        <Button onClick={() => onView?.(row.original.id)}>
                            View
                        </Button>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
