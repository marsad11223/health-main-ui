'use client';
import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef, VisibilityState } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { FacilityEmployee } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { toast } from 'sonner';
import { VariantProps } from 'class-variance-authority';

type Props = {
    data: FacilityEmployee[];
    onEdit: (rowId: string) => void;
    pagination: any;
    module?: string;
};
const statusVariant: Record<
    string,
    VariantProps<typeof StatusBadge>['variant']
> = {
    Approved: 'success',
    Denied: 'warning',
    'In Review': 'primary',
    'Renewal Review': 'secondary',
    'Info Requested': 'info',
    Expired: 'destructive',
};
export default function DashboardEmployeeTable({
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
                accessorKey: 'licenseNumber',
                header: 'License No.',
            },
            {
                accessorKey: 'idNumber',
                header: 'ID Number',
            },

            {
                accessorKey:
                    module === 'facility' ? 'licenseType' : 'cadreType',
                header: module === 'facility' ? 'License Type' : 'Cadre Type',
            },
            {
                accessorKey: 'role',
                header: 'Role',
                enableHiding: true,
            },
            {
                accessorKey: 'status',
                header: 'License Status',
                cell({ row }) {
                    return (
                        <StatusBadge
                            variant={
                                statusVariant[
                                    row.original
                                        .status as keyof typeof statusVariant
                                ]
                            }
                        >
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
                        <div
                            className={`${module !== 'facility' ? 'flex items-center justify-center gap-2' : ''}`}
                        >
                            <Button
                                size={'sm'}
                                onClick={() => onEdit(row.original.idNumber)}
                            >
                                {row?.original?.action}
                            </Button>

                            {module !== 'facility' && (
                                <Button
                                    size={'sm'}
                                    variant={'ghost'}
                                    onClick={() => setConfirmation(true)}
                                    className="font-semibold text-red-500"
                                >
                                    Remove
                                </Button>
                            )}
                        </div>
                    );
                },
            },
        ],
        [onEdit, module],
    );
    const initialState = useMemo(
        () => ({
            columnVisibility: {
                role: module !== 'facility',
            } as VisibilityState,
        }),
        [module],
    );

    return (
        <>
            <DataTable
                data={data}
                columns={columns}
                pagination={pagination}
                initialState={initialState}
            />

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
                        toast.success('Employee removed successfully');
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
