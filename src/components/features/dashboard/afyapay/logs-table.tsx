'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export type DataType = {
    id?: string;
    browser: string;
    ip: string;
    time: string;
    device: string;
    action: string;
};

type Props = {
    onDelete: (id: string) => void;
    data: DataType[];
    pagination: any;
};

export default function ActivityTable({ data, onDelete, pagination }: Props) {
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
                accessorKey: 'location',
                header: 'Location',
            },
            {
                accessorKey: 'action',
                header: 'Action',
                cell({ row }) {
                    return (
                        <Button
                            size={'icon'}
                            variant={'ghost'}
                            onClick={() =>
                                row.original.id && onDelete(row.original.id)
                            }
                        >
                            <Trash2 className="size-5" />
                        </Button>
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
