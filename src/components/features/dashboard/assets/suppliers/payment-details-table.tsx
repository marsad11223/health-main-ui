import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

type Props = {
    data?: any[];
    onAdd?: () => void;
    onEdit?: (data: any) => void;
};

export default function PaymentDetailsTable({
    data = [],
    onAdd,
    onEdit,
}: Props) {
    const columns = [
        { accessorKey: 'bankName', header: 'Bank Name' },
        { accessorKey: 'branchName', header: 'Branch Name' },
        { accessorKey: 'accountName', header: 'Account Name' },
        { accessorKey: 'accountNumber', header: 'Account Number' },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }: { row: any }) => (
                <button
                    className="font-semibold text-primary hover:text-primary focus:outline-none"
                    onClick={() => onEdit?.(row.original)}
                >
                    Edit
                </button>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">Payment Details</h4>
                <Button onClick={onAdd} size={'sm'} type="button">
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
