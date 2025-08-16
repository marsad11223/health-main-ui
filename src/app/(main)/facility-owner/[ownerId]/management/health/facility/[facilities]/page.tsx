'use client';

import React from 'react';
import FacilitiesDetailsForm from '@/components/features/health/facility-owner/facilities/facilities-details-form';
import { useGetFacilitiesQuery } from '@/store/api-slices/facility-owner/health/facility-api';
import { useParams } from 'next/navigation';
import FacilitySideBar from '@/components/features/health/facility-owner/facilities/facility-sideBar';

const FacilityDetails = () => {
    const params = useParams();
    const id = params.facilities as string;
    const { data } = useGetFacilitiesQuery({
        id: id,
    });

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Health Facilities
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Health Professionals
                        </p>
                    </div>
                </div>
                <div className="mt-[30px] flex flex-col space-y-5 md:flex-row md:space-x-5 md:space-y-0">
                    <div className="w-full rounded-xl bg-white p-6 shadow-custom-sm md:w-3/12">
                        <FacilitySideBar data={data?.data || {}} />
                    </div>

                    <div className="ml-auto w-full md:w-9/12">
                        {data?.data && (
                            <FacilitiesDetailsForm data={data?.data} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacilityDetails;
