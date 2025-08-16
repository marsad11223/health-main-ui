'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { SearchInput } from '@/components/common/search-input';
import Tabs from '@/components/common/layout-tabs';
// import { DataFilterModal } from '@/components/common/data-filter-modal';
import { NotificationHubTabs } from '../tabs';

import {
    DataFilterModal,
    DataFilterOption,
} from '@/components/common/data-filter-modal';

export const NotificationHubFilters: Record<string, DataFilterOption<any>[]> = {
    notifications: [
        {
            label: 'Days',
            key: 'day',
            options: [
                {
                    label: '3 months',
                    value: '3 months',
                },
                {
                    label: 'This Week',
                    value: 'week',
                },
            ],
        },
        {
            label: 'unRead',
            key: 'unRead',
            options: [
                {
                    label: 'Unread',
                    value: 'unRead',
                },
            ],
        },
    ] as DataFilterOption<any>[],
};

export default function LicenseManagementLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);

    // Extract filters dynamically
    const activeTab: string = `${pathname.split('/').pop()}`;

    const currentTab = NotificationHubTabs.find((tab) =>
        tab.key === activeTab ? tab.Modal : null,
    );

    const Modal: any = currentTab?.Modal || null;

    return (
        <div>
            <div className="container pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Notification Hub</h1>
                        <p className="font-semibold text-gray-500">Overview</p>
                    </div>

                    <Button
                        disabled={activeTab !== 'notifications'}
                        onClick={() => setShowAdd(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                </div>

                <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-start">
                    <Tabs TABS={NotificationHubTabs} />

                    <Button
                        className="my-3 flex sm:hidden"
                        size={'sm'}
                        onClick={() => setShowAdd(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>

                    <div className="flex flex-row gap-4">
                        <div className="w-full">
                            <SearchInput
                                className={`bg-white md:min-w-48 lg:min-w-80 ${activeTab === 'facilities' ? 'h-11' : 'h-9'}`}
                                debounceTime={1000}
                            />
                        </div>

                        <DataFilterModal
                            filters={NotificationHubFilters[activeTab]}
                        />
                    </div>
                </div>

                <div className="mt-7 w-full">{children}</div>

                {Modal && (
                    <Modal
                        title={currentTab?.modalTitle}
                        open={showAdd}
                        onOpenChange={setShowAdd}
                    />
                )}
            </div>
        </div>
    );
}
