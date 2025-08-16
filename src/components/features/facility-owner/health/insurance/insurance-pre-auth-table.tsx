import { DataTable } from '@/components/common/data-table';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { PreAuthInsurance } from '@/types/types';
import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

type Props = {
    data: PreAuthInsurance[];
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
};

export default function InsurancePreAuthTable({ data, pagination }: Props) {
    const columns: ColumnDef<PreAuthInsurance>[] = [
        {
            accessorKey: 'provider.name',
            header: 'Facility Name',
        },
        {
            accessorKey: 'patient.name',
            header: 'Patient Name',
        },
        {
            accessorKey: 'claim.totalCost',
            header: 'Total Amount',
        },
        {
            accessorKey: 'provider.status',
            header: 'Status',
            cell({ cell }) {
                return <StatusBadge>{cell.getValue() as string}</StatusBadge>;
            },
        },
        {
            header: 'Action',
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end">
                        <Button
                            size={'sm'}
                            onClick={() => console.log(row.original.claim.id)}
                            asChild
                        >
                            <Link
                                href={ROUTES.facilityOwner
                                    .dashboard('1')
                                    .management.preAuthInsurance(
                                        row.original.claim.id,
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
