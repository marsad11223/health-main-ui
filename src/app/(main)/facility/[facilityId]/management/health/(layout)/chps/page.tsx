'use client';

import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { CHPManagementTable } from '@/components/features/facility/health/chp/chp-table';
import { CHP } from '@/components/features/facility/health/chp/chp-schemas';
import { useGetCHPsQuery } from '@/store/api-slices/facility/health/chp-api';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const PAGE_LIMIT = 10;
export default function FacilitiesHealthCHPManagement() {
    const searchParams = useSearchParams();

    const page = searchParams.get('page');

    const search = searchParams.get('search');
    // Extract filters dynamically
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const { data, isLoading, isFetching } = useGetCHPsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
        id: '',
    });

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                All Community Health Partner
            </h2>
            <Loader visible={isLoading || isFetching} />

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
                <CHPManagementTable
                    data={data.data as CHP[]}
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
