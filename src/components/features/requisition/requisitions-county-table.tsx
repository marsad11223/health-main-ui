'use client';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Requisition, TablePagination } from '@/types/types';
import { StatusBadge } from '@/components/common/status-badge';
import { Check, Hourglass, X } from 'lucide-react';

type Props = {
    data: Requisition[];
    pagination?: TablePagination;
    currentFilter?: string;
    handleCountyView?: (county: string) => void;
};

export type StatusItem = {
    label: string;
    count: number;
    icon: React.ReactNode;
    variant: 'success' | 'warning' | 'destructive' | 'primary';
    match: string;
};

export function RequisitionsCountyTable({
    currentFilter,
    data,
    pagination,
    handleCountyView = () => {},
}: Props) {
    const columns: ColumnDef<Requisition>[] = [
        {
            accessorKey: 'county_name',
            header: 'County',
        },
        {
            accessorKey: 'total_requisitions',
            header: 'Total Requisitions',
        },

        {
            accessorKey: 'status',
            header: () => <div className="w-full text-center">Status</div>,
            cell({ row }) {
                return (
                    <div className="flex items-center justify-center gap-2">
                        {(
                            [
                                {
                                    label: 'Pending',
                                    count: row.original.pending,
                                    icon: <Hourglass size={15} />,
                                    variant: 'warning',
                                    match: 'pending',
                                },
                                {
                                    label: 'Approved',
                                    count: row.original.approved,
                                    icon: <Check size={15} />,
                                    variant: 'success',
                                    match: 'approved',
                                },
                                {
                                    label: 'Declined',
                                    count: row.original?.rejected,
                                    icon: <X size={15} />,
                                    variant: 'destructive',
                                    match: 'declined',
                                },
                            ] as StatusItem[]
                        )
                            .filter(
                                (item: StatusItem) =>
                                    currentFilter === item.match ||
                                    currentFilter === 'all',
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
                        <Button
                            size="sm"
                            onClick={() =>
                                handleCountyView(
                                    row?.original?.county_name || '',
                                )
                            }
                        >
                            View
                        </Button>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
