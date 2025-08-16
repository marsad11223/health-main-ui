'use client';

import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { getFiltersFromSearchParams } from '@/lib/utils';
import React from 'react';
import FacilityOwnerAssetsTable from './_components/assets-table';
import FilterTabs from '@/components/common/filter-tabs';
import { useGetAllFacilityAssetsDataQuery } from '@/store/api-slices/facility/assets/facility-assets-api';

export default function FacilityAssetsPage() {
    const [activeTab, setActiveTab] = React.useState('all_assets');
    const PAGE_LIMIT = 10;

    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> =
        getFiltersFromSearchParams(searchParams);

    const { data, isLoading, isFetching } = useGetAllFacilityAssetsDataQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
        currentTab: activeTab,
    });

    const tabOptions = [
        { label: 'All Assets', value: 'all_assets' },
        { label: 'Equipment', value: 'equipment', disabled: true },
        { label: 'Fixed Assets', value: 'fixed_assets', disabled: true },
        { label: 'Movable Assets', value: 'moveable_assets', disabled: true },
        {
            label: 'Intangible Assets',
            value: 'intangible_assets',
            disabled: true,
        },
    ];

    return (
        <section>
            <h2 className="font-bold capitalize text-black">All Assets</h2>

            <FilterTabs
                tabs={tabOptions}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            <Loader visible={isLoading || isFetching} />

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

            {data && (data.data ?? []).length > 0 && (
                <FacilityOwnerAssetsTable data={data.data ?? []} />
            )}
        </section>
    );
}
