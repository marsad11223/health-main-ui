'use client';
import ActivityTable from '@/components/features/dashboard/settings/activity-settings-table';
import { useGetActivityQuery } from '@/store/api-slices/facility/settings-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';

export type DataType = {
    browser: string;
    ip: string;
    time: string;
    device: string;
    action: string;
};
const PAGE_LIMIT = 5;

export default function Activity() {
    const searchParams = useSearchParams();

    const {
        data: activityData,
        isLoading: isActivityLoading,
        isFetching: isActivityFetching,
    } = useGetActivityQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
    });
    const activityList = activityData?.data;

    return (
        <>
            <div className="mt-10 min-h-[400px]">
                <Loader visible={isActivityLoading || isActivityFetching} />
                {activityList && activityData.success && (
                    <ActivityTable data={activityList} />
                )}
            </div>
        </>
    );
}
