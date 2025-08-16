'use client';

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SearchInput } from '@/components/common/search-input';
import { filterOptions } from '@/components/features/facility/health/filters';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { TABS } from './tabs';
import Tabs from '@/components/common/layout-tabs';
import { UploadDialog } from '@/components/features/uploadsFiles/upload-dialog';
import { eventBus } from '@/app/utils/event-bus';
import { DataFilterModal } from '@/components/common/data-filter-modal';

export default function HealthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);

    const activeTab: string = `${pathname.split('/').pop()}`;

    const currentTab = TABS.find((tab) => tab.key === activeTab);
    const Modal: any = currentTab?.Modal || null;

    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Health Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            View and manage all Health Professionals
                        </p>
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        {currentTab?.features.includes('bulkUpload') && (
                            <UploadDialog />
                        )}
                        {currentTab?.features.includes('addButton') && (
                            <Button
                                className="hidden sm:flex"
                                onClick={() => {
                                    setShowAdd(true);
                                    eventBus.dispatch('showAdd');
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        )}
                    </div>
                </div>
                <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-end">
                    <Tabs TABS={TABS} />
                    <div className="flex flex-shrink items-center justify-between gap-4 sm:justify-end">
                        <SearchInput
                            className="h-9 bg-white md:min-w-48 lg:min-w-80"
                            debounceTime={1000}
                        />
                        <DataFilterModal
                            filters={
                                filterOptions[
                                    activeTab as keyof typeof filterOptions
                                ]
                            }
                        />
                    </div>

                    <Button
                        className="my-3 flex sm:hidden"
                        size={'sm'}
                        onClick={() => setShowAdd(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                </div>

                <div className="mt-7 w-full">{children}</div>
            </div>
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
