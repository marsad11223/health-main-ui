'use client';

import React from 'react';
import { useGetHealthFacilityDetailsQuery } from '@/store/api-slices/regulators/license/health-api';
import Loader from '@/components/ui/loader';
import { LicenseDetailsForm } from './License-details-form';
import LicenseDetailsSideMenu from './license-details-side-menu';

const LicenseDetails = ({ facilityId }: { facilityId: string }) => {
    // const { id, regulatorId } = params;

    const { data, isLoading, isFetching } = useGetHealthFacilityDetailsQuery({
        idNumber: facilityId,
    });

    if (isLoading || isFetching) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader visible />
            </div>
        );
    }

    return (
        <div className="mt-8 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
            <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                <LicenseDetailsSideMenu data={data} />
            </div>

            <div className="ml-auto w-full lg:w-9/12">
                <LicenseDetailsForm data={data?.data} />
            </div>
        </div>
    );
};

export default LicenseDetails;
