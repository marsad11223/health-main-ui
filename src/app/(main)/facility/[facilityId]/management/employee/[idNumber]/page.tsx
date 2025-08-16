'use client';
import EmployeeDetailsForm from '@/components/features/facility/health/employee/employee-details-form';
import EmployeeDetailsSideMenu from '@/components/features/facility/health/employee/employee-details-side-menu';

export default function EmployeeDetailsPage() {
    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Employee Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Health Professionals
                        </p>
                    </div>
                </div>
                <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <EmployeeDetailsSideMenu />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <EmployeeDetailsForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
