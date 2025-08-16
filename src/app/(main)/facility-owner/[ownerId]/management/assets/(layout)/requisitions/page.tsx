'use client';
import { useEffect, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { Button } from '@/components/ui/button';
import { File } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import { SubCountyRequisitionsTable } from '@/components/features/requisition/subcounty-requisition-table';
import { useSearchParams } from 'next/navigation';
import ActiveFilters from '@/components/common/Active-filters';
import {
    useGetFilterFacilityNamesQuery,
    useGetFilterItemsNamesQuery,
    useGetRequisitionsQuery,
} from '@/store/api-slices/facility/requisitions/api';
import Loader from '@/components/ui/loader';
import { setFilterOptions } from '@/store/api-slices/filters-slice';
import { useDispatch } from 'react-redux';
import { useGetSubcountyRequisitionQuery } from '@/store/api-slices/moh/programs/uhc/requisitions/api';
import { SubCountyRequisitionsOverview } from '@/components/features/requisition/subcounty-requisitions-overview-table';

const TABS = [
    'All Requisitions',
    'Pending Requisitions',
    'Approved Requisitions',
    'Declined Requisitions',
];

const Page = () => {
    const dispatch = useDispatch();
    const searchParams = useSearchParams();
    const [currentTab, setCurrentTab] = useState(TABS[0]);

    // Fetch this if user role is sub-county-admin
    const {
        data: requisitionsData,
        isLoading: isRequisitionsLoading,
        isFetching: isRequisitionsFetching,
    } = useGetRequisitionsQuery({
        search: searchParams.get('search') || undefined,
        status: currentTab === 'All Requisitions' ? undefined : currentTab,
        workflow_state: searchParams.get('filter_workflow_state') || undefined,
        from_date: searchParams.get('filter_dateRange_from') || undefined,
        to_date: searchParams.get('filter_dateRange_to') || undefined,
        facility: searchParams.get('filter_facilityName') || undefined,
        device_type: searchParams.get('filter_itemName') || undefined,
    });

    const { data: deviceNamesData } = useGetFilterItemsNamesQuery();
    const { data: facilityNamesData } = useGetFilterFacilityNamesQuery();

    useEffect(() => {
        if (
            Array.isArray(facilityNamesData?.data) &&
            facilityNamesData.data.length > 0 &&
            Array.isArray(facilityNamesData.data[0])
        ) {
            const options = facilityNamesData?.data[0].map((item: any) => ({
                label: item.FacilityName,
                value: item.FacilityID,
            }));

            dispatch(
                setFilterOptions({
                    key: 'facilityName',
                    options: options,
                }),
            );
        }

        if (deviceNamesData?.data) {
            const options = deviceNamesData.data.map((name: string) => ({
                label: name,
                value: name,
            }));

            dispatch(
                setFilterOptions({
                    key: 'itemName',
                    options: options,
                }),
            );
        }
    }, [dispatch, deviceNamesData, facilityNamesData]);

    // Fetch this if user role is county-admin
    const {
        data: subCountyData,
        isLoading: isSubCountyLoading,
        isFetching: isSubCountyFetching,
    } = useGetSubcountyRequisitionQuery({
        county_id: 'Nairobi',
    });

    const isDataAvailable =
        requisitionsData?.data?.length > 0 ||
        (subCountyData?.data?.sub_counties?.length ?? 0) > 0;

    return (
        <div className="space-y-3">
            <section className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 md:grid-cols-3">
                <DashboardStatsCard title="Incoming Requisitions" value={'0'} />
                <DashboardStatsCard title="Approved Requisitions" value={'0'} />
                <DashboardStatsCard title="Approved Requisitions" value={'0'} />
            </section>

            <div className="flex w-min overflow-hidden rounded-lg border bg-white">
                {TABS.map((tab) => (
                    <Button
                        key={tab}
                        className="rounded-none"
                        variant={currentTab === tab ? 'default' : 'ghost'}
                        onClick={() => setCurrentTab(tab)}
                    >
                        {tab}
                    </Button>
                ))}
            </div>
            <ActiveFilters />

            <h3 className="text-lg font-bold text-gray-900">{currentTab}</h3>

            <Loader
                visible={
                    isRequisitionsLoading ||
                    isRequisitionsFetching ||
                    isSubCountyLoading ||
                    isSubCountyFetching
                }
            />

            <div>
                {isDataAvailable ? (
                    <>
                        {true ? ( // TODO: Replace with actual condition to check user role
                            <SubCountyRequisitionsTable
                                data={requisitionsData?.data?.data}
                            />
                        ) : (
                            <SubCountyRequisitionsOverview
                                data={subCountyData?.data?.sub_counties || []}
                            />
                        )}
                    </>
                ) : (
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
                )}
            </div>
        </div>
    );
};

export default Page;
