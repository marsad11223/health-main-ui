'use client';

import EmployeeDetailsSideMenu from '@/components/features/facility-owner/Personnel/health-professionals/employee-detail-side-menu';
import FacilityOwnerEmployeeDetailsForm from '@/components/features/facility-owner/Personnel/health-professionals/employee-details-form';
import { useGetFacilityOwnerEmployeeDetailsQuery } from '@/store/api-slices/facility-owner/health/employee-api';
import { useParams } from 'next/navigation';

export default function FacilityOwnerSinglePage() {
    const params = useParams();
    const idNumber = params.employee as string;
    const { data } = useGetFacilityOwnerEmployeeDetailsQuery({
        idNumber,
    });

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Health Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Health Professionals
                        </p>
                    </div>
                </div>
                <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <EmployeeDetailsSideMenu sideMenuData={data?.data} />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <FacilityOwnerEmployeeDetailsForm
                            formData={data?.data}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
