'use client';
import AfyaPayPaymentsTable from '@/components/features/dashboard/afyapay/afyapay-payments-table';
import { useGetAccountsListQuery } from '@/store/api-slices/facility/accounts-api';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import AddAccountModal from '@/components/features/dashboard/afyapay/add-account-modal';
import BankAccountModal from '@/components/features/dashboard/afyapay//bank-account-modal';
import { useSearchParams } from 'next/navigation';

export type DataType = {
    paymentMethod: string;
    date: string;
    cardName: string;
    cvv: string;
};
const PAGE_LIMIT = 5;

export default function AfyapayLinkedAccounts() {
    const searchParams = useSearchParams();
    const tabParam = searchParams.get('tab');
    const activeTab = tabParam ? parseInt(tabParam, 10) : 0;
    const {
        data: accountData,
        isLoading,
        isFetching,
    } = useGetAccountsListQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
    });

    const data = accountData?.data;
    const emptyStateContent: any = {
        0: {
            title: 'No Mobile Money Account found',
            description:
                'Click on “+ Add Account” to Add a new mobile money account',
            button: <AddAccountModal title="Add Account" />,
        },
        1: {
            title: 'No Bank Account found',
            description: 'Click on “+ Add Account” to Add a new bank account',
            button: <BankAccountModal title="Add Account" />,
        },
        2: {
            title: 'No Wallet found',
            description: 'Click on “+ Add Account” to Add a new wallet',
            button: null, // You can change this if needed
        },
    };

    return (
        <>
            <div className="mt-8 flex w-full flex-col space-y-6 lg:mt-0">
                <Loader visible={isLoading || isFetching} />
                {data && accountData.success && data && (
                    <AfyaPayPaymentsTable data={data} activeTab={activeTab} />
                )}
                {!isLoading &&
                    !isFetching &&
                    (!data || (data && data.length === 0)) && (
                        <EmptyState
                            title={emptyStateContent[activeTab].title}
                            description={
                                emptyStateContent[activeTab].description
                            }
                            icon={<File className="size-40" />}
                            button={emptyStateContent[activeTab].button}
                        />
                    )}
            </div>
        </>
    );
}
