'use client';

import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { SearchInput } from '@/components/common/search-input';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import Tabs from '@/components/common/layout-tabs';
// import { UploadDialog } from '@/components/features/uploadsFiles/upload-dialog';
import { TABS } from '../tabs';
import { FacilityfilterOptions } from '../filters';
import { eventBus } from '@/app/utils/event-bus';
import { DataNewFilterModal } from '@/components/common/data-new-filter-modal';
import { CommonFilter, FilterOption } from '@/components/common/common-filter';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
    clearActiveFilters,
    setActiveFilterKey,
} from '@/store/api-slices/filters-slice';

export default function AssetsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);
    const activeTab = useMemo(() => {
        return pathname.split('/').pop() || '';
    }, [pathname]);
    const activeFilters = useSelector(
        (state: RootState) => state.filters.activeFilters,
    );

    // Memoize currentTab
    const currentTab = useMemo(() => {
        return TABS.find((tab) => tab.key === activeTab) || null;
    }, [activeTab]);

    // Memoize initialData for MaintenanceScheduleModal
    const initialData = useMemo(() => ({}), []);

    // Memoize onOpenChange handler
    const handleOpenChange = useCallback((open: boolean) => {
        setShowAdd(open);
    }, []);

    const Modal = currentTab?.Modal || null;

    useEffect(() => {
        dispatch(setActiveFilterKey(activeTab));

        return () => {
            dispatch(clearActiveFilters()); // dispatch reset on unmount
        };
    }, [dispatch, activeTab]);

    return (
        <div className="container">
            <div>
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Asset Management</h1>
                        <p className="font-semibold text-gray-500">
                            View and manage all Assets
                        </p>
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        {/* <UploadDialog /> */}

                        <Button
                            className="hidden sm:flex"
                            onClick={() => {
                                setShowAdd(true);
                                eventBus.dispatch('addAsset');
                            }}
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add</span>
                        </Button>
                    </div>
                </div>
                <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-end">
                    <Tabs TABS={TABS} />
                    <div className="flex flex-shrink items-center justify-between gap-4 sm:justify-end">
                        <SearchInput
                            className="h-9 bg-white md:min-w-48 lg:min-w-80"
                            debounceTime={1000}
                        />

                        {activeTab === 'requisitions' ||
                        activeTab === 'delivery-notes' ? (
                            <CommonFilter
                                filters={activeFilters as FilterOption[]}
                            />
                        ) : (
                            <DataNewFilterModal
                                filters={
                                    FacilityfilterOptions[
                                        activeTab as keyof typeof FacilityfilterOptions
                                    ]
                                }
                            />
                        )}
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
                    open={showAdd}
                    onOpenChange={handleOpenChange}
                    mode="add"
                    initialData={initialData}
                />
            )}
        </div>
    );
}
