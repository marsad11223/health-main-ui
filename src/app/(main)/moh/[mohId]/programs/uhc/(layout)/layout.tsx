'use client';

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SearchInput } from '@/components/common/search-input';
import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Tabs from '@/components/common/layout-tabs';
import { TABS } from './../tabs';
import UploadDialog from '@/components/features/uploadsFiles/upload-dialog';
import { mohUHSfilterOptions } from './filters';
import { eventBus } from '@/app/utils/event-bus';
import { DataNewFilterModal } from '@/components/common/data-new-filter-modal';
import { CommonFilter, FilterOption } from '@/components/common/common-filter';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import ActiveFilters from '@/components/common/Active-filters';

export default function UHCLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);
    const activeTab: string = `${pathname.split('/').pop()}`;
    const subPath = pathname.split('/').slice(-2, -1)[0];
    const searchParams = useSearchParams();
    const isDHA = searchParams.get('isDHA') === 'true';
    const activeFilters = useSelector(
        (state: RootState) => state.filters.activeFilters,
    );

    const filteredTabs = TABS.filter((tab) => {
        if (isDHA) {
            // hide the last two tabs if isDHA is true
            return tab.key !== 'maintenance' && tab.key !== 'devices';
        }
        return true;
    });

    useEffect(() => {
        setShowAdd(false);
    }, [activeTab]);

    const currentTab = TABS.find((tab) => tab.key === activeTab);
    const Modal: any = currentTab?.Modal || null;

    // Temporary fix for missing tab Filters
    const modalFilters =
        mohUHSfilterOptions[activeTab as keyof typeof mohUHSfilterOptions];

    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">UHC Devices</h1>
                        <p className="font-semibold text-gray-500">
                            List View of UHC Device Requisitions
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
                                    eventBus.dispatch('addDevice');
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        )}
                    </div>
                </div>
                <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-end">
                    <Tabs TABS={filteredTabs} />
                    <div className="flex flex-shrink items-center justify-between gap-4 sm:justify-end">
                        <SearchInput
                            className="h-9 bg-white md:min-w-48 lg:min-w-80"
                            debounceTime={1000}
                        />

                        {activeTab !== 'sub-counties' &&
                            (activeTab === 'requisitions' ||
                            activeTab === 'delivery-notes' ||
                            subPath === 'sub-county' ? (
                                <CommonFilter // Temporary fix for missing tab Filters
                                    filters={activeFilters as FilterOption[]}
                                />
                            ) : (
                                modalFilters &&
                                modalFilters.length > 0 && (
                                    <DataNewFilterModal
                                        filters={modalFilters}
                                    />
                                )
                            ))}
                    </div>

                    <Button
                        className="my-3 flex sm:hidden"
                        size={'sm'}
                        onClick={() => {
                            setShowAdd(true);
                            eventBus.dispatch('addDevice');
                        }}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                </div>

                <div className="my-4">
                    <ActiveFilters />
                </div>

                <div className="w-full">{children}</div>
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
