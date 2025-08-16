'use client';

import { DataTable } from '@/components/common/data-table';
import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { TablePagination } from '@/types/types';
import { Button } from '@/components/ui/button';

export interface FacilityEmployee {
    id: number;
    facilityId: number;
    fullName: string;
    emailAddress: string;
    address: string;
    phoneNumber: string;
    isExpired: boolean;
    idNumber: string;
    nationality: string;
    countryOfResidence: string;
    county?: string;
    gender: string;
    categoryOfPractice: string;
    institutionOfGraduation: string;
    degree?: string;
    yearOfGraduation: string;
    placeOfPractice?: string;
    registrationBody: string;
    licenseNo: string;
    licenseType: string;
    licenseFeePaid: string;
    licenseIssuanceDate: string;
    category: string;
    expiryDate: string;
    daysLeft: number;
    accompanyingDocument: string;
    role?: string;
    status?: string;
    city?: string;
}
type Props = {
    data: FacilityEmployee[];
    pagination?: TablePagination;
    mohId: string | null;
};

export default function MOHFacilityEmployeesTable({
    data,
    pagination,
    mohId,
}: Props) {
    const columns: ColumnDef<FacilityEmployee>[] = [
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
            accessorKey: 'licenseNo',
            header() {
                return <div className="whitespace-nowrap">License No</div>;
            },
        },
        {
            accessorKey: 'idNumber',
            header: 'ID Number',
        },
        {
            accessorKey: 'categoryOfPractice',
            header: 'Cadre Type',
        },
        {
            accessorKey: 'role',
            header: 'Role',
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell({ row }) {
                return (
                    <div>
                        <div className="flex w-fit items-center gap-[6px] rounded-2xl border-[1px] border-[#ABEFC6] bg-[#ECFDF3] px-2 py-[2px] text-[#067647]">
                            <span className="h-[6px] w-[6px] rounded bg-[#17B26A]" />
                            {row.original.status}
                        </div>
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
                    <div className="flex items-center justify-end">
                        <Link
                            href={`/moh/${mohId}/facilities/${row.original.facilityId}/employees/${row.original.id}`}
                        >
                            <Button>View</Button>
                        </Link>
                    </div>
                );
            },
        },
    ];
    return <DataTable data={data} columns={columns} pagination={pagination} />;
}
