import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { ClaimsInsurance } from '@/types/types';
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

type Props = {
    data: ClaimsInsurance[];
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
};

export default function InsuranceClaimsTable({ data, pagination }: Props) {
    const columns: ColumnDef<ClaimsInsurance>[] = [
        {
            accessorKey: 'facility.name',
            header: 'Facility Name',
        },
        {
            accessorKey: 'patient.name',
            header: 'Patient',
        },
        {
            accessorKey: 'claim.totalAmount',
            header: 'Total Amount',
        },
        {
            header: 'Action',
            cell({ row }) {
                return (
                    <div className="flex items-center justify-start">
                        <Button
                            size={'sm'}
                            onClick={() => console.log(row)}
                            asChild
                        >
                            <Link // TODO
                                href={ROUTES.facilityOwner
                                    .dashboard('1')
                                    .management.claimsInsurance(
                                        row.original.claim.claimId,
                                    )}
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
