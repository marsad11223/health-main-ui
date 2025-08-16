'use client';
import { RefreshCcw } from 'lucide-react';
import { usePathname, useSearchParams } from 'next/navigation';
import AfyapaySideMenu from '@/components/features/dashboard/afyapay/afyapay-side-menu';
import { cn } from '@/lib/utils';
import AddAccountModal from '@/components/features/dashboard/afyapay/add-account-modal';
import BankAccountModal from '@/components/features/dashboard/afyapay/bank-account-modal';
import CardAccountModal from '@/components/features/dashboard/afyapay/payment-details-modal';
import { Button } from '@/components/ui/button';
export type DataType = {
    licenseNumber: string;
    idNumber: number;
    licenseType: string;
    status: string;
    action: string;
};

const TABS = ['Mobile Money', 'Bank Accounts', 'Card Accounts'];

export default function Afyapay({ children }: { children: React.ReactNode }) {
    const searchParams = useSearchParams();
    const tabParam = searchParams.get('tab');
    const activeTab =
        tabParam && !isNaN(parseInt(tabParam, 10)) ? parseInt(tabParam, 10) : 0;
    const pathname = usePathname();

    type RouteConfig = {
        title: string;
        description: string;
        showTabs: boolean;
        button: any;
    };
    const linkedAccountModals: any = {
        0: {
            button: <AddAccountModal title="Add Account" />,
        },
        1: {
            button: <BankAccountModal title="Add Account" />,
        },
        2: {
            button: <CardAccountModal title="Add Account" />, // You can change this if needed
        },
    };
    const routes: { [key: string]: RouteConfig } = {
        '/linked-accounts': {
            title: 'Linked accounts',
            description: 'Manage all your linked accounts',
            showTabs: true,
            button: linkedAccountModals[activeTab].button,
        },
        '/settings': {
            title: 'Manage Settings',
            description: 'View/update your wallet settings',
            showTabs: false,
            button: null,
        },
        '/payments': {
            title: 'Payments',
            description: 'Update your billing details',
            showTabs: false,
            button: null,
        },
        '/download': {
            title: 'Billing history',
            description: 'Access all your previous Bills.',
            showTabs: false,
            button: null,
        },
        '/all-transactions': {
            title: 'Transactions',
            description: 'View  All  your transactions',
            showTabs: false,
            button: null,
        },
        '/afyapay': {
            title: 'Afyapay',
            description: 'Manage your Finances With AfyaPay',
            showTabs: false,
            button: (
                <Button>
                    <RefreshCcw />
                    <span>Sync</span>
                </Button>
            ),
        },
    };

    const endRoute: string = `/${pathname.split('/').pop()}`;
    const routeConfig = routes[endRoute];

    const { title, description, showTabs, button } = routeConfig;

    const renderTabs = () =>
        TABS.map((tab, index) => (
            <button
                key={index}
                className={cn(
                    'pb-2 font-semibold duration-200 lg:text-[14px]',
                    activeTab === index
                        ? 'border-b-2 border-primary text-primary'
                        : 'border-b-2 border-transparent text-gray-500 hover:text-primary',
                )}
                onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.set('tab', index.toString());
                    window.history.replaceState(
                        null,
                        '',
                        `?${params.toString()}`,
                    );
                }}
            >
                {tab}
            </button>
        ));

    const renderContentSection = () => {
        if (
            endRoute === '/payments' ||
            endRoute === '/settings' ||
            endRoute === '/download' ||
            endRoute === '/all-transactions'
        ) {
            return children;
        }

        return (
            <section className="mt-10 flex flex-col items-start lg:flex-row lg:space-x-8">
                <div className="flex w-full flex-col space-y-5 rounded-2xl bg-white p-6 lg:w-4/12 lg:min-w-[300px] lg:space-y-0">
                    <AfyapaySideMenu />
                </div>
                {children}
            </section>
        );
    };

    return (
        <div>
            <div className="container">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
                    <div className="w-full lg:w-1/4">
                        <h1 className="text-2xl font-bold">{title}</h1>
                        <p className="font-semibold text-gray-500">
                            {description}
                        </p>
                    </div>
                    <div
                        className={cn(
                            'flex w-full flex-col md:flex-row lg:w-3/4 lg:pl-10',
                            showTabs ? 'justify-between' : 'justify-end',
                        )}
                    >
                        {showTabs && (
                            <div className="my-4 flex justify-between gap-3 lg:my-0 lg:justify-normal lg:gap-6">
                                {renderTabs()}
                            </div>
                        )}
                        {button && button}
                    </div>
                </div>

                {renderContentSection()}
            </div>
        </div>
    );
}
