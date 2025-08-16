'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Check } from 'lucide-react';
//import { Checkbox } from '@/components/ui/checkbox';

export type DataType = {
    paymentMethod: string;
    date: string;
    description: string;
    action: string;
    amount: string;
};

type Props = {
    data: DataType[];
};

export default function DownloadBillingHistoryTable({ data }: Props) {
    const columns: ColumnDef<DataType>[] = useMemo(
        () => [
            {
                accessorKey: 'date',
                header: 'Date',
            },
            {
                accessorKey: 'description',
                header: 'Description',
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
                accessorKey: 'action',
                header: 'Status',
                cell({ row }) {
                    return (
                        <div className="inline-block w-auto rounded-[16px] border border-[#ABEFC6] bg-[#ECFDF3] px-3 py-1 text-center">
                            <div className="flex flex-row items-center space-x-2">
                                <Check size={15} stroke="#17B26A" />
                                <span className="text-[12px] text-[#067647]">
                                    {row?.original?.action}
                                </span>
                            </div>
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
            lineClasses="h-20"
            className="!font-normal text-[#475467] text-opacity-70"
        />
    );
}
