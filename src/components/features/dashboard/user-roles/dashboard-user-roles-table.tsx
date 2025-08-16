'use client';

import CustomTooltip from '@/components/common/custom-tooltip';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { Checkbox } from '@/components/ui/checkbox';
import { useMemo } from 'react';
import { FacilityUserRole, TablePagination } from '@/types/types';

type Props = {
    data: FacilityUserRole[];
    pagination?: TablePagination;
    onEdit: (role: FacilityUserRole) => void;
    onDelete: (roleId: string) => void;
};

export default function DashboardUserRoleTable({
    data,
    pagination,
    onEdit,
    onDelete,
}: Props) {
    const columns: ColumnDef<FacilityUserRole>[] = useMemo(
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
                header() {
                    return <div className="whitespace-nowrap">Role Name</div>;
                },
            },
            {
                accessorKey: 'description',
                header: 'Description',
            },
            {
                accessorKey: 'createdAt',
                header: 'Date Created',
                cell({ row }) {
                    return (
                        <div>
                            {format(row.original.createdAt, 'dd/MM/yyyy')}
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
                            <CustomTooltip text="Delete role">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onDelete(row.original.id)}
                                >
                                    <Trash2 className="size-5" />
                                </Button>
                            </CustomTooltip>
                            <CustomTooltip text="Edit role">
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
        [onEdit, onDelete],
    );
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
