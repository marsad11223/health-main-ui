'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { RequisitionSubCounty, TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import { Check, Hourglass, X } from 'lucide-react';
import Link from 'next/link';

type Props = {
    data: RequisitionSubCounty['sub_counties'];
    pagination?: TablePagination;
    currentFilter?: string;
};

export type StatusItem = {
    label: string;
    count: number;
    icon: React.ReactNode;
    variant: 'success' | 'warning' | 'destructive' | 'primary';
    match: string;
};

export function SubCountyRequisitionsOverview({
    currentFilter,
    data,
    pagination,
}: Props) {
    const columns: ColumnDef<RequisitionSubCounty['sub_counties'][0]>[] = [
        {
            accessorKey: 'sub_county_name',
            header: 'Sub County',
        },
        {
            accessorKey: 'total_requisitions',
            header: 'Total Requisitions',
        },
        // {
        //     accessorKey: 'date_submitted',
        //     header: 'Date Submitted',
        // },
        {
            accessorKey: 'status',
            header: () => (
                <div className="w-full text-center">Status Breakdown</div>
            ),
            cell({ row }) {
                // The data is coming in as expected, but the filter logic may be hiding the badges if currentFilter is not set to 'all' or the exact match string.
                // Let's ensure that badges always show if currentFilter is undefined or 'all', and also fix the 'Declined' match to 'rejected' to match the data key.
                return (
                    <div className="flex items-center justify-center gap-2">
                        {(
                            [
                                {
                                    label: 'Pending',
                                    count: row.original?.pending,
                                    icon: <Hourglass size={15} />,
                                    variant: 'warning',
                                    match: 'pending',
                                },
                                {
                                    label: 'Approved',
                                    count: row.original?.approved,
                                    icon: <Check size={15} />,
                                    variant: 'success',
                                    match: 'approved',
                                },
                                {
                                    label: 'Rejected',
                                    count: row.original?.rejected,
                                    icon: <X size={15} />,
                                    variant: 'destructive',
                                    match: 'rejected',
                                },
                            ] as StatusItem[]
                        )
                            .filter(
                                (item: StatusItem) =>
                                    !currentFilter ||
                                    currentFilter === 'all' ||
                                    currentFilter === item.match,
                            )
                            .map((item: StatusItem) => (
                                <StatusBadge
                                    key={item.label}
                                    variant={item?.variant || 'primary'}
                                    className="text-xs"
                                >
                                    {item.icon} {item.count} {item.label}
                                </StatusBadge>
                            ))}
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
                        <Button size="sm">
                            <Link
                                href={`/facility-owner/1/management/assets/requisitions/sub-county/${row.original.sub_county_name}`}
                            >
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
