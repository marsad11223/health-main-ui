'use client';
import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

interface Asset {
    id: string;
    equipmentName: string;
    serialNumber: string;
    model: string;
    quantity: number;
    status: string;
}

type Props = {
    data: Asset[];
    onEdit: (rowId: string) => void;
    pagination: any;
};

export default function AssetsTable({ data, onEdit, pagination }: Props) {
    const [confirmation, setConfirmation] = useState<boolean>(false);
    const columns: ColumnDef<Asset>[] = useMemo(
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
                accessorKey: 'equipmentName',
                header: 'Equipment Name',
            },
            {
                accessorKey: 'serialNumber',
                header: 'Serial Number',
            },
            {
                accessorKey: 'model',
                header: 'Model',
            },
            {
                accessorKey: 'quantity',
                header: 'Quantity',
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
                        <div className="flex items-center justify-start gap-2">
                            <Button
                                size={'sm'}
                                onClick={() => onEdit(row.original.id)}
                            >
                                View
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [onEdit],
    );

    return (
        <>
            <DataTable data={data} columns={columns} pagination={pagination} />

            <ConfirmDiaLog
                open={confirmation}
                onOpenChange={setConfirmation}
                title="Confirm Action"
                description="Are you sure you want to remove this asset?"
                confirmButtonProps={{
                    variant: 'destructive',
                    onClick: () => {
                        // Handle the confirmation action here
                        setConfirmation(false);
                    },
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                }}
            />
        </>
    );
}
