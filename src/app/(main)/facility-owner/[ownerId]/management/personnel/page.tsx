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
import { personnelfilterOptions } from '@/components/features/facility-owner/Personnel/filters';
import { useSearchParams } from 'next/navigation';

const PersonnelHealthProfessionalsManagement = dynamic(
    () =>
        import(
            '@/components/features/facility-owner/Personnel/health-professionals/health-professionals'
        ),
    { ssr: false, loading: () => <div>Loading Personnel...</div> },
);

const PersonnelsCHPs = dynamic(
    () => import('@/components/features/facility-owner/Personnel/chps/chps'),
    { ssr: false, loading: () => <div>Loading CHPs...</div> },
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
        title: 'Health Professionals',
        key: 'personnel',
    },
    {
        title: 'CHPs',
        key: 'chps',
    },
];

export default function HealthLayout() {
    const [showAdd, setShowAdd] = useState(false);
    const searchParams = useSearchParams();
    const activeTab = searchParams.get('tab') || 'personnel';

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
                            {activeTab !== 'requisitions' && <UploadDialog />}

                            {activeTab !== 'requisitionss' && (
                                <Button
                                    className="hidden sm:flex"
                                    onClick={() => setShowAdd(true)}
                                >
                                    <Plus strokeWidth={2.5} />
                                    <span>Add</span>
                                </Button>
                            )}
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
                {activeTab !== 'insurance' && (
                    <div className="flex flex-row gap-4">
                        <div className="w-full">
                            <SearchInput
                                className={`h-9 bg-white md:min-w-48 lg:min-w-80`}
                                debounceTime={1000}
                            />
                        </div>

                        <DataFilterModal
                            filters={personnelfilterOptions[activeTab]}
                        />
                    </div>
                )}
            </div>

            <div className="mt-4">
                {activeTab === 'personnel' && (
                    <PersonnelHealthProfessionalsManagement
                        setShowAdd={setShowAdd}
                        showAdd={showAdd}
                    />
                )}

                {activeTab === 'chps' && <PersonnelsCHPs />}
            </div>
        </div>
    );
}
