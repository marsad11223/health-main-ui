'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { FacilityEmployee } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';

type Props = {
    data: FacilityEmployee[];
    onEdit: (rowId: string) => void;
    pagination: any;
    module?: string;
};

export default function ClaimsTable({ data, onEdit, pagination }: Props) {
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
            { accessorKey: 'facilityName', header: 'Facility Name' },
            {
                accessorKey: 'patient',
                header: 'Patient',
            },
            { accessorKey: 'amount', header: 'Amount' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }: { row: { original: { status: string } } }) {
                    return <StatusBadge>{row.original.status}</StatusBadge>;
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: { original: { id: string } } }) => (
                    <Button size={'sm'} onClick={() => onEdit(row.original.id)}>
                        View
                    </Button>
                ),
            },
        ],
        [onEdit],
    );

    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
