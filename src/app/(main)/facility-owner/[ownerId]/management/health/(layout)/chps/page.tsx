'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { CHP } from '@/components/features/facility/health/chp/chp-schemas';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';
import { CHPManagementTable } from '@/components/features/facility-owner/health/chp/chp-table';
import ChpFormModal from '@/components/features/facility-owner/health/chp/chp-formModal';
import { useGetCHPsQuery } from '@/store/api-slices/facility-owner/health/chp-api';
import React from 'react';

export default function FacilitiesHealthCHPManagement() {
    const PAGE_LIMIT = 10;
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
    const [showAdd, setShowAdd] = React.useState(false);

    const { data, isLoading, isFetching } = useGetCHPsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
        id: '',
    });

    const onViewClick = (chp: CHP) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.health.chps}/${chp.id}`,
        );
    };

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
                                    setShowAdd(true);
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
                    onView={onViewClick}
                />
            )}

            <ChpFormModal
                title="Add Community Health Partner"
                open={showAdd}
                onOpenChange={setShowAdd}
            />
        </section>
    );
}
