'use client';

import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { AssetRequisitionType } from '@/types/types';

type Props = {
    data: AssetRequisitionType[];
    onEdit: (rowId: string) => void;
    onDelete: (rowId: string) => void;
    pagination: any;
};

export default function AssetRequisitionTypeTable({
    data,
    onEdit,
    onDelete,
    pagination,
}: Props) {
    const [confirmation, setConfirmation] = useState<boolean>(false);

    const columns: ColumnDef<AssetRequisitionType>[] = useMemo(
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
                accessorKey: 'name',
                header: 'Name',
            },
            {
                accessorKey: 'assetCategory',
                header: 'Asset Category',
            },
            {
                accessorKey: 'description',
                header: 'Description',
            },
            {
                accessorKey: 'action',
                header: 'Action',
                cell({ row }) {
                    return (
                        <div className="flex h-full items-center justify-center gap-2">
                            <Button
                                size="sm"
                                onClick={() => onEdit(row.original.id)}
                                className="!px-3 !py-1"
                            >
                                Edit
                            </Button>
                            <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setConfirmation(true)}
                                className="!px-3 !py-1 font-semibold text-red-500"
                            >
                                Remove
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
                description="Are you sure you want to remove this category?"
                confirmButtonProps={{
                    variant: 'destructive',
                    onClick: () => {
                        // Handle confirmation logic
                        onDelete(data[0].id);
                        setConfirmation(false);
                    },
                    children: <p>Delete</p>,
                }}
            />
        </>
    );
}
