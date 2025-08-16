'use client';

import { CHPForm } from '@/components/features/facility/health/chp/chp-form';
import CHPSidebar from '@/components/features/facility/health/chp/chp-sidebar';
import { useGetCHPsQuery } from '@/store/api-slices/facility/health/chp-api';
import { useParams } from 'next/navigation';
import React from 'react';

const SingleChpsPage = () => {
    const params = useParams();
    const id = params.chpId as string | undefined;

    const { data } = useGetCHPsQuery({ id });

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">CHPs Management</h1>
                        <p className="font-semibold text-gray-500">
                            Health Professionals
                        </p>
                    </div>
                </div>
                <div className="mt-[30px] flex flex-col space-y-5 md:flex-row md:space-x-5 md:space-y-0">
                    <div className="w-full rounded-xl bg-white p-6 shadow-custom-sm md:w-3/12">
                        <CHPSidebar data={data?.data ? data.data : undefined} />
                    </div>

                    <div className="ml-auto w-full md:w-9/12">
                        <CHPForm chp={data?.data} readOnly handler={() => {}} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleChpsPage;
