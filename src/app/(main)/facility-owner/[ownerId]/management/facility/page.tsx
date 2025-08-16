'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { DataFilterModal } from '@/components/common/data-filter-modal';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import React, { lazy } from 'react';
import { TabLinks } from '@/components/common/tab-links';
import { Tabs } from '@/components/ui/tabs';
import { useSearchParams } from 'next/navigation';
import { HealthFacilityfilterOptions } from '@/components/features/facility-owner/facility/filters';
const FacilityOwnerhealthFacilities = dynamic(
    () =>
        import(
            '@/app/(main)/facility-owner/[ownerId]/management/facility/_components/health-facilities'
        ),
    { ssr: false, loading: () => <div>Loading ...</div> },
);

const UploadDialog = lazy(
    () => import('@/components/features/uploadsFiles/upload-dialog'),
);

export interface TabLink {
    title: string;
    key: string;
    href?: string;
    count?: string;
}

const tabs: TabLink[] = [
    {
        title: 'Health Facilities',
        key: 'health_facility',
    },
];

export default function HealthLayout() {
    const [showAdd, setShowAdd] = useState(false);
    const searchParams = useSearchParams();
    const activeTab = searchParams.get('tab') || 'health_facility';

    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Health Management</h1>
                    <p className="font-medium text-gray-500 md:font-semibold">
                        View and manage all Health Professionals
                    </p>
                </div>

                <div className="flex items-center justify-end gap-4">
                    {activeTab !== 'insurance' && (
                        <>
                            <UploadDialog />

                            <Button
                                className="hidden sm:flex"
                                onClick={() => setShowAdd(true)}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        </>
                    )}
                </div>
            </div>
            <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-start">
                <Tabs defaultValue={activeTab}>
                    <TabLinks tabs={tabs} />
                </Tabs>

                <Button
                    className="my-3 flex sm:hidden"
                    size={'sm'}
                    onClick={() => setShowAdd(true)}
                >
                    <Plus strokeWidth={2.5} />
                    <span>Add</span>
                </Button>

                {/*{(activeTab === 'facilities' || activeTab === 'assets') && (
                    <UploadDialog />
                )}*/}

                <div className="flex flex-row gap-4">
                    <div className="w-full">
                        <SearchInput
                            className={`h-9 bg-white md:min-w-48 lg:min-w-80`}
                            debounceTime={1000}
                            placeholder="Search by name"
                        />
                    </div>

                    <DataFilterModal
                        filters={HealthFacilityfilterOptions[activeTab]}
                    />
                </div>
            </div>

            <div className="mt-4">
                {activeTab === 'health_facility' && (
                    <FacilityOwnerhealthFacilities
                        showAdd={showAdd}
                        setShowAdd={setShowAdd}
                    />
                )}
            </div>
        </div>
    );
}
