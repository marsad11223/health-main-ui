'use client';
import { Button } from '@/components/ui/button';
import {
    CoinsStacked,
    AttachmentIcon,
    PaymentsIcon,
    SettingsIcon,
} from '@/assets/svgs';
import ChartCard from '@/components/features/dashboard/afyapay/chart-card';
import NavCard from '@/components/features/dashboard/afyapay/navigation-card';
import { ROUTES } from '@/lib/constants/routes';
import { useGetAfyaPayTransactionsQuery } from '@/store/api-slices/facility/afyapay-api';
import Loader from '@/components/ui/loader';
import { DashboardType } from '@/types/types';
import TopupModal from '@/components/features/dashboard/afyapay/topup-modal';
import React from 'react';

export type DataType = {
    licenseNumber: string;
    idNumber: number;
    licenseType: string;
    status: string;
    action: string;
};

export default function Afyapay() {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const { data, isLoading, isFetching } = useGetAfyaPayTransactionsQuery({
        page: 1,
        limit: 10,
    });

    const dashboard: DashboardType = data?.data?.dashboard || {
        totalBalance: '0',
        expenditures: [],
        depositAmount: [],
    };
    return (
        <div className="mt-8 flex w-full flex-col space-y-6 md:w-auto lg:mt-0">
            <div className="lg:spacee-y-0 flex w-full flex-col justify-between space-y-4 md:w-auto lg:flex-row lg:space-y-0">
                <div className="h-auto w-full cursor-pointer rounded-xl bg-primary px-6 pb-5 pt-3 text-primary-foreground shadow-sm duration-200 lg:mr-5">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="font-semibold">Total Balance</h2>
                        <Button
                            className="bg-white text-primary hover:bg-white"
                            onClick={() => setIsModalOpen(true)}
                        >
                            + Topup
                        </Button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="rounded-lg bg-white p-3">
                            <CoinsStacked />
                        </div>
                    </div>
                    <div className="mt-2 h-[112px] w-full rounded-xl border border-white border-opacity-50 bg-white bg-opacity-30 px-6 py-3">
                        <span className="text-[14px] text-white">Wallet</span>
                        <br />
                        {isLoading || isFetching ? (
                            <Loader visible={isLoading || isFetching} />
                        ) : (
                            <span className="text-[24px] font-semibold text-white">
                                KES {dashboard?.totalBalance}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex flex-col space-y-5">
                    <ChartCard
                        data={dashboard?.expenditures}
                        progress={dashboard?.expenditures?.length}
                        negative={true}
                        amount="10,473"
                    />
                    <ChartCard
                        data={dashboard?.depositAmount}
                        progress={dashboard?.depositAmount?.length}
                        negative={false}
                        amount="20,000"
                    />
                </div>
            </div>
            <div className="flex w-full flex-col space-y-5 md:flex-row md:space-x-4 md:space-y-0">
                <NavCard
                    title="Linked Accounts"
                    navTitle="View all transactions"
                    navLink={
                        ROUTES.facilityOwner.dashboard('1').afyapay
                            .linkedAccounts
                    }
                    description="View and Manage your linked accounts"
                    icon={<AttachmentIcon />}
                />
                <NavCard
                    title="Payments"
                    navTitle="Manage payments"
                    navLink={
                        ROUTES.facilityOwner.dashboard('1').afyapay.payments
                    }
                    description="View and manage all you payments"
                    icon={<PaymentsIcon />}
                />
                <NavCard
                    title="Settings"
                    navTitle="Open Settings"
                    navLink={
                        ROUTES.facilityOwner.dashboard('1').afyapay.settings
                    }
                    description="Manage account and security preferences."
                    icon={<SettingsIcon />}
                />
            </div>
            <TopupModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
            />
        </div>
    );
}
