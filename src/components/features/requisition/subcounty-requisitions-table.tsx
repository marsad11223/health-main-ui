'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import Link from 'next/link';
import { useUpdateWorkflowStatusMutation } from '@/store/api-slices/facility/requisitions/api';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { MoreVertical } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type Props = {
    data: any[];
    pagination?: TablePagination;
    onDispatch?: (id: string) => void;
};

export function SubCountyRequisitionTable({
    data,
    pagination,
    // onDispatch,
}: Props) {
    const [updateStatus] = useUpdateWorkflowStatusMutation();

    const columns: ColumnDef<any>[] = [
        {
            accessorKey: 'facilityName',
            header: 'Facility Name',
        },
        {
            accessorKey: 'deviceRequested',
            header: 'Device Requested',
        },
        {
            accessorKey: 'totalQuantity',
            header: 'Total Quantity',
        },
        {
            accessorKey: 'creation',
            header: 'Date Requested',
            cell({ row }) {
                return format(new Date(row.original.creation), 'yyyy-MM-dd');
            },
        },
        {
            accessorKey: 'facility-details',
            header: 'Facility Details',
            cell({ row }) {
                return (
                    <div className="space-y-2">
                        {row.original.servicePointBreakdown.map(
                            (detail: any, index: number) => (
                                <StatusBadge key={index} variant={'disabled'}>
                                    {detail.serviceDeliveryPoint} :{' '}
                                    {detail.numberOfServiceDesks}
                                </StatusBadge>
                            ),
                        )}
                    </div>
                );
            },
        },
        {
            accessorKey: 'workflowState',
            header() {
                return (
                    <div className="w-full text-center">Workflow Status</div>
                );
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-center">
                        <StatusBadge
                            variant={
                                row.original.workflowState === 'Approved By DHA'
                                    ? 'success'
                                    : 'warning'
                            }
                        >
                            {row.original.workflowState}
                        </StatusBadge>
                    </div>
                );
            },
        },
        {
            accessorKey: 'actions',
            header() {
                return <div className="w-full text-center">Actions</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button size={'icon'} variant={'outline'}>
                                    <MoreVertical />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem
                                    onClick={() =>
                                        handleAction('approve', row.original.id)
                                    }
                                >
                                    Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() =>
                                        handleAction('decline', row.original.id)
                                    }
                                >
                                    Decline
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={`requisitions/${row.original.name}`}
                                    >
                                        View
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];

    const handleAction = async (action: 'approve' | 'decline', id: string) => {
        try {
            await updateStatus({
                action,
                request_id: id,
            }).unwrap();
            toast.success(`Requisition with id ${id} ${action}d successfully`);
            // Optionally, you can trigger a refetch or update the state here
        } catch (error) {
            console.error('Error updating workflow status:', error);
        }
    };

    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
