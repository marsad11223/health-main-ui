'use client';
import BillingHistoryTable from '@/components/features/dashboard/afyapay/download-history-table';
import { useGetPaymenntsListQuery } from '@/store/api-slices/facility/payments-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';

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
            <div className="flex w-full justify-end">
                <h1 className="text-sm">
                    Account: M-pesa <br /> Account Number: 0712345678
                </h1>
            </div>
            <div className="mt-20 min-h-[400px]">
                <Loader visible={isPaymentsLoading || isPaymentsFetching} />
                {paymentsList && paymentsData.success && (
                    <BillingHistoryTable data={paymentsList} />
                )}
            </div>
        </>
    );
}
