import ClaimsDetailsForm from '@/components/features/dashboard/claims/claims-details-form';
import ClaimsDetailsSideMenu from '@/components/features/dashboard/claims/claims-details-side-menu';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'HealthPro | Financial Management',
    description: 'Manage your facility finances',
};

export default function ClaimsDetailsPage() {
    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Claims</h1>
                        <p className="font-semibold text-gray-500">
                            View all your Claims
                        </p>
                    </div>
                </div>
                <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <ClaimsDetailsSideMenu />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <ClaimsDetailsForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
