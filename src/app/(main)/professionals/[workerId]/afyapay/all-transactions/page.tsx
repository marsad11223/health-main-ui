'use client';
import AllTransactionsTable from '@/components/features/dashboard/afyapay/all-transactions-table';
import { useGetAllTransactionsListQuery } from '@/store/api-slices/facility/payments-api';
import Loader from '@/components/ui/loader';
import { useSearchParams } from 'next/navigation';
import { SearchInput } from '@/components/common/search-input';
import {
    DataFilterModal,
    DataFilterOption,
} from '@/components/common/data-filter-modal';
import { getFiltersFromSearchParams } from '@/lib/utils';

export type DataType = {
    paymentMethod: string;
    date: string;
    description: string;
    action: string;
    amount: string;
};
const PAGE_LIMIT = 7;

export default function AfyapayTransactions() {
    const searchParams = useSearchParams();
    const filters = getFiltersFromSearchParams(searchParams);

    const {
        data: transactionsData,
        isLoading: isTransactionsLoading,
        isFetching: isTransactionsFetching,
    } = useGetAllTransactionsListQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') || '',
        filters,
    });
    const transactionsList = transactionsData?.data;

    const filterOptions: Record<string, DataFilterOption<any>[]> = {
        health: [
            {
                label: 'Transaction Type',
                key: 'action',
                options: [
                    {
                        label: 'Deposit',
                        value: 'Deposit',
                    },
                    {
                        label: 'Withdrawal',
                        value: 'Withdrawal',
                    },
                ],
            },
        ] as DataFilterOption<any>[],
    };

    return (
        <>
            <div className="ml-auto mt-10 flex w-full flex-col items-stretch justify-end gap-2 space-y-4 md:flex-row md:space-y-0">
                <SearchInput
                    className="h-10 w-full bg-white"
                    placeholder="Search by date"
                />

                <DataFilterModal filters={filterOptions['health']} />
            </div>
            <div className="mt-3 min-h-[400px]">
                <Loader
                    visible={isTransactionsLoading || isTransactionsFetching}
                />
                {transactionsList && transactionsData.success && (
                    <AllTransactionsTable
                        data={transactionsList}
                        pagination={{
                            page: transactionsData.currentPage,
                            pageSize: PAGE_LIMIT,
                            totalCount: transactionsData.totalItems,
                        }}
                    />
                )}
            </div>
        </>
    );
}
