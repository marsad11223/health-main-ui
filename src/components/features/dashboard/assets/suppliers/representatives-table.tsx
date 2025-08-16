'use client';

import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

type Representative = {
    id: string;
    name: string;
    position: string;
    phoneNumber: string;
    emailAddress: string;
    isPrimary: boolean;
};

type Props = {
    data?: Representative[];
    onAdd?: () => void;
    onEdit?: (data: Representative) => void;
    onDataChange?: (data: Representative[]) => void;
};

export default function RepresentativesTable({
    data = [],
    onAdd,
    onEdit,
    onDataChange,
}: Props) {
    const columns = [
        { accessorKey: 'name', header: 'Name' },
        { accessorKey: 'position', header: 'Position' },
        { accessorKey: 'phoneNumber', header: 'Phone Number' },
        { accessorKey: 'emailAddress', header: 'Email Address' },
        {
            id: 'isPrimary',
            header: 'Primary Contact',
            cell: ({ row }: { row: any }) => (
                <Switch
                    checked={row.original.isPrimary}
                    onCheckedChange={(checked) => {
                        const newData = data.map((item) => ({
                            ...item,
                            isPrimary:
                                item.id === row.original.id ? checked : false,
                        }));
                        onDataChange?.(newData);
                    }}
                />
            ),
        },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }: { row: any }) => (
                <button
                    className="font-semibold text-[#4264D0] hover:text-[#4264D0] focus:outline-none"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onEdit?.(row.original);
                    }}
                >
                    Edit
                </button>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];

    return (
        <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">
                    Designated Representatives
                </h4>
                <Button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onAdd?.();
                    }}
                    size={'sm'}
                    type="button"
                >
                    <Plus strokeWidth={2.5} />
                    <span>Add</span>
                </Button>
            </div>

            <DataTable
                border={false}
                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                columns={columns}
                data={data}
                loading={false}
            />
        </div>
    );
}
