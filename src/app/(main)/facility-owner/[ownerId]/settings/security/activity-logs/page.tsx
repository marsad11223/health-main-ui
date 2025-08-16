'use client';
import LogsTable from '@/components/features/dashboard/afyapay/logs-table';
import { useGetActivityQuery } from '@/store/api-slices/facility/settings-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';

export type DataType = {
    browser: string;
    id?: string;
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
            <div className="mt-10 flex w-full justify-start">
                <span className="text-md font-semibold text-[#101828]">
                    Login Activity Log
                </span>
            </div>
            <div className="mt-4 min-h-[400px]">
                <Loader visible={isActivityLoading || isActivityFetching} />
                {activityList && activityData.success && (
                    <LogsTable
                        data={activityList}
                        onDelete={() => {}}
                        pagination={{
                            page: activityData?.currentPage || 1,
                            pageSize: PAGE_LIMIT,
                            totalCount: activityData?.totalItems || 1,
                        }}
                    />
                )}
            </div>
        </>
    );
}
