'use client';
import { useEffect, useMemo, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { Button } from '@/components/ui/button';
import { File } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import FilterTabs from '@/components/common/filter-tabs';
import { RequisitionsCountyTable } from '@/components/features/requisition/requisitions-county-table';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGetCountyRequisitionsQuery } from '@/store/api-slices/moh/programs/uhc/requisitions/api';
import Loader from '@/components/ui/loader';
import { ROUTES } from '@/lib/constants/routes';
import {
    clearActiveFilters,
    setActiveFilterKey,
} from '@/store/api-slices/filters-slice';
import { useDispatch } from 'react-redux';

const Page = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [currentTab, setCurrentTab] = useState('all');

    const getStatusId = (status: string) => {
        switch (status) {
            case 'pending':
                return 0;
            case 'approved':
                return 1;
            case 'declined':
                return 2;
            default:
                return undefined;
        }
    };

    const { data, isLoading } = useGetCountyRequisitionsQuery({
        from_date: searchParams.get('filter_dateRange_from') || undefined,
        to_date: searchParams.get('filter_dateRange_to') || undefined,
        status: getStatusId(currentTab)?.toString(),
    });

    const filteredRequisitions = useMemo(() => {
        const searchKey = searchParams.get('search') || '';
        if (!searchKey) return data?.data || [];
        if (!data?.data) return [];
        return (
            data?.data.filter((requisition) =>
                requisition?.county_name
                    ?.toLowerCase()
                    .includes(searchKey.toLowerCase()),
            ) || []
        );
    }, [searchParams, data]);

    const tabOptions = [
        {
            value: 'all',
            label: 'All Requisitions',
        },
        {
            value: 'pending',
            label: 'Pending Requisitions',
        },
        {
            value: 'approved',
            label: 'Approved Requisitions',
        },

        {
            value: 'pending_fullfilment',
            label: 'Pending Fulfilment',
        },

        {
            value: 'fulfilled',
            label: 'Fulfilled Requisitions',
        },
        {
            value: 'declined',
            label: 'Declined Requisitions',
        },
    ];

    const handleCountyView = (county: string) => {
        router.push(
            `${ROUTES.moh.dashboard('1').programs.uhc.sub_counties}?page=1&county=${encodeURIComponent(county)}`,
        );
    };

    useEffect(() => {
        dispatch(setActiveFilterKey('requisitions_moh'));

        return () => {
            dispatch(clearActiveFilters()); // dispatch reset on unmount
        };
    }, [dispatch]);

    return (
        <div className="space-y-5">
            <div>
                {false ? (
                    <div className="my-24 flex flex-col items-center justify-center gap-2">
                        <File className="h-28" />
                        <h2 className="text-lg font-semibold">
                            No Requisitions Found
                        </h2>
                        <p className="max-w-96 text-center text-gray-600">
                            All incoming requisitions will be displayed here.
                        </p>
                        <div className="mt-8 flex items-center gap-2">
                            <Button onClick={() => {}} variant={'outline'}>
                                <Upload />
                                <span>Bulk Upload</span>
                            </Button>
                            <Button onClick={() => {}}>
                                <Plus />
                                <span>Add</span>
                            </Button>
                        </div>
                    </div>
                ) : (
                    // <RequisitionsTable data={requisitions} />
                    <>
                        <section className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 md:grid-cols-3">
                            <DashboardStatsCard
                                title="Incoming Requisitions"
                                value={'0'}
                            />
                            <DashboardStatsCard
                                title="Approved Requisitions"
                                value={'0'}
                            />
                            <DashboardStatsCard
                                title="Approved Requisitions"
                                value={'0'}
                            />
                        </section>

                        <FilterTabs
                            tabs={tabOptions}
                            activeTab={currentTab}
                            onTabChange={setCurrentTab}
                        />

                        <h3 className="text-lg font-bold text-gray-900">
                            {tabOptions.find((t) => t.value === currentTab)
                                ?.label || 'All Requisitions'}
                        </h3>
                        {isLoading ? (
                            <div className="flex items-center justify-center py-4">
                                <Loader visible />
                            </div>
                        ) : (
                            <RequisitionsCountyTable
                                currentFilter={currentTab}
                                data={filteredRequisitions}
                                handleCountyView={handleCountyView}
                            />
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Page;
