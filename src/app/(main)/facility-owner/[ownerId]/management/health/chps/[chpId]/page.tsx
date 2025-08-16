'use client';

import { CHPForm } from '@/components/features/facility-owner/health/chp/chp-form';
import CHPSidebar from '@/components/features/facility-owner/health/chp/chp-sidebar';
import { useGetCHPsQuery } from '@/store/api-slices/facility-owner/health/chp-api';
import { useParams } from 'next/navigation';
import React from 'react';

const SingleChpsPage = () => {
    const params = useParams();
    const id = params.chpId as string;

    const { data } = useGetCHPsQuery({
        id: id,
    });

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
                <div className="mt-8 flex flex-col space-y-5 md:flex-row md:space-x-5 md:space-y-0">
                    <div className="w-full rounded-xl bg-white p-6 shadow-custom-sm md:w-3/12">
                        <CHPSidebar data={data?.data} />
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
