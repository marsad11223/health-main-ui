'use client';
import DashboarEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import { useSearchParams } from 'next/navigation';
import { FacilityEmployee } from '@/types/types';
import { SearchInput } from '@/components/common/search-input';
import {
    DataFilterModal,
    DataFilterOption,
} from '@/components/common/data-filter-modal';
import { useGetProfessionalsQuery } from '@/store/api-slices/moh/professionals/professional-api';
import { getFiltersFromSearchParams } from '@/lib/utils';

export default function DashboardEmployeerManagementPage() {
    const PAGE_LIMIT = 5;
    const router = useRouter();
    const searchParams = useSearchParams();
    const filters = getFiltersFromSearchParams(searchParams);

    const { data, isLoading, isFetching } = useGetProfessionalsQuery({
        page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
        limit: PAGE_LIMIT,
        search: '',
        filters,
    });

    const onEdit = (id: string) => {
        router.push(`${ROUTES.moh.dashboard('1').professionals}/${id}`);
    };

    const filterOptions: Record<string, DataFilterOption<any>[]> = {
        professionals: [
            {
                label: 'License Type',
                key: 'licenseType',
                options: [
                    {
                        label: 'Specialist',
                        value: 'Specialist',
                    },
                ],
            },
            {
                label: 'Status',
                key: 'status',
                options: [
                    {
                        label: 'Active',
                        value: 'Active',
                    },
                ],
            },
        ] as DataFilterOption<any>[],
    };

    return (
        <div>
            <div className="container pt-10">
                <div className="flex w-full flex-col items-end justify-between md:flex-row">
                    <div className="w-full">
                        <h1 className="text-2xl font-bold">
                            Health Professionals
                        </h1>
                        <p className="font-semibold text-gray-500">
                            A list view of licensed health professionals
                        </p>
                    </div>

                    <div className="mt-3 flex w-full flex-col justify-end gap-3 md:flex-row md:space-y-0">
                        <SearchInput
                            className="h-9 bg-white"
                            placeholder="Search by License Number"
                        />
                        <DataFilterModal
                            filters={filterOptions?.professionals}
                        />
                    </div>
                </div>

                <section className="mt-6">
                    <Loader visible={isLoading || isFetching} />
                    {data && data.success && data.data && (
                        <DashboarEmployeeTable
                            data={data.data as FacilityEmployee[]}
                            onEdit={onEdit}
                            pagination={{
                                page: data?.currentPage || 1,
                                pageSize: PAGE_LIMIT,
                                totalCount: data?.totalItems,
                            }}
                        />
                    )}
                </section>
            </div>
        </div>
    );
}
