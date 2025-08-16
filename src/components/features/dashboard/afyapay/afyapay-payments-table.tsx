'use client';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import CustomTooltip from '@/components/common/custom-tooltip';
import { Pencil } from 'lucide-react';
import { AccountInfoIcon } from '@/assets/svgs';
import AddAccountModal from '@/components/features/dashboard/afyapay/add-account-modal';
import BankAccountModal from '@/components/features/dashboard/afyapay/bank-account-modal';
import CardAccountModal from '@/components/features/dashboard/afyapay/payment-details-modal';

export type DataType = {
    transaction: string;
    date: string;
    accountNumber: string;
    action: string;
};

type Props = {
    data: DataType[];
    activeTab?: number;
};

export default function AfyaPayPaymentsTable({ data, activeTab }: Props) {
    const columns: ColumnDef<DataType>[] = [
        {
            accessorKey: 'transaction',
            header: 'Transaction',
            cell({ row }) {
                return (
                    <div className="justify-ceter inline-flex items-center space-x-3">
                        <AccountInfoIcon />
                        <span>{row.original.transaction}</span>
                    </div>
                );
            },
        },
        {
            accessorKey: 'date',
            header: 'Date Added',
        },
        {
            accessorKey: 'accountNumber',
            header: 'Account Number',
        },
        {
            accessorKey: 'action',
            header: '',
            cell({ row }) {
                return (
                    <div className="inline-flex items-center justify-end">
                        <CustomTooltip text="Edit info">
                            {activeTab == 0 && (
                                <AddAccountModal
                                    accountNumber={row.original.accountNumber}
                                    size={'icon'}
                                    variant={'ghost'}
                                    icon={<Pencil className="size-10" />}
                                />
                            )}
                        </CustomTooltip>
                        <CustomTooltip text="Edit info">
                            {activeTab && activeTab == 1 && (
                                <BankAccountModal
                                    accountNumber={row.original.accountNumber}
                                    size={'icon'}
                                    variant={'ghost'}
                                    icon={<Pencil className="size-10" />}
                                />
                            )}
                        </CustomTooltip>
                        <CustomTooltip text="Edit info">
                            {activeTab && activeTab == 2 && (
                                <CardAccountModal
                                    accountNumber={row.original.accountNumber}
                                    size={'icon'}
                                    variant={'ghost'}
                                    icon={<Pencil className="size-10" />}
                                />
                            )}
                        </CustomTooltip>
                    </div>
                );
            },
        },
    ];

    return (
        <DataTable
            data={data}
            columns={columns}
            border={false}
            className="!font-normal text-[#475467] text-opacity-70"
        />
    );
}
