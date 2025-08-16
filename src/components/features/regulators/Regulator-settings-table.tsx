'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Pencil, Trash } from 'lucide-react';
import { useMemo } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import CustomTooltip from '@/components/common/custom-tooltip';
import { DataTable } from '@/components/common/data-table';
import { TablePagination } from '@/types/types';
import { Button } from '@/components/ui/button';

export type License = {
    id: string;
    licenseName: string;
    description: string;
    duration: string;
    fees: string;
    action?: undefined;
};

type Props = {
    data: License[];
    onSave: (rowId: string) => void;
    pagination?: TablePagination;
    loading?: boolean;
    onDelete: (id: string) => void;
};

export default function RegulatorsTable({
    data,
    onSave,
    loading,
    pagination,
    onDelete,
}: Props) {
    const columns: ColumnDef<License>[] = useMemo(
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
                accessorKey: 'licenseName',
                header() {
                    return (
                        <div className="whitespace-nowrap">License Name</div>
                    );
                },
            },
            {
                accessorKey: 'description',
                header: 'Description',
            },
            {
                accessorKey: 'duration',
                header: 'Duration',
            },
            {
                accessorKey: 'licenseFees',
                header: 'License Fees',
            },
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <CustomTooltip text="Edit License">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onSave(row.original.id)}
                                >
                                    <Pencil className="size-5" />
                                </Button>
                            </CustomTooltip>

                            <CustomTooltip text="Delete License">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onDelete(row.original.id)}
                                >
                                    <Trash className="size-5" />
                                </Button>
                            </CustomTooltip>
                        </div>
                    );
                },
            },
        ],
        [onSave, onDelete],
    );
    return (
        <DataTable
            loading={loading}
            pagination={pagination}
            data={data ?? []}
            columns={columns}
        />
    );
}
