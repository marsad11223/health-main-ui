'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { SearchInput } from '@/components/common/search-input';
import { TABS } from '../tabs';
import Tabs from '@/components/common/layout-tabs';
import { DataFilterModal } from '@/components/common/data-filter-modal';
import { LicenseFilterOptions } from '@/components/features/regulators/license-management/filters';

export default function LicenseManagementLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);

    // Extract filters dynamically
    const activeTab: string = `${pathname.split('/').pop()}`;

    const currentTab = TABS.find((tab) =>
        tab.route === activeTab ? tab.Modal : null,
    );
    const Modal: any = currentTab?.Modal || null;

    return (
        <div>
            <div className="container pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            License Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Health Proffessionals
                        </p>
                    </div>

                    <Button disabled onClick={() => {}}>
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                </div>

                <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-start">
                    <Tabs TABS={TABS} />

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
                            filters={LicenseFilterOptions[activeTab]}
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
