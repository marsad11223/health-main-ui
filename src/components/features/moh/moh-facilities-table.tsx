'use client';

import { DataTable } from '@/components/common/data-table';
import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { TablePagination } from '@/types/types';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/common/status-badge';
import { ROUTES } from '@/lib/constants/routes';

export type Facility = {
    id: number;
    facilityName: string;
    category: string;
    owner: string;
    facilityType: string;
    status: string;
    action?: undefined;
    classification: string;
    email: string;
    phone: string;
    registration: string;
    address: string;
    website: string;
};

type Props = {
    data: Facility[];
    pagination?: TablePagination;
    mohId: string | null;
};

export default function MOHFacilitiesTable({ data, pagination, mohId }: Props) {
    const columns: ColumnDef<Facility>[] = [
        {
            id: 'select',
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && 'indeterminate')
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
            accessorKey: 'facilityName',
            header() {
                return <div className="whitespace-nowrap">Facility Name</div>;
            },
        },
        {
            accessorKey: 'category',
            header: 'Category',
        },
        {
            accessorKey: 'owner',
            header: 'Owner',
        },
        {
            accessorKey: 'facilityType',
            header: 'Facility Type',
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell({ row }) {
                return <StatusBadge>{row.original.status}</StatusBadge>;
            },
        },
        {
            accessorKey: 'action',
            header() {
                return <div className="text-right">Action</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end">
                        <Link
                            href={`${ROUTES.moh.dashboard(`${mohId}`).facilities}/${row.original.id}`}
                        >
                            <Button size={'sm'}>View</Button>
                        </Link>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
