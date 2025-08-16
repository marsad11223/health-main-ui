'use client';

import HealthProfessionalsDetailsForm from '@/components/features/regulators/license-management/professionals/professional-details-form';
import HealthProfessionalsDetailsSideMenu from '@/components/features/regulators/license-management/professionals/professional-details-side-menu';

export default function EmployeeDetailsPage() {
    return (
        <div className="container">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">License Management</h1>
                    <p className="font-semibold text-gray-500">
                        Health Professionals
                    </p>
                </div>
            </div>
            <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                    <HealthProfessionalsDetailsSideMenu />
                </div>

                <div className="ml-auto w-full lg:w-9/12">
                    <HealthProfessionalsDetailsForm />
                </div>
            </div>
        </div>
    );
}
