'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { SingleRequisition, TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import Link from 'next/link';
import { FacilityRequisitionWorkflowState } from '@/lib/constants';

type Props = {
    data: SingleRequisition['data']['data'][];
    pagination?: TablePagination;
};

export function SubCountyRequisitionsTable({ data, pagination }: Props) {
    const columns: ColumnDef<SingleRequisition['data']['data']>[] = [
        {
            accessorKey: 'name',
            header: 'Requisition Number',
        },
        {
            accessorKey: 'facilityName',
            header: 'Facility Name',
        },

        {
            accessorKey: 'deviceType',
            header: 'Item Name',
        },
        // {
        //     accessorKey: 'status',
        //     header: 'Action Status',
        //     cell({ row }) {
        //         return (
        //             <StatusBadge variant={'disabled'}>
        //                 {row.original.workflowState}
        //             </StatusBadge>
        //         );
        //     },
        // },
        {
            accessorKey: 'workflowState',
            header: 'Workflow Status',
            cell({ row }) {
                let variant: string | undefined = undefined;
                switch (row.original.workflowState) {
                    case FacilityRequisitionWorkflowState.SUBMITTED:
                        variant = 'info';
                        break;
                    case FacilityRequisitionWorkflowState.SUB_COUNTY_APPROVED:
                        variant = 'warning';
                        break;
                    case FacilityRequisitionWorkflowState.COUNTY_APPROVED:
                        variant = 'info';
                        break;
                    case FacilityRequisitionWorkflowState.DHA_APPROVED:
                        variant = 'destructive';
                        break;
                    case FacilityRequisitionWorkflowState.DISPATCHED_TO_COUNTY:
                        variant = 'info';
                        break;
                    case FacilityRequisitionWorkflowState.RECEIVED_BY_COUNTY:
                        variant = 'primary';
                        break;
                    case FacilityRequisitionWorkflowState.DISPATCHED_TO_FACILITY:
                        variant = 'secondary';
                        break;
                    case FacilityRequisitionWorkflowState.RECEIVED_BY_FACILITY:
                        variant = 'success';
                        break;
                    default:
                        variant = undefined;
                        break;
                }
                return (
                    <StatusBadge variant={variant as any}>
                        {row.original.workflowState}
                    </StatusBadge>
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
                        <Button asChild size="sm">
                            <Link href={`requisitions/${row.original.name}`}>
                                View
                            </Link>
                        </Button>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
