'use client';
import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { FacilityEmployee } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

type Props = {
    data: FacilityEmployee[];
    onEdit: (rowId: string) => void;
    pagination: any;
    module?: string;
};

export default function RMATable({
    data,
    onEdit,
    pagination,
    module = 'facility',
}: Props) {
    const [confirmation, setConfirmation] = useState<boolean>(false);
    const columns: ColumnDef<FacilityEmployee>[] = useMemo(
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
                accessorKey: 'id',
                header: 'RMA ID',
            },
            {
                accessorKey: 'serialNumber',
                header: 'Serial Number',
            },

            {
                accessorKey: 'assetName',
                header: 'Asset Name',
            },
            {
                accessorKey: 'supplier',
                header: 'Supplier',
            },
            {
                accessorKey: 'dateOfFault',
                header: 'Date Of Fault',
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
                        <div className="flex items-center justify-center gap-2">
                            <Button
                                size={'sm'}
                                onClick={() => onEdit(row.original.idNumber)}
                            >
                                {row?.original?.action}
                            </Button>

                            <Button
                                size={'sm'}
                                variant={'ghost'}
                                onClick={() => setConfirmation(true)}
                                className="font-semibold text-red-500"
                            >
                                Remove
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [onEdit, module],
    );

    return (
        <>
            <DataTable data={data} columns={columns} pagination={pagination} />

            <ConfirmDiaLog
                open={confirmation}
                onOpenChange={setConfirmation}
                title="Confirm Action"
                description="Are you sure you want to remove this employee?"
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
