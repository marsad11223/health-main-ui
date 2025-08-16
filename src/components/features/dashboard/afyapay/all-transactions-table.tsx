'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUp, ArrowDown, DownloadCloud } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

export type DataType = {
    paymentMethod: string;
    date: string;
    description: string;
    action: string;
    amount: string;
};

type Props = {
    data: DataType[];
    pagination: any;
};

export default function AllTransactionsTable({ data, pagination }: Props) {
    const columns: ColumnDef<DataType>[] = useMemo(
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
                accessorKey: 'date',
                header: 'Date',
            },
            {
                accessorKey: 'description',
                header: 'Description',
            },
            {
                accessorKey: 'action',
                header: 'Transaction Type',
                cell({ row }) {
                    return (
                        <div
                            className={cn(
                                'inline-block w-auto rounded-[16px] px-3 py-1 text-center',
                                row?.original?.action === 'Deposit'
                                    ? 'border border-[#ABEFC6] bg-[#ECFDF3] text-[#067647]'
                                    : 'border border-[#FECDCA] bg-[#FEF3F2] text-red-500',
                            )}
                        >
                            <div className="flex flex-row items-center space-x-2">
                                {row?.original?.action === 'Deposit' ? (
                                    <ArrowUp size={15} stroke={'#17B26A'} />
                                ) : (
                                    <ArrowDown size={15} stroke={'#F04438'} />
                                )}
                                <span className="text-[12px] text-[#067647]">
                                    {row?.original?.action}
                                </span>
                            </div>
                        </div>
                    );
                },
            },
            {
                accessorKey: 'amount',
                header: 'Amount',
            },
            {
                accessorKey: 'paymentMethod',
                header: 'Payment Method',
            },

            {
                accessorKey: 'download',
                header: '',
                cell() {
                    return (
                        <div className="flex flex-row items-center space-x-2">
                            <DownloadCloud size={20} />
                        </div>
                    );
                },
            },
        ],
        [],
    );

    return (
        <DataTable
            data={data}
            columns={columns}
            border={false}
            pagination={pagination}
            lineClasses="h-20"
            className="!font-normal text-[#475467] text-opacity-70"
        />
    );
}
