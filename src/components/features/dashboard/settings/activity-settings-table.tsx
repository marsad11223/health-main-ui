'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Check } from 'lucide-react';

export type DataType = {
    browser: string;
    ip: string;
    time: string;
    device: string;
    action: string;
};

type Props = {
    data: DataType[];
};

export default function ActivityTable({ data }: Props) {
    const columns: ColumnDef<DataType>[] = useMemo(
        () => [
            {
                accessorKey: 'browser',
                header: 'BROWSER',
            },
            {
                accessorKey: 'ip',
                header: 'IP',
            },
            {
                accessorKey: 'time',
                header: 'TIME',
            },
            {
                accessorKey: 'device',
                header: 'Device',
            },
            {
                accessorKey: 'activity',
                header: 'ACTIVITY',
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
