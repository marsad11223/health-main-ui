'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';
import React from 'react';
import DashboardEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { FacilityEmployee } from '@/types/types';
import { useGetFacilityEmployeeQuery } from '@/store/api-slices/facility/health/employee-api';
import { getFiltersFromSearchParams } from '@/lib/utils';

export default function LicenseManagementPage() {
    const PAGE_LIMIT = 5;
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = Number(searchParams.get('page')) || 1;

    const filters = getFiltersFromSearchParams(searchParams);
    const [showAdd, setShowAdd] = React.useState(false);
    console.log(showAdd);

    const { data, isLoading, isFetching } = useGetFacilityEmployeeQuery({
        page: page ? page : 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
        filters,
    });

    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.regulator.dashboard('1').licenseManagement.healthProfessionals}/professionals/${id}`,
        );
    };

    return (
        <section>
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Community Health Partner Found"
                        description="Click on “+ Add ” to input new CHP and their details"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            <Loader visible={isLoading || isFetching} />
            {data && data.success && data.data && data.data?.length > 0 && (
                <DashboardEmployeeTable
                    data={data.data as FacilityEmployee[]}
                    onEdit={onEdit}
                    pagination={{
                        page: data?.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data?.totalItems,
                    }}
                />
            )}
        </section>
    );
}
