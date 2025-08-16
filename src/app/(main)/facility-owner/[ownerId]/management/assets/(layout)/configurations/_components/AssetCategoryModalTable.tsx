'use client';

import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';

export type AssetCategory = {
    id: string;
    name: string;
    code: string;
    description: string;
};

type Props = {
    data: AssetCategory[];
    onEdit: (rowId: string) => void;
    onView?: (rowId: string) => void;
    pagination?: any;
    mode?: 'edit' | 'view';
};

export default function AssetCategoryModalTable({
    data,
    onEdit,
    onView,
    pagination,
    mode = 'edit',
}: Props) {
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
                accessorKey: 'action',
                header: 'Action',
                cell({ row }) {
                    return (
                        <div className="flex h-full items-center justify-center">
                            {mode === 'view' ? (
                                <Button
                                    size="sm"
                                    variant="link"
                                    className="text-primary underline"
                                    onClick={() => onView?.(row.original.id)}
                                >
                                    View
                                </Button>
                            ) : (
                                <Button
                                    size="sm"
                                    variant="link"
                                    className="text-primary underline"
                                    onClick={() => onEdit(row.original.id)}
                                >
                                    Edit
                                </Button>
                            )}
                        </div>
                    );
                },
            },
        ],
        [onEdit, onView, mode],
    );

    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
