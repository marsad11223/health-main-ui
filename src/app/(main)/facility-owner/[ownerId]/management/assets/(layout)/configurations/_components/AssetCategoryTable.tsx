'use client';

import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

type AssetCategory = {
    id: string;
    name: string;
    code: string;
    description: string;
    dateCreated: string;
};

type Props = {
    data: AssetCategory[];
    onView: (rowId: string) => void;
    onDelete: (rowId: string) => void;
    pagination: any;
};

export default function AssetCategoryTable({
    data,
    onView,
    onDelete,
    pagination,
}: Props) {
    const [confirmation, setConfirmation] = useState<boolean>(false);

    const columns: ColumnDef<AssetCategory>[] = useMemo(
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
                accessorKey: 'code',
                header: 'Code',
            },
            {
                accessorKey: 'description',
                header: 'Description',
            },
            {
                accessorKey: 'dateCreated',
                header: 'Date Created',
            },
            {
                accessorKey: 'action',
                header: 'Action',
                cell({ row }) {
                    return (
                        <div className="flex h-full items-center justify-center gap-2">
                            <Button
                                size="sm"
                                onClick={() => onView(row.original.id)}
                                className="!px-3 !py-1"
                            >
                                View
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
        [onView],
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
