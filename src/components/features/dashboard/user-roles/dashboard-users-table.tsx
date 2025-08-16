'use client';

import CustomTooltip from '@/components/common/custom-tooltip';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { CircleSlashIcon, Pencil, Trash2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useMemo } from 'react';
import { FacilityUser, TablePagination } from '@/types/types';

type Props = {
    data: FacilityUser[];
    onEdit: (user: FacilityUser) => void;
    onDelete: (userId: string) => void;
    onBlock: (userId: string) => void;
    pagination?: TablePagination;
};

export default function DashboardUsersTable({
    data,
    onEdit,
    onDelete,
    onBlock,
    pagination,
}: Props) {
    const columns: ColumnDef<FacilityUser>[] = useMemo(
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
                accessorKey: 'firstName',
                header: 'User Name',
                cell({ row }) {
                    return (
                        <div>
                            <p className="font-semibold">
                                {row.original.firstName} {row.original.lastName}
                            </p>
                        </div>
                    );
                },
            },
            {
                accessorKey: 'id',
                header: 'ID Number',
            },
            {
                accessorKey: 'email',
                header: 'Email Address',
            },
            {
                accessorKey: 'role',
                header: 'Role Name',
                cell({ row }) {
                    return (
                        <div>
                            <p className="font-semibold">
                                {row.original.role.name}
                            </p>
                        </div>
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
                            <CustomTooltip text="Delete">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onDelete(row.original.id)}
                                >
                                    <Trash2 className="size-5" />
                                </Button>
                            </CustomTooltip>
                            <CustomTooltip text="Block">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onBlock(row.original.id)}
                                >
                                    <CircleSlashIcon className="size-5" />
                                </Button>
                            </CustomTooltip>
                            <CustomTooltip text="Edit">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onEdit(row.original)}
                                >
                                    <Pencil className="size-5" />
                                </Button>
                            </CustomTooltip>
                        </div>
                    );
                },
            },
        ],
        [onEdit, onDelete, onBlock],
    );
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
