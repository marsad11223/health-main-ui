'use client';

import Breadcrumb from '@/components/common/bread-crumbs';
import RequisitionSubCountyBox from '@/components/features/requisition/requisition-county-header';
import Loader from '@/components/ui/loader';
import { useGetSubcountyRequisitionQuery } from '@/store/api-slices/moh/programs/uhc/requisitions/api';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const SubCountyPage = () => {
    const searchParams = useSearchParams();
    const pageLimit = 6;
    const activeCounty = searchParams.get('county') || 'County';

    const { data, isLoading } = useGetSubcountyRequisitionQuery({
        county_id: activeCounty,
    });

    return (
        <section className="space-y-4">
            <div className="rounded-lg bg-white p-4 shadow-sm">
                <Breadcrumb
                    items={[
                        {
                            label: 'Programs',
                            href: '/moh/1/programs/uhc/devices',
                        },
                        {
                            label: 'Requisitions',
                            href: 'requisitions',
                        },
                        { label: 'Makueni County' }, // no href, current page
                    ]}
                />

                <div className="mt-4 space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">
                        {activeCounty}
                    </h2>
                    <p className="space-y-2 text-sm text-gray-600">
                        This is a view of the County, providing a brief summary
                        of its sub-counties and key statistics.
                    </p>
                </div>
            </div>

            <>
                {isLoading ? (
                    <div className="flex items-center justify-center py-4">
                        <Loader visible />
                    </div>
                ) : (
                    <div className="rounded-lg bg-white p-4 shadow-sm">
                        <RequisitionSubCountyBox
                            subCountiesReqResponse={data?.data}
                            currentPage={data?.pagination?.current_page || 1}
                            pageSize={data?.pagination?.per_page || pageLimit}
                            totalCount={data?.pagination?.total_count || 2}
                        />
                    </div>
                )}
            </>
        </section>
    );
};

export default SubCountyPage;
