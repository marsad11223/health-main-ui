'use client';
import { DataFilterModal } from '@/components/common/data-filter-modal';
import { SearchInput } from '@/components/common/search-input';
import FacilitiesTable from '@/components/features/moh/moh-facilities-table';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { useGetMOHFacilitiesQuery } from '@/store/api-slices/moh/moh-facilities-api';
import { useSearchParams } from 'next/navigation';
import { use } from 'react';

const PAGE_LIMIT = 10;
export default function FacilityPage({
    params,
}: {
    params: Promise<{ mohId: string }>;
}) {
    const searchParams = useSearchParams();
    const { mohId } = use(params);
    const filters = getFiltersFromSearchParams(searchParams);

    const page = searchParams.get('page');
    const { data, isLoading } = useGetMOHFacilitiesQuery(
        {
            page: page ? page : '1',
            limit: PAGE_LIMIT,
            search: searchParams.get('search') || '',
            filters,
        },
        { refetchOnMountOrArgChange: true },
    );

    return (
        <>
            <div className="container pt-4 md:pt-10">
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-xl font-bold sm:text-2xl">
                            Health Facilities
                        </h1>
                        <p className="text-xs font-semibold text-gray-500 sm:text-sm">
                            A list view of the health facilities available
                        </p>
                    </div>
                </div>

                <div className="my-4 flex items-center justify-end gap-3">
                    {/* Search and Filters */}
                    <div className="flex items-center justify-end gap-2">
                        <SearchInput
                            className="h-9 bg-white"
                            placeholder="Search"
                        />
                        <DataFilterModal<any>
                            filters={[
                                {
                                    label: 'Facility Type',
                                    key: 'facilityType',
                                    type: '',
                                    options: [
                                        {
                                            label: 'Health Centre',
                                            value: 'Health Centre',
                                        },
                                        {
                                            label: 'Medicines',
                                            value: 'Medicines',
                                        },
                                    ],
                                },
                                {
                                    label: 'Category',
                                    key: 'category',
                                    type: 'select',
                                    options: [
                                        {
                                            label: 'Ministry',
                                            value: 'Ministry',
                                        },
                                        {
                                            label: 'Private',
                                            value: 'Private',
                                        },
                                    ],
                                },
                            ]}
                        />
                    </div>
                </div>

                {!isLoading && data?.success && (
                    <FacilitiesTable
                        data={data?.data ?? []}
                        pagination={{
                            page: page ? Number(page) : 1,
                            pageSize: PAGE_LIMIT,
                            totalCount: data?.totalItems || 0,
                        }}
                        mohId={mohId}
                    />
                )}
            </div>
        </>
    );
}
