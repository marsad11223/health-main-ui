'use client';
import PaymentInfoCard from '@/components/features/dashboard/afyapay/payment-info-card';
import { AccountInfoIcon } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';
import BillingHistoryTable from '@/components/features/dashboard/afyapay/billing-history-table';
import { useGetAccountsListQuery } from '@/store/api-slices/facility/accounts-api';
import { useGetPaymenntsListQuery } from '@/store/api-slices/facility/payments-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import PaymentDetailsModal from '@/components/features/dashboard/afyapay/payment-details-modal';
import { useState } from 'react';

export type DataType = {
    paymentMethod: string;
    date: string;
    description: string;
    action: string;
    amount: string;
};
const PAGE_LIMIT = 5;

export default function AfyapayPayments() {
    const searchParams = useSearchParams();
    const [defaultAccount, setDefaultAccount] = useState(1);

    const {
        data: accountData,
        isLoading,
        isFetching,
    } = useGetAccountsListQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
    });

    const paymentAccountList = accountData?.data;

    const {
        data: paymentsData,
        isLoading: isPaymentsLoading,
        isFetching: isPaymentsFetching,
    } = useGetPaymenntsListQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
    });
    const paymentsList = paymentsData?.data;

    return (
        <>
            <div className="mt-8 flex w-full flex-col space-y-6 lg:mt-0 lg:flex-row">
                <div className="mt-7 flex w-full flex-col lg:w-1/4">
                    <span className="text-[14px] font-semibold text-[#344054]">
                        Card details
                    </span>
                    <span className="text-[14px] font-normal text-[#344054]">
                        Select default payment method.
                    </span>
                </div>
                <div className="w-full lg:w-3/4 lg:pr-20">
                    <div className="min-h-[200px] space-y-3 rounded-xl bg-white py-7 pl-5 pr-5 lg:pl-7 lg:pr-20">
                        <Loader visible={isLoading || isFetching} />
                        {paymentAccountList && accountData.success && (
                            <>
                                {paymentAccountList?.map(
                                    (transaction: any, index: number) => (
                                        <PaymentInfoCard
                                            key={index}
                                            defaultAccount={defaultAccount}
                                            transaction={transaction}
                                            setDefaultAccount={
                                                setDefaultAccount
                                            }
                                            icon={<AccountInfoIcon />}
                                        />
                                    ),
                                )}
                            </>
                        )}
                        <PaymentDetailsModal
                            title="Add new payment method"
                            variant={'gost'}
                        />
                    </div>
                </div>
            </div>
            <div className="my-10 flex w-full flex-col lg:flex-row lg:items-end lg:justify-between">
                <div className="w-full">
                    <h1 className="text-[18px] font-semibold">
                        Billing history
                    </h1>
                    <p className="text-[14px] font-semibold text-gray-500">
                        Access all your previous Bills.
                    </p>
                </div>
                <Button
                    size={'lg'}
                    variant={'outline'}
                    className="mt-5 border border-[#D0D5DD] px-5 lg:mt-0"
                >
                    <DownloadCloud />
                    <span>Download all</span>
                </Button>
            </div>
            <div className="min-h-[400px]">
                <Loader visible={isPaymentsLoading || isPaymentsFetching} />
                {paymentsList && paymentsData.success && (
                    <BillingHistoryTable data={paymentsList} />
                )}
            </div>
        </>
    );
}
