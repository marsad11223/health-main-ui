'use client';

import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { getFiltersFromSearchParams } from '@/lib/utils';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import React from 'react';
import AssetsTableData from '@/components/features/facility-owner/assets/assets-table';
import { useGetAllAssetsQuery } from '@/store/api-slices/facility-owner/assets/assets-api';
import FilterTabs from '@/components/common/filter-tabs';

export default function FacilitiesHealthProfessionalsManagement() {
    const [activeTab, setActiveTab] = React.useState('all_assets');
    const PAGE_LIMIT = 10;

    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> =
        getFiltersFromSearchParams(searchParams);

    const { data, isLoading, isFetching } = useGetAllAssetsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
        currentTab: activeTab,
    });

    const stats: { title: string; value: string | number }[] = [
        { title: 'Total Assets', value: data?.stats?.totalAssets || 0 },
        { title: 'Assigned Assets', value: data?.stats?.assignedAssets || 0 },
        { title: 'Available Assets', value: data?.stats?.availableAssets || 0 },
    ];

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">All Assets</h2>
            <Loader visible={isLoading || isFetching} />

            <section className="my-1 grid grid-cols-1 gap-3 sm:grid-cols-2 md:my-6 md:grid-cols-4 md:gap-6">
                {stats?.map(
                    (
                        stat: { title: string; value: string | number },
                        index: number,
                    ) => (
                        <DashboardStatsCard
                            key={index}
                            title={stat.title}
                            value={String(stat.value)} // Ensuring string conversion
                        />
                    ),
                )}
            </section>

            {/* Tabs */}
            <FilterTabs
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tabs={[
                    { label: 'All Assets', value: 'all_assets' },
                    { label: 'Available Assets', value: 'available_assets' },
                    { label: 'Assigned Assets', value: 'assigned_assets' },
                ]}
            />

            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Asset Found"
                        description="Click on “+ Add ” to input new Employees and their details"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    //setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            <div className="flex items-center justify-between">
                <h3 className="my-2 text-lg font-semibold text-gray-800 md:my-4">
                    {activeTab === 'all_assets'
                        ? 'All Assets'
                        : activeTab === 'available_assets'
                          ? 'Available Assets in Main Store'
                          : 'Requested Assets'}
                </h3>

                {activeTab === 'assigned_assets' && (
                    <Button size="sm">Assign Multiple</Button>
                )}
            </div>

            {data && (data.data ?? []).length > 0 && (
                <AssetsTableData data={data.data ?? []} />
            )}
        </section>
    );
}
