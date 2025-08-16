'use client';

import { useState } from 'react';
import { DataFilterModal } from '@/components/common/data-filter-modal';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TABS } from '../tabs';
import React from 'react';
import { usePathname } from 'next/navigation';
import Tabs from '@/components/common/layout-tabs';
import { FinancialsFilterOptions } from '@/components/features/facility-owner/financial/filters';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';

export default function HealthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const router = useRouter();
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);
    // Extract filters dynamically
    const activeTab: string = `${pathname.split('/').pop()}`;

    const currentTab = TABS.find((tab) =>
        tab.key === activeTab ? tab.modalTitle : null,
    );
    const Modal: any = currentTab?.Modal || null;

    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Financial Management</h1>
                    <p className="font-medium text-gray-500 md:font-semibold">
                        View and manage all Facility Improvement Fund
                    </p>
                </div>

                {(activeTab === 'banks' || activeTab === 'financial') && (
                    <Button
                        size={'sm'}
                        onClick={() =>
                            activeTab !== 'financial'
                                ? setShowAdd(true)
                                : router.push(
                                      ROUTES.facilityOwner.dashboard('1')
                                          .management.financial.contracting
                                          .authority,
                                  )
                        }
                    >
                        <Plus strokeWidth={2.5} />
                        <span>{currentTab?.modalTitle}</span>
                    </Button>
                )}
            </div>
            <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-start">
                <Tabs TABS={TABS} />

                {(activeTab === 'banks' || activeTab === 'financial') && (
                    <Button
                        className="my-3 flex sm:hidden"
                        size={'sm'}
                        onClick={() => setShowAdd(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>{currentTab?.modalTitle}</span>
                    </Button>
                )}

                <div className="mt-3 flex flex-shrink items-center justify-between gap-4 sm:justify-end md:mt-0">
                    <div className="w-full">
                        <SearchInput
                            className="h-9 bg-white md:w-full lg:min-w-64"
                            debounceTime={1000}
                        />
                    </div>

                    <DataFilterModal
                        filters={FinancialsFilterOptions[activeTab]}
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
    );
}
