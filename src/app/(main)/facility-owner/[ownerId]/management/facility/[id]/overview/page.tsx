'use client'; // need

// import { Metadata } from 'next';

import { useGetFacilitiesQuery } from '@/store/api-slices/facility-owner/health/facility-api';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import FacilityDetailsSideMenu from '../_components/facility-details-side-menu';
import FacilityDetailsForm from '../_components/facility-details-form';

// export const metadata: Metadata = {
//     title: 'HealthPro | Financial Management',
//     description: 'Manage your facility finances',
// };

export default function ClaimsDetailsPage() {
    const params = useParams();
    const id = params.id as string;

    const { data, isLoading } = useGetFacilitiesQuery({
        id: id, // Replace with actual ID or logic to get the ID
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center">
                <Loader visible />
            </div>
        );
    }

    return (
        <div className="container">
            <div className="mt-12 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                    <FacilityDetailsSideMenu />
                </div>

                <div className="ml-auto w-full lg:w-9/12">
                    <FacilityDetailsForm data={data?.data} />
                </div>
            </div>
        </div>
    );
}
