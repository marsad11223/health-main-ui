'use client';
import { FacilityEmployee } from '@/types/types';
import { useGetFacilityEmployeeQuery } from '@/store/api-slices/facility/health/employee-api';
import { useRouter, useSearchParams } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import DashboardEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';

const PAGE_LIMIT = 10;
export default function FacilitiesAssetsManagement() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const { data, isLoading, isFetching } = useGetFacilityEmployeeQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    // Handle edit action
    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.facility.dashboard('1').management.employee}/${id}`,
        );
    };

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">All Assets</h2>
            <Loader visible={isLoading || isFetching} />

            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Assets Found"
                        description="Click on Add button to input new Assets and their details"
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

            {data && data.success && data.data && data.data.length > 0 && (
                <DashboardEmployeeTable
                    data={data.data as FacilityEmployee[]}
                    onEdit={onEdit}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            )}
        </section>
    );
}
