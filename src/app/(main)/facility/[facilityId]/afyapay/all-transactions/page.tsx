'use client';
import AllTransactionsTable from '@/components/features/dashboard/afyapay/all-transactions-table';
import { useGetAllTransactionsListQuery } from '@/store/api-slices/facility/payments-api';
import Loader from '@/components/ui/loader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { FilterIcon } from '@/assets/svgs';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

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
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    const router = useRouter();
    const pathname = usePathname();

    const {
        data: transactionsData,
        isLoading: isTransactionsLoading,
        isFetching: isTransactionsFetching,
    } = useGetAllTransactionsListQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: debouncedSearch,
    });
    const transactionsList = transactionsData?.data;
    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(search), 500);
        return () => clearTimeout(handler);
    }, [search]);
    const handleSearchChange = (e: any) => {
        const newSearch = e.target.value;
        setSearch(newSearch);

        // Update URL parameters: set search query and reset page to 1
        const params = new URLSearchParams(searchParams);
        if (newSearch) {
            params.set('search', newSearch);
        } else {
            params.delete('search');
        }
        params.set('page', '1');
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <>
            <div className="ml-auto mt-10 flex w-full flex-col items-stretch justify-end space-y-4 md:flex-row md:space-y-0">
                <Input
                    className="h-[40px] w-full bg-white md:w-[400px]"
                    placeholder="Search by date"
                    startIcon={Search}
                    value={search}
                    onChange={handleSearchChange}
                />
                <Button
                    variant="outline"
                    className="flex h-[40px] w-auto flex-row items-center md:ml-3 md:w-[100px]"
                >
                    <FilterIcon />
                    <span>Filter</span>
                </Button>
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
